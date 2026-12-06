import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BADGES } from './badges';
import { rollChest } from './chests';
import { levelFor, xpAtLevel } from './levels';
import { FREEZE_PRICE, MAX_FREEZES, dayKey, settle, settled, yesterdayKey } from './streak';

const KEY = 'jslingo:v2';

export const defaultProgress = {
  name: '',
  onboarded: false,
  goalMin: 10, // daily goal in minutes spent in lessons
  xp: 0,
  gems: 20,
  streak: 0,
  best: 0,
  lastDay: null,
  freezes: 1, // streak freezes in your pocket (up to MAX_FREEZES). everyone starts with one
  starterFreeze: true, // set once the starting freeze has been handed out, so older saves get it too but only once
  frozen: [], // days (yyyy-mm-dd) a streak freeze saved, for the streak calendar
  todayKey: null,
  todaySecs: 0,
  goalPaidDay: null,
  completed: {},
  parts: {}, // lesson id -> how many parts of it are done
  owned: { color: ['mint'], hat: ['none'] },
  equipped: { color: 'mint', hat: 'none' },
  badges: {},
  chests: {}, // chest id -> true once it has been opened
  mistakes: [],
  topics: {}, // lesson id -> { a: how many questions (fading with time), w: how many of those were wrong }
  // lessons and perfect only count finished lessons. reviews: practice rounds, weak: weak spots rounds,
  // goals: days the daily goal was hit, night / early: rounds finished from midnight to 5 am / 5 to 8 am
  stats: { lessons: 0, perfect: 0, runs: 0, reviews: 0, weak: 0, goals: 0, night: 0, early: 0 },
  sound: true,
  haptics: true,
  days: [], // every day (yyyy-mm-dd) you finished a lesson, for the streak calendar
};

// The daily goal is real time spent in lessons (the lesson timer measures it).
export const GOALS = [
  { min: 5, title: 'chill' },
  { min: 10, title: 'steady' },
  { min: 15, title: 'locked in' },
  { min: 20, title: 'no days off' },
];

export { levelFor, xpAtLevel, dayKey, yesterdayKey, settle, FREEZE_PRICE, MAX_FREEZES };

// The streak to show now: it is lost if you missed a whole day, unless streak freezes cover the gap.
export function currentStreak(p, now = new Date()) {
  return settle(p, now).streak;
}

// seconds spent in lessons today
export function todaySecs(p, now = new Date()) {
  return p.todayKey === dayKey(now) ? p.todaySecs : 0;
}

function merge(saved) {
  // devUnlock was a development switch in an older version, it must never skip the lesson order
  const { devUnlock: _unused, goalXp, todayXp: _oldToday, ...rest } = saved;
  // the daily goal used to be XP. 20, 40 and 60 XP were sold as 5, 10 and 15 minutes
  if (rest.goalMin === undefined && goalXp) rest.goalMin = Math.max(5, Math.round(goalXp / 4));
  // a save from before the starting freeze existed gets one now, once (never takes any away)
  const held = saved.freezes ?? 0;
  return {
    ...defaultProgress,
    ...rest,
    starterFreeze: true,
    freezes: Math.min(MAX_FREEZES, saved.starterFreeze ? held : Math.max(1, held)),
    owned: { ...defaultProgress.owned, ...(saved.owned || {}) },
    equipped: { ...defaultProgress.equipped, ...(saved.equipped || {}) },
    stats: { ...defaultProgress.stats, ...(saved.stats || {}) },
    parts: { ...(saved.parts || {}) },
    chests: { ...(saved.chests || {}) },
    topics: { ...(saved.topics || {}) },
    frozen: [...(saved.frozen || [])],
  };
}

// Older answers count a little less every time a topic comes up again, so a topic you fixed stops looking weak.
const FADE = 0.85;

const Ctx = createContext(null);

export function ProgressProvider({ children }) {
  const [p, setP] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        // days that went by while the app was closed are settled right away: streak freezes get used, or the streak ends
        const loaded = raw ? settled(merge(JSON.parse(raw))) : defaultProgress;
        ref.current = loaded;
        setP(loaded);
      })
      .catch(() => {
        ref.current = defaultProgress;
        setP(defaultProgress);
      });
  }, []);

  const commit = useCallback((next) => {
    ref.current = next;
    setP(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  const actions = useMemo(() => {
    const get = () => ref.current;

    return {
      setProfile: (patch) => commit({ ...get(), ...patch }),

      // Called when a lesson is finished. Returns what happened so the result screen can show it.
      finishLesson: (lessonId, { xp, gems, perfect, missed, review = false, weak = false, clean = [], secs = 0, part = 0, parts = 1, topics = {} }) => {
        const cur = settled(get());
        const now = new Date();
        const today = dayKey(now);
        const hour = now.getHours();

        let streak = cur.streak;
        if (cur.lastDay === today) streak = Math.max(streak, 1);
        else if (cur.lastDay === yesterdayKey(now)) streak += 1;
        else streak = 1;

        const lessonDone = review || part + 1 >= parts;
        const goalSecs = cur.goalMin * 60;
        const before = todaySecs(cur, now);
        const after = before + secs;
        let bonusGems = 0;
        let goalReached = false;
        if (before < goalSecs && after >= goalSecs && cur.goalPaidDay !== today) {
          bonusGems = 5;
          goalReached = true;
        }

        let next = {
          ...cur,
          xp: cur.xp + xp,
          gems: cur.gems + gems + bonusGems,
          streak,
          best: Math.max(cur.best, streak),
          lastDay: today,
          todayKey: today,
          todaySecs: after,
          goalPaidDay: goalReached ? today : cur.goalPaidDay,
          completed: review || !lessonDone ? cur.completed : { ...cur.completed, [lessonId]: true },
          parts: review ? cur.parts : { ...cur.parts, [lessonId]: lessonDone ? 0 : part + 1 },
          days: cur.days.includes(today) ? cur.days : [...cur.days, today].slice(-120),
          stats: {
            ...cur.stats,
            lessons: cur.stats.lessons + (review || !lessonDone ? 0 : 1),
            perfect: cur.stats.perfect + (perfect && !review && lessonDone ? 1 : 0),
            reviews: cur.stats.reviews + (review ? 1 : 0),
            weak: cur.stats.weak + (weak ? 1 : 0),
            goals: cur.stats.goals + (goalReached ? 1 : 0),
            night: cur.stats.night + (hour < 5 ? 1 : 0),
            early: cur.stats.early + (hour >= 5 && hour < 8 ? 1 : 0),
          },
        };

        // remember missed steps so Practice can replay them, and forget ones answered cleanly in a review
        const cleared = new Set(review ? clean : []);
        const kept = next.mistakes.filter((m) => !cleared.has(m.id));
        const known = new Set(kept.map((m) => m.id));
        const added = (missed || []).filter((id) => !known.has(id)).map((id) => ({ id }));
        next.mistakes = [...kept, ...added].slice(-60);

        // how every topic went this time: right and wrong answers per lesson
        const seen = { ...cur.topics };
        Object.entries(topics).forEach(([id, r]) => {
          const t = seen[id] || { a: 0, w: 0 };
          seen[id] = { a: t.a * FADE + r.right + r.wrong, w: t.w * FADE + r.wrong };
        });
        next.topics = seen;

        const newBadges = BADGES.filter((b) => !next.badges[b.id] && b.test(next));
        if (newBadges.length) {
          next = { ...next, badges: { ...next.badges, ...Object.fromEntries(newBadges.map((b) => [b.id, today])) } };
        }

        commit(next);
        return {
          leveledUp: levelFor(next.xp) > levelFor(cur.xp),
          level: levelFor(next.xp),
          newBadges,
          goalReached,
          bonusGems,
          streak,
          streakGrew: cur.lastDay !== today,
          goalMin: cur.goalMin,
          secsToday: after,
          lessonDone,
          part,
          parts,
        };
      },

      // Time spent in a lesson that did not get finished (it timed out) still counts toward the goal.
      addTime: (secs) => {
        const cur = get();
        const today = dayKey();
        commit({ ...cur, todayKey: today, todaySecs: todaySecs(cur) + secs });
      },

      // Counts a successful code run. Badges are only handed out when a lesson or practice round finishes,
      // so every one of them gets its own screen on the result flow.
      recordRun: () => {
        const cur = get();
        commit({ ...cur, stats: { ...cur.stats, runs: cur.stats.runs + 1 } });
      },

      clearMistakes: (ids) => {
        const cur = get();
        const drop = new Set(ids);
        commit({ ...cur, mistakes: cur.mistakes.filter((m) => !drop.has(m.id)) });
      },

      buy: (kind, id, price) => {
        const cur = get();
        if (cur.gems < price || cur.owned[kind].includes(id)) return false;
        commit({
          ...cur,
          gems: cur.gems - price,
          owned: { ...cur.owned, [kind]: [...cur.owned[kind], id] },
          equipped: { ...cur.equipped, [kind]: id },
        });
        return true;
      },

      equip: (kind, id) => {
        const cur = get();
        if (!cur.owned[kind].includes(id)) return;
        commit({ ...cur, equipped: { ...cur.equipped, [kind]: id } });
      },

      // Opens a chest once. What is inside is rolled here and handed back so the screen can show it.
      openChest: (chestId, tier) => {
        const cur = settled(get());
        if (cur.chests[chestId]) return null;
        const reward = rollChest(tier, cur.owned, Math.random, cur.freezes);
        const next = { ...cur, chests: { ...cur.chests, [chestId]: true } };
        if (reward.type === 'gems') next.gems = cur.gems + reward.gems;
        else if (reward.type === 'freeze') next.freezes = Math.min(MAX_FREEZES, cur.freezes + 1);
        else next.owned = { ...cur.owned, [reward.kind]: [...cur.owned[reward.kind], reward.id] };
        commit(next);
        return reward;
      },

      // Buys a streak freeze. Says what happened: 'ok', 'full' (already holding the most) or 'poor' (not enough gems).
      buyFreeze: () => {
        const cur = settled(get());
        if (cur.freezes >= MAX_FREEZES) return 'full';
        if (cur.gems < FREEZE_PRICE) return 'poor';
        commit({ ...cur, gems: cur.gems - FREEZE_PRICE, freezes: cur.freezes + 1 });
        return 'ok';
      },

      reset: () => commit({ ...defaultProgress }),
    };
  }, [commit]);

  const value = useMemo(() => ({ p, ...actions }), [p, actions]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProgress = () => useContext(Ctx);
