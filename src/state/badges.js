// Achievements. `test(progress)` decides when one unlocks, `group` decides where it sits on the profile.
// They are checked after every lesson and every code run, so one that you already earned unlocks the next time you finish something.
import { allLessons, unitProgress, units } from '../content';
import { SHOP } from './shop';
import { xpAtLevel } from './levels';

export const BADGE_GROUPS = [
  { id: 'lessons', title: 'lessons' },
  { id: 'units', title: 'units' },
  { id: 'streaks', title: 'streaks' },
  { id: 'xp', title: 'xp and levels' },
  { id: 'practice', title: 'practice' },
  { id: 'collection', title: 'collection' },
];

const MINT = '#63e6be';
const CYAN = '#4cc9f0';
const ORANGE = '#ff9f5a';
const FLAME = '#ff6b3d';
const YELLOW = '#ffd23f';
const PURPLE = '#b794f6';

// What Cody owns on top of the starter color and no hat.
const STARTERS = ['mint', 'none'];
const things = (p) => Object.values(p.owned).flat().filter((id) => !STARTERS.includes(id)).length;
const owns = (p, ...rarities) =>
  Object.entries(SHOP).some(([kind, items]) => items.some((it) => rarities.includes(it.rarity) && (p.owned[kind] || []).includes(it.id)));

// one badge per unit, in the unit's own color
const UNIT_TITLES = ['computer basics', 'math nerd', 'variable pro', 'decision maker', 'function builder', 'loop master', 'object handler', 'bug hunter', 'class act', 'async ready'];
const unitBadges = units.map((u, i) => ({
  id: `unit-${i + 1}`,
  group: 'units',
  title: UNIT_TITLES[i] || `unit ${i + 1}`,
  desc: `finish every lesson in unit ${i + 1}`,
  icon: u.icon,
  color: u.color,
  test: (p) => unitProgress(u, p.completed).finished,
}));

export const BADGES = [
  // lessons
  { id: 'first-lesson', group: 'lessons', title: 'first steps', desc: 'finish your first lesson', icon: 'book', color: MINT, test: (p) => p.stats.lessons >= 1 },
  { id: 'lessons-10', group: 'lessons', title: 'ten down', desc: 'finish 10 lessons', icon: 'trophy', color: YELLOW, test: (p) => p.stats.lessons >= 10 },
  { id: 'lessons-50', group: 'lessons', title: 'fifty down', desc: 'finish 50 lessons', icon: 'trophy', color: YELLOW, test: (p) => p.stats.lessons >= 50 },
  { id: 'lessons-100', group: 'lessons', title: 'hundred club', desc: 'finish 100 lessons', icon: 'trophy', color: YELLOW, test: (p) => p.stats.lessons >= 100 },
  { id: 'all-lessons', group: 'lessons', title: 'whole path', desc: 'finish every lesson', icon: 'star', color: YELLOW, test: (p) => allLessons.every((l) => p.completed[l.id]) },
  { id: 'perfect', group: 'lessons', title: 'no misses', desc: 'finish a lesson without a mistake', icon: 'star', color: YELLOW, test: (p) => p.stats.perfect >= 1 },
  { id: 'perfect-5', group: 'lessons', title: 'clean sheet', desc: 'finish 5 lessons without a mistake', icon: 'star', color: YELLOW, test: (p) => p.stats.perfect >= 5 },

  // units
  ...unitBadges,

  // streaks and habits
  { id: 'streak-3', group: 'streaks', title: 'on a roll', desc: 'reach a 3 day streak', icon: 'flame', color: ORANGE, test: (p) => p.best >= 3 },
  { id: 'streak-7', group: 'streaks', title: 'one week', desc: 'reach a 7 day streak', icon: 'flame', color: FLAME, test: (p) => p.best >= 7 },
  { id: 'streak-30', group: 'streaks', title: 'one month', desc: 'reach a 30 day streak', icon: 'flame', color: FLAME, test: (p) => p.best >= 30 },
  { id: 'ice-cold', group: 'streaks', title: 'ice cold', desc: 'save your streak with a freeze', icon: 'freeze', color: CYAN, test: (p) => p.frozen.length >= 1 },
  { id: 'days-10', group: 'streaks', title: 'regular', desc: 'learn on 10 different days', icon: 'check', color: CYAN, test: (p) => p.days.length >= 10 },
  { id: 'goal-1', group: 'streaks', title: 'on target', desc: 'hit your daily goal', icon: 'bolt', color: YELLOW, test: (p) => p.stats.goals >= 1 },
  { id: 'goal-7', group: 'streaks', title: 'goal getter', desc: 'hit your daily goal 7 times', icon: 'bolt', color: YELLOW, test: (p) => p.stats.goals >= 7 },
  { id: 'night', group: 'streaks', title: 'night owl', desc: 'finish a lesson between midnight and 5 am', icon: 'computer', color: CYAN, test: (p) => p.stats.night >= 1 },
  { id: 'early', group: 'streaks', title: 'early bird', desc: 'finish a lesson between 5 and 8 am', icon: 'bulb', color: ORANGE, test: (p) => p.stats.early >= 1 },

  // xp and levels
  { id: 'xp-100', group: 'xp', title: '100 XP', desc: 'earn 100 XP', icon: 'bolt', color: YELLOW, test: (p) => p.xp >= 100 },
  { id: 'xp-500', group: 'xp', title: '500 XP', desc: 'earn 500 XP', icon: 'bolt', color: YELLOW, test: (p) => p.xp >= 500 },
  { id: 'xp-1000', group: 'xp', title: '1000 XP', desc: 'earn 1000 XP', icon: 'bolt', color: YELLOW, test: (p) => p.xp >= 1000 },
  { id: 'level-5', group: 'xp', title: 'level 5', desc: 'reach level 5', icon: 'star', color: PURPLE, test: (p) => p.xp >= xpAtLevel(5) },
  { id: 'level-10', group: 'xp', title: 'level 10', desc: 'reach level 10', icon: 'star', color: PURPLE, test: (p) => p.xp >= xpAtLevel(10) },

  // practice
  { id: 'first-run', group: 'practice', title: 'it runs', desc: 'run your first piece of code', icon: 'terminal', color: CYAN, test: (p) => p.stats.runs >= 1 },
  { id: 'runs-100', group: 'practice', title: 'terminal regular', desc: 'run code 100 times', icon: 'terminal', color: CYAN, test: (p) => p.stats.runs >= 100 },
  { id: 'review-1', group: 'practice', title: 'second look', desc: 'finish a practice round', icon: 'check', color: MINT, test: (p) => p.stats.reviews >= 1 },
  { id: 'weak-1', group: 'practice', title: 'spot check', desc: 'finish a weak spots round', icon: 'bulb', color: CYAN, test: (p) => p.stats.weak >= 1 },

  // collection
  { id: 'rich', group: 'collection', title: 'gem collector', desc: 'hold 50 gems at once', icon: 'gem', color: CYAN, test: (p) => p.gems >= 50 },
  { id: 'chest-1', group: 'collection', title: 'first chest', desc: 'open a treasure chest', icon: 'chest', color: ORANGE, test: (p) => Object.keys(p.chests).length >= 1 },
  { id: 'chests-all', group: 'collection', title: 'full vault', desc: 'open every chest on the path', icon: 'chest', color: YELLOW, test: (p) => allLessons.filter((l) => l.chest).every((l) => p.chests[l.id]) },
  { id: 'new-look', group: 'collection', title: 'new look', desc: 'get something new for Cody', icon: 'bag', color: MINT, test: (p) => things(p) >= 1 },
  { id: 'wardrobe', group: 'collection', title: 'wardrobe', desc: 'collect 6 things for Cody', icon: 'bag', color: MINT, test: (p) => things(p) >= 6 },
  { id: 'rare-find', group: 'collection', title: 'rare find', desc: 'own a rare thing for Cody', icon: 'sparkle', color: CYAN, test: (p) => owns(p, 'rare', 'epic', 'legendary') },
  { id: 'epic-find', group: 'collection', title: 'epic find', desc: 'own an epic thing for Cody', icon: 'sparkle', color: PURPLE, test: (p) => owns(p, 'epic', 'legendary') },
  { id: 'legendary-find', group: 'collection', title: 'legendary', desc: 'own a legendary thing for Cody', icon: 'sparkle', color: YELLOW, test: (p) => owns(p, 'legendary') },
];
