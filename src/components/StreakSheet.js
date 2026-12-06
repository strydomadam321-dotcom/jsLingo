import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from './Text';
import FreezeCard from './FreezeCard';
import { colors, fonts, motion } from '../theme';
import { Panel, PressableScale } from './ui';
import { Icon } from '../pixel/icons';
import { dayKey, settle, useProgress } from '../state/progress';

// The streak popup: your streak, the freezes you hold, and a calendar of the days you learned.
// It is a small card that floats over whatever screen you are on, so nothing underneath moves or resizes.
// It sits in a Modal (its own layer above the app) and fades in about 240 ms, out about 140 ms.
// Close it with the cross or a tap outside. `closing` is set by the parent while it fades out.
// The card is exactly as tall as what is in it, so it never scrolls. A short phone gets slightly tighter calendar rows instead.

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const INK = '#2b1400'; // dark text on the orange header and on orange days
const ICE_INK = '#04222d';

// the weeks of a month, Monday first. Days outside the month are null.
function weeksOf(year, month) {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells = [...Array.from({ length: lead }, () => null), ...Array.from({ length: count }, (_, i) => new Date(year, month, i + 1))];
  // always six rows, so the card is the same height in every month and nothing jumps when you page through them
  while (cells.length < 42) cells.push(null);
  return Array.from({ length: 6 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

function Day({ date, done, ice, today, future, size }) {
  const cell = { height: size + 3 };
  if (!date) return <View style={[styles.cell, cell]} />;
  return (
    <View style={[styles.cell, cell]}>
      <View style={[styles.day, { width: size, height: size, borderRadius: size / 2 }, done && styles.dayDone, ice && styles.dayIce, today && !done && !ice && styles.dayToday]}>
        <Text style={[styles.dayNum, done && { color: INK }, ice && { color: ICE_INK }, future && { color: colors.dim }]}>{date.getDate()}</Text>
      </View>
    </View>
  );
}

function Calendar({ days, frozen, size }) {
  const [back, setBack] = useState(0); // how many months before this one
  const now = new Date();
  const today = dayKey(now);
  const shown = new Date(now.getFullYear(), now.getMonth() - back, 1);

  // you can go back as far as the first day there is something to see
  const first = [...days, ...frozen].sort()[0];
  const oldest = first ? (now.getFullYear() - Number(first.slice(0, 4))) * 12 + (now.getMonth() + 1 - Number(first.slice(5, 7))) : 0;

  const doneSet = new Set(days);
  const iceSet = new Set(frozen);

  return (
    <Panel style={{ gap: 4, padding: 12 }}>
      <View style={styles.monthRow}>
        <PressableScale disabled={back >= oldest} onPress={() => setBack(back + 1)} style={[styles.nav, back >= oldest && { opacity: 0.25 }]}>
          <View style={{ transform: [{ rotate: '180deg' }] }}>
            <Icon name="arrow" size={2} />
          </View>
        </PressableScale>
        <Text style={styles.month}>
          {MONTHS[shown.getMonth()]} {shown.getFullYear()}
        </Text>
        <PressableScale disabled={back === 0} onPress={() => setBack(back - 1)} style={[styles.nav, back === 0 && { opacity: 0.25 }]}>
          <Icon name="arrow" size={2} />
        </PressableScale>
      </View>
      <View style={styles.weekRow}>
        {WEEK.map((w, i) => (
          <Text key={i} style={styles.weekName}>
            {w}
          </Text>
        ))}
      </View>
      {weeksOf(shown.getFullYear(), shown.getMonth()).map((week, wi) => (
        <View key={wi} style={styles.weekRow}>
          {week.map((date, di) => {
            const key = date ? dayKey(date) : '';
            return <Day key={di} date={date} done={doneSet.has(key)} ice={iceSet.has(key)} today={key === today} future={key > today} size={size} />;
          })}
        </View>
      ))}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.orange }]} />
          <Text style={styles.legendText}>lesson</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.cyan }]} />
          <Text style={styles.legendText}>freeze</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { borderWidth: 2, borderColor: colors.orange }]} />
          <Text style={styles.legendText}>today</Text>
        </View>
      </View>
    </Panel>
  );
}

export default function StreakSheet({ closing = false, onClose }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { p } = useProgress();
  const s = settle(p);
  const didToday = p.lastDay === dayKey();
  // a six week month needs about 610 px with the normal rows; on a shorter screen the rows shrink a little so nothing has to scroll
  const room = height - insets.top - insets.bottom - 32;
  const size = room < 620 ? 26 : 29;

  // one value drives the whole fade: the dim backdrop fades, the card fades and rises a few pixels
  const show = useSharedValue(0);
  useEffect(() => {
    show.set(withTiming(closing ? 0 : 1, { duration: closing ? motion.exit : motion.enter, easing: Easing.out(Easing.cubic) }));
  }, [closing, show]);
  const backdrop = useAnimatedStyle(() => ({ opacity: show.value }), [show]);
  const card = useAnimatedStyle(() => ({ opacity: show.value, transform: [{ translateY: (1 - show.value) * 14 }] }), [show]);

  const sub = s.streak === 0 ? 'finish a lesson to start one.' : didToday ? "you did today's lesson." : 'finish a lesson today to keep it.';

  return (
    <Modal transparent animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <View style={[styles.stage, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
        <Animated.View style={[styles.backdrop, backdrop]}>
          <Pressable style={{ flex: 1 }} onPress={onClose} />
        </Animated.View>
        <Animated.View style={[styles.card, { width: Math.min(width - 48, 360) }, card]}>
          <View style={styles.head}>
            <View style={styles.headMain}>
              <Icon name="flame" size={4} dull={!s.streak} />
              <View style={{ flex: 1 }}>
                <Text style={styles.big}>{s.streak}</Text>
                <Text style={styles.bigLabel}>day streak</Text>
              </View>
            </View>
            <Text style={styles.headSub}>{sub}</Text>
            {p.best ? <Text style={styles.headSub}>best streak: {p.best}</Text> : null}
            <View style={styles.closeBox}>
              <PressableScale onPress={onClose} style={styles.close}>
                <Icon name="cross" size={2} />
              </PressableScale>
            </View>
          </View>

          <View style={styles.body}>
            <FreezeCard compact />
            <Calendar days={p.days} frozen={s.frozen} size={size} />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(5,7,11,0.78)' },
  card: { backgroundColor: colors.bg, borderWidth: 2, borderColor: colors.line, borderRadius: 24, overflow: 'hidden' },
  head: { backgroundColor: colors.orange, paddingHorizontal: 16, paddingVertical: 14 },
  closeBox: { position: 'absolute', top: 2, right: 2 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headMain: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 6 },
  big: { fontFamily: fonts.pixel, fontSize: 48, lineHeight: 46, color: INK },
  bigLabel: { fontFamily: fonts.pixel, fontSize: 24, lineHeight: 26, color: INK },
  headSub: { fontFamily: fonts.bodyBold, fontSize: 13, lineHeight: 18, color: INK },
  body: { padding: 12, gap: 10 },
  monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nav: { width: 44, height: 36, alignItems: 'center', justifyContent: 'center' },
  month: { fontFamily: fonts.pixel, fontSize: 21, color: colors.text, letterSpacing: 1.5, textTransform: 'uppercase' },
  weekRow: { flexDirection: 'row' },
  weekName: { flex: 1, textAlign: 'center', fontFamily: fonts.pixel, fontSize: 16, color: colors.muted },
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  day: { alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  dayDone: { backgroundColor: colors.orange },
  dayIce: { backgroundColor: colors.cyan },
  dayToday: { borderColor: colors.orange },
  dayNum: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, color: colors.text },
  legend: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginTop: 2 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendText: { fontSize: 13, color: colors.muted },
  dot: { width: 14, height: 14, borderRadius: 7 },
});
