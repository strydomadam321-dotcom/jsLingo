import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts, motion } from '../theme';
import { Confetti, CountUp, IconTile, PixelButton, Pop, ProgressBar, Reveal, type } from '../components/ui';
import CodyMe from '../components/CodyMe';
import { Icon } from '../pixel/icons';
import { dayKey, useProgress, yesterdayKey } from '../state/progress';
import { buzz, playSound } from '../feedback';

function StatCard({ icon, label, tint, value, prefix, suffix, delay }) {
  return (
    <Pop delay={delay} style={{ flex: 1 }}>
      <View style={[styles.stat, { borderColor: tint }]}>
        <Text style={[styles.statLabel, { backgroundColor: tint }]}>{label}</Text>
        <View style={styles.statBody}>
          <Icon name={icon} size={2} />
          <CountUp to={value} prefix={prefix} suffix={suffix} delay={delay + 150} style={[styles.statValue, { color: tint }]} />
        </View>
      </View>
    </Pop>
  );
}

function LessonPage({ result, summary }) {
  const accuracy = result.total ? Math.round((result.firstTry / result.total) * 100) : 100;
  return (
    <View style={styles.center}>
      <Pop>
        <CodyMe mood="excited" size={7} />
      </Pop>
      <Reveal delay={200}>
        <Text style={styles.big}>{result.review ? 'review done' : result.test ? 'test passed' : summary.lessonDone ? 'lesson complete' : `part ${summary.part + 1} done`}</Text>
      </Reveal>
      <Reveal delay={300}>
        <Text style={[type.small, { textAlign: 'center' }]}>
          {!result.review && !summary.lessonDone
            ? `${summary.parts - summary.part - 1} more to finish this lesson.`
            : result.perfect
              ? 'zero mistakes. that is clean.'
              : 'mistakes are how it sticks. nice work.'}
        </Text>
      </Reveal>
      <View style={styles.row}>
        <StatCard icon="bolt" label="XP" tint={colors.yellow} value={result.xp} prefix="+" delay={450} />
        <StatCard icon="gem" label="GEMS" tint={colors.cyan} value={result.gems + summary.bonusGems} prefix="+" delay={580} />
        <StatCard icon="star" label="SCORE" tint={colors.mint} value={accuracy} suffix="%" delay={710} />
      </View>
    </View>
  );
}

// Monday to Sunday of this week, with the days you finished a lesson filled in.
function weekDays(days, frozen) {
  const now = new Date();
  const mondayShift = (now.getDay() + 6) % 7;
  const names = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return names.map((name, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - mondayShift + i);
    const key = dayKey(d);
    return { name, done: days.includes(key), ice: frozen.includes(key), today: i === mondayShift, future: i > mondayShift };
  });
}

function PulseIcon({ name, size }) {
  return <Icon name={name} size={size} />;
}

function StreakPage({ summary }) {
  const { p } = useProgress();
  const week = useMemo(() => weekDays(p.days, p.frozen), [p.days, p.frozen]);
  // a streak freeze covers the days before today, so if one was used the day before today is in the list
  const saved = p.frozen.includes(yesterdayKey());
  return (
    <View style={styles.center}>
      <Pop>
        <PulseIcon name="flame" size={10} />
      </Pop>
      <Reveal delay={200} style={{ alignItems: 'center' }}>
        <CountUp to={summary.streak} duration={700} delay={250} style={styles.hugeNumber} />
        <Text style={[styles.big, { color: colors.orange }]}>day streak</Text>
      </Reveal>
      <View style={styles.week}>
        {week.map((d, i) => (
          <Pop key={i} delay={450 + i * 70}>
            <View style={{ alignItems: 'center', gap: 6 }}>
              <Text style={styles.weekName}>{d.name}</Text>
              <View
                style={[
                  styles.dayDot,
                  d.done && { backgroundColor: colors.orange, borderColor: colors.orangeDark },
                  d.ice && !d.done && { backgroundColor: colors.cyan, borderColor: colors.cyanDark },
                  d.today && !d.done && !d.ice && { borderColor: colors.orange },
                ]}
              >
                {d.done ? <Icon name="check" size={1} /> : d.ice ? <Icon name="freeze" size={1} /> : null}
              </View>
            </View>
          </Pop>
        ))}
      </View>
      <Reveal delay={1000}>
        <Text style={[type.small, { textAlign: 'center' }]}>{saved ? 'a streak freeze covered the days you missed.' : 'come back tomorrow to keep it alive.'}</Text>
      </Reveal>
    </View>
  );
}

function GoalPage({ summary }) {
  const [full, setFull] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFull(1), 450);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={styles.center}>
      <Pop>
        <PulseIcon name="bolt" size={10} />
      </Pop>
      <Reveal delay={200}>
        <Text style={[styles.big, { color: colors.yellow }]}>daily goal hit</Text>
      </Reveal>
      <Reveal delay={300} style={{ alignSelf: 'stretch', gap: 8 }}>
        <ProgressBar value={full} color={colors.yellow} height={22} />
        <Text style={[type.small, { textAlign: 'center' }]}>
          {summary.goalMin} / {summary.goalMin} min today
        </Text>
      </Reveal>
      <Pop delay={900}>
        <View style={styles.bonus}>
          <Icon name="gem" size={3} />
          <Text style={styles.bonusText}>+{summary.bonusGems} bonus gems</Text>
        </View>
      </Pop>
    </View>
  );
}

function LevelPage({ summary }) {
  return (
    <View style={styles.center}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Pop delay={300}>
          <Icon name="star" size={5} />
        </Pop>
        <Pop>
          <CodyMe mood="excited" size={6} />
        </Pop>
        <Pop delay={300}>
          <Icon name="star" size={5} />
        </Pop>
      </View>
      <Reveal delay={200} style={{ alignItems: 'center' }}>
        <Text style={[styles.kicker, { color: colors.purple }]}>LEVEL UP</Text>
        <Text style={styles.hugeNumber}>{summary.level}</Text>
      </Reveal>
      <Reveal delay={450}>
        <Text style={[type.small, { textAlign: 'center' }]}>cody is proud of you. keep stacking XP.</Text>
      </Reveal>
    </View>
  );
}

function BadgePage({ badge }) {
  return (
    <View style={styles.center}>
      <Pop>
        <IconTile name={badge.icon} color={badge.color} size={150} iconSize={6} round />
      </Pop>
      <Reveal delay={250} style={{ alignItems: 'center', gap: 6 }}>
        <Text style={[styles.kicker, { color: colors.mint }]}>NEW BADGE</Text>
        <Text style={styles.big}>{badge.title}</Text>
        <Text style={[type.small, { textAlign: 'center' }]}>{badge.desc}</Text>
      </Reveal>
    </View>
  );
}

// Four or more badges at once (older progress catching up) share one page, so it is one tap and not a dozen.
const BADGE_PAGES_MAX = 3;

function BadgesPage({ badges }) {
  return (
    <View style={styles.listPage}>
      <Reveal style={{ alignItems: 'center', gap: 4 }}>
        <Text style={[styles.kicker, { color: colors.mint }]}>NEW BADGES</Text>
        <Text style={styles.big}>{badges.length} unlocked</Text>
      </Reveal>
      <ScrollView style={{ flex: 1, alignSelf: 'stretch' }} contentContainerStyle={{ gap: 8, paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
        {badges.map((b, i) => (
          <Reveal key={b.id} delay={Math.min(i, 6) * 40} style={[styles.badgeRow, { borderColor: b.color }]}>
            <IconTile name={b.icon} color={b.color} size={52} iconSize={2} round />
            <View style={{ flex: 1 }}>
              <Text style={styles.badgeRowTitle}>{b.title}</Text>
              <Text style={type.small}>{b.desc}</Text>
            </View>
          </Reveal>
        ))}
      </ScrollView>
    </View>
  );
}

// The screens after a lesson, one after another: results, streak, daily goal, level up, badges.
export default function CompleteScreen({ result, summary, onContinue }) {
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(0);

  const pages = useMemo(() => {
    const list = [{ kind: 'lesson' }];
    if (!result.review && summary.streakGrew) list.push({ kind: 'streak' });
    if (summary.goalReached) list.push({ kind: 'goal' });
    if (summary.leveledUp) list.push({ kind: 'level' });
    if (summary.newBadges.length > BADGE_PAGES_MAX) list.push({ kind: 'badges', badges: summary.newBadges });
    else summary.newBadges.forEach((b) => list.push({ kind: 'badge', badge: b }));
    return list;
  }, [result, summary]);

  const current = pages[page];
  const last = page === pages.length - 1;

  useEffect(() => {
    playSound(current.kind === 'level' || current.kind === 'badge' || current.kind === 'badges' || (page === 0 && summary.leveledUp) ? 'levelup' : 'complete');
    buzz('success');
  }, [current, page, summary.leveledUp]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
      {pages.length > 1 ? (
        <View style={styles.dots}>
          {pages.map((_, i) => (
            <View key={i} style={[styles.pip, i <= page && { backgroundColor: colors.mint }]} />
          ))}
        </View>
      ) : null}

      <View style={{ flex: 1 }}>
        <Animated.View key={page} entering={FadeIn.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={StyleSheet.absoluteFill}>
          {current.kind === 'lesson' ? <LessonPage result={result} summary={summary} /> : null}
          {current.kind === 'streak' ? <StreakPage summary={summary} /> : null}
          {current.kind === 'goal' ? <GoalPage summary={summary} /> : null}
          {current.kind === 'level' ? <LevelPage summary={summary} /> : null}
          {current.kind === 'badge' ? <BadgePage badge={current.badge} /> : null}
          {current.kind === 'badges' ? <BadgesPage badges={current.badges} /> : null}
        </Animated.View>
      </View>

      <Confetti burst={page + 1} count={current.kind === 'streak' ? 0 : 30} />
      <PixelButton title={last ? 'continue' : 'next'} onPress={() => (last ? onContinue() : setPage(page + 1))} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 18 },
  dots: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  pip: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.panel3 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  listPage: { flex: 1, gap: 14, paddingTop: 8 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderRadius: 16, padding: 10 },
  badgeRowTitle: { fontFamily: fonts.pixel, fontSize: 24, lineHeight: 26, color: colors.text },
  big: { fontFamily: fonts.pixel, fontSize: 46, lineHeight: 48, color: colors.text, textAlign: 'center' },
  kicker: { fontFamily: fonts.pixel, fontSize: 24, letterSpacing: 3 },
  hugeNumber: { fontFamily: fonts.pixel, fontSize: 110, lineHeight: 112, color: colors.text },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  stat: { borderWidth: 2, borderRadius: 16, overflow: 'hidden', backgroundColor: colors.panel },
  statLabel: { textAlign: 'center', color: '#05261d', fontFamily: fonts.pixel, fontSize: 16, lineHeight: 20, paddingVertical: 2, letterSpacing: 1.5 },
  statBody: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 16 },
  statValue: { fontFamily: fonts.pixel, fontSize: 32, lineHeight: 34 },
  week: { flexDirection: 'row', gap: 10, marginTop: 12 },
  weekName: { fontFamily: fonts.pixel, fontSize: 18, color: colors.muted },
  dayDot: { width: 36, height: 36, borderRadius: 18, borderWidth: 3, borderColor: colors.line, backgroundColor: colors.panel2, alignItems: 'center', justifyContent: 'center' },
  bonus: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.cyanBg, borderWidth: 2, borderColor: colors.cyan, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 18 },
  bonusText: { fontFamily: fonts.pixel, fontSize: 28, color: colors.cyan },
});
