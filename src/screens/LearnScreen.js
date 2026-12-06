import { useCallback, useEffect, useRef, useState } from 'react';
import Svg, { Ellipse, Path, Text as SvgText } from 'react-native-svg';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts, motion, springs } from '../theme';
import { IconTile, PixelButton, ProgressBar, type, useShake } from '../components/ui';
import TopStats from '../components/TopStats';
import CodyMe from '../components/CodyMe';
import { Icon } from '../pixel/icons';
import { countInteractive, getLesson, isUnlocked, nextLesson, partsOf, unitProgress, units } from '../content';
import { todaySecs, useProgress } from '../state/progress';
import { buzz } from '../feedback';
import { ChestReveal, ChestSpot } from '../components/ChestSpot';

// How far each lesson node is pushed left or right, so the path winds down the screen.
const OFFSETS = [0, 48, 74, 48, 0, -48, -74, -48];
const NODE = 78;
const TRAIL_H = 36; // the faint wide path from a lesson to its chest
const CARD_H = 168; // rough height of the lesson card, used to decide if it fits below a node
const TAB_H = 80; // keep the card clear of the tab bar

const nodeIcon = (lesson) => {
  if (lesson.test) return 'trophy';
  if (lesson.mixed) return 'bolt';
  if (/^checkpoint/i.test(lesson.title)) return 'sparkle';
  if (/^mini project/i.test(lesson.title)) return 'chest';
  return 'star';
};

// The even ring around the lesson you are on. It fills as you finish its parts.
// Measured from the Duolingo node: the button is a wide ellipse (height about 0.8 of its width) with a darker
// copy of itself peeking out underneath. The ring is a slight oval around the whole button, the same
// distance from it on every side.
const FACE_H = Math.round(NODE * 0.8);
const DEPTH = Math.round(NODE * 0.115); // the dark rim under the button
const BTN_H = FACE_H + DEPTH;
const RING_STROKE = Math.round(NODE * 0.11);
const RING_GAP = 8;
const RING_W = NODE + 2 * (RING_GAP + RING_STROKE);
const RING_H = BTN_H + 2 * (RING_GAP + RING_STROKE);
const TAG_W = 80;
const TAG_H = 34;
const TAG_BLOCK = TAG_H + 8 + 4 + (RING_H - BTN_H) / 2; // height of the START tag and the space under it
function ProgressRing({ color, value }) {
  const stroke = RING_STROKE;
  const rx = (RING_W - stroke) / 2;
  const ry = (RING_H - stroke) / 2;
  const cx = RING_W / 2;
  const cy = RING_H / 2;
  // Ramanujan's perimeter of an ellipse, so the arc fills by the right amount
  const hh = ((rx - ry) * (rx - ry)) / ((rx + ry) * (rx + ry));
  const len = Math.PI * (rx + ry) * (1 + (3 * hh) / (10 + Math.sqrt(4 - 3 * hh)));
  // starts at the top and runs clockwise
  const d = `M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy - ry}`;
  return (
    <Svg width={RING_W} height={RING_H} style={styles.ring} pointerEvents="none">
      <Path d={d} stroke={color} strokeOpacity={0.35} strokeWidth={stroke} fill="none" />
      {value > 0 ? (
        <Path d={d} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${len * Math.min(value, 1)} ${len}`} />
      ) : null}
    </Svg>
  );
}

// The START tag over the lesson you are on. It drifts up and down a little, slowly.
function StartTag({ color }) {
  const y = useSharedValue(0);
  useEffect(() => {
    const ease = Easing.inOut(Easing.sin);
    y.set(withRepeat(withSequence(withTiming(-5, { duration: 1000, easing: ease }), withTiming(0, { duration: 1000, easing: ease })), -1));
    return () => cancelAnimation(y);
  }, [y]);
  const bob = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }), [y]);
  // one drawing (box, arrow and text together) so the text can never trail behind the box while it moves
  const w = TAG_W;
  const h = TAG_H;
  const d = `M 12 1 H ${w - 12} Q ${w - 1} 1 ${w - 1} 12 V ${h - 12} Q ${w - 1} ${h - 1} ${w - 12} ${h - 1} H ${w / 2 + 7} L ${w / 2} ${h + 7} L ${w / 2 - 7} ${h - 1} H 12 Q 1 ${h - 1} 1 ${h - 12} V 12 Q 1 1 12 1 Z`;
  return (
    <Animated.View style={[styles.startTag, bob]}>
      <Svg width={w} height={h + 8} pointerEvents="none">
        <Path d={d} fill={colors.panel} stroke={color} strokeWidth={2} strokeLinejoin="round" />
        <SvgText x={w / 2} y={h / 2 + 7} fontSize={20} fontFamily={fonts.pixel} fill={color} textAnchor="middle" letterSpacing={1}>
          START
        </SvgText>
      </Svg>
    </Animated.View>
  );
}

// The round lesson button. Gold when done, the unit color when it is the next one, gray when locked.
function LessonNode({ lesson, state, color, dark, onPress, offset, fill }) {
  const down = useSharedValue(0);
  const ref = useRef(null);
  const [shakeStyle, shake] = useShake();

  const face = useAnimatedStyle(() => ({ transform: [{ translateY: down.value * 5 }] }), [down]);

  const faceColor = state === 'done' ? colors.yellow : state === 'locked' ? colors.panel3 : color;
  const edgeColor = state === 'done' ? colors.yellowDark : state === 'locked' ? '#161e36' : dark;
  const icon = state === 'locked' ? 'lock' : state === 'done' ? 'check' : nodeIcon(lesson);

  return (
    <View style={[styles.nodeWrap, { transform: [{ translateX: offset }] }]}>
      <Animated.View style={[styles.nodeWrap, shakeStyle]}>
        {state === 'current' ? <StartTag color={color} /> : null}
        <Pressable
          onPress={() => {
            if (state === 'locked') {
              shake();
              buzz('error');
            } else {
              buzz('light');
            }
            const el = ref.current;
            if (el && el.measureInWindow) el.measureInWindow((x, y, w, h) => onPress({ x, y, w, h }));
            else onPress(null);
          }}
          onPressIn={() => {
            down.set(withTiming(1, { duration: 70 }));
          }}
          onPressOut={() => {
            down.set(withSpring(0, springs.snappy));
          }}
        >
          <View ref={ref} collapsable={false}>
            {state === 'current' ? <ProgressRing color={color} value={fill} /> : null}
            <View style={styles.nodeEdge}>
              <Svg width={NODE} height={FACE_H + DEPTH} style={StyleSheet.absoluteFill} pointerEvents="none">
                <Ellipse cx={NODE / 2} cy={FACE_H / 2 + DEPTH} rx={NODE / 2} ry={FACE_H / 2} fill={edgeColor} />
              </Svg>
              <Animated.View style={[styles.nodeFace, face]}>
                <Svg width={NODE} height={FACE_H} style={StyleSheet.absoluteFill} pointerEvents="none">
                  <Ellipse cx={NODE / 2} cy={FACE_H / 2} rx={NODE / 2} ry={FACE_H / 2} fill={faceColor} />
                </Svg>
                <View style={{ zIndex: 1 }}>
                  <Icon name={icon} size={3} dull={state === 'locked'} />
                </View>
              </Animated.View>
            </View>
          </View>
        </Pressable>
        <Text style={[styles.nodeLabel, state === 'locked' && { color: colors.dim }, state === 'current' && { marginTop: 8 + (RING_H - BTN_H) / 2 }]}>{lesson.title}</Text>
      </Animated.View>
    </View>
  );
}

// A chest and the faint wide path leading to it. They sit on the side of the lesson that has room,
// level with the lesson button. Both are positioned from the top of the row, so a START tag above the
// current lesson is allowed for.
function ChestBlock({ tier, offset, color, current, state, onOpen }) {
  // the chest sits in the middle of the empty space beside the lesson (not out at the screen edge)
  const { width: winW } = useWindowDimensions();
  const half = (Math.min(winW, 480) - 32) / 2; // half the width of the path
  const x = offset >= 0 ? (-half + offset - NODE / 2) / 2 : (half + offset + NODE / 2) / 2; // distance from the middle
  const top = (current ? TAG_BLOCK : 0) + BTN_H / 2;
  return (
    <>
      <View
        pointerEvents="none"
        style={[
          styles.trail,
          { backgroundColor: color, opacity: state === 'locked' ? 0.1 : 0.18, top: top - TRAIL_H / 2, left: '50%', marginLeft: Math.min(offset, x), width: Math.abs(offset - x) },
        ]}
      />
      <ChestSpot
        tier={tier}
        state={state}
        onPress={onOpen}
        style={{ top: top - 36, left: '50%', marginLeft: x - 48 }}
      />
    </>
  );
}

// The banner that starts each unit. Units are the only grouping, so each one gets its own color.
function UnitBanner({ unit, progress }) {
  return (
    <View style={[styles.unit, { backgroundColor: unit.color, borderBottomColor: unit.dark }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.unitKicker}>
          {unit.title.toUpperCase()} / {progress.done} OF {progress.total}
        </Text>
        <Text style={styles.unitTitle}>{unit.subtitle}</Text>
      </View>
      <View style={styles.unitIcon}>
        <Icon name={unit.icon} size={3} />
      </View>
    </View>
  );
}

function SoonCard({ unit }) {
  return (
    <View style={styles.soon}>
      <IconTile name={unit.icon} size={52} iconSize={2} dull />
      <View style={{ flex: 1 }}>
        <Text style={styles.soonKicker}>{unit.title.toUpperCase()}</Text>
        <Text style={styles.soonTitle}>{unit.subtitle}</Text>
        <Text style={type.small}>{unit.blurb}</Text>
      </View>
      <View style={styles.soonTag}>
        <Text style={styles.soonTagText}>SOON</Text>
      </View>
    </View>
  );
}

// The small card that opens next to a lesson. It floats over the path, so nothing underneath moves.
function LessonCard({ info, next, onStart, onClose, partsDone }) {
  const { lesson, state, rect, root } = info;
  const parts = partsOf(lesson);
  const { height: winH } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const done = state === 'done';
  // open below the node when there is room above the tab bar, otherwise above it
  const above = rect.y + rect.h + 44 + CARD_H > winH - TAB_H - insets.bottom;
  const arrowX = rect.x - root.x + rect.w / 2 - 16 - 7;
  const place = above ? { bottom: root.h - (rect.y - root.y) + 10 } : { top: rect.y - root.y + rect.h + 44 };
  return (
    <>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <Animated.View
        entering={FadeIn.duration(motion.enter - 60)}
        exiting={FadeOut.duration(motion.exit)}
        style={[styles.card, place]}
      >
        <View style={[styles.cardArrow, above ? { bottom: -8 } : { top: -8 }, { left: arrowX }, above ? styles.arrowDown : styles.arrowUp]} />
        <Text style={type.h2}>{lesson.title}</Text>
        <Text style={type.small}>
          {lesson.blurb} / {countInteractive(lesson)} {lesson.test ? 'tasks' : 'exercises'}{parts > 1 && !done ? ` / part ${partsDone + 1} of ${parts}` : ''}
        </Text>
        {state === 'locked' ? (
          <View style={styles.lockedNote}>
            <Icon name="lock" size={1} />
            <Text style={[type.small, { color: colors.orange, flex: 1 }]}>
              {next ? `complete "${next.title}" first to open this one` : 'complete the lessons before this one first'}
            </Text>
          </View>
        ) : (
          <PixelButton title={done ? 'practice again' : partsDone > 0 ? 'next part' : 'start lesson'} tone={done ? 'yellow' : 'mint'} onPress={() => onStart(lesson)} />
        )}
      </Animated.View>
    </>
  );
}

export default function LearnScreen({ onStart }) {
  const insets = useSafeAreaInsets();
  const { p } = useProgress();
  const [open, setOpen] = useState(null); // { lesson, state, rect, root }
  const [ready, setReady] = useState(false);
  const [chestOpen, setChestOpen] = useState(null); // { id, tier }

  const root = useRef(null);
  const scroll = useRef(null);
  const view = useRef(600); // height of the scroll area
  const pos = useRef({ unit: {}, node: {} }); // y positions from onLayout
  const placed = useRef(false);

  const goalSecs = p.goalMin * 60;
  const goalDone = Math.min(todaySecs(p), goalSecs);
  const next = nextLesson(p.completed);
  const nextId = next ? next.id : null;
  const nextRef = useRef(nextId);
  useEffect(() => {
    nextRef.current = nextId;
  }, [nextId]);

  // Scroll so the lesson you are on sits near the top of the screen. Never animated.
  const jump = useCallback((id) => {
    if (!id) return;
    const meta = getLesson(id);
    const y = (pos.current.unit[meta.unit.id] || 0) + (pos.current.node[id] || 0);
    scroll.current?.scrollTo({ y: Math.max(0, y - view.current * 0.3), animated: false });
  }, []);

  // The first time the content has a size, jump there and only then show it, so you never see it scroll.
  const place = useCallback(
    (id) => {
      jump(id);
      placed.current = true;
      setReady(true);
    },
    [jump]
  );

  // Place only once the unit and the lesson have reported where they are, otherwise we would jump to y = 0.
  const tryPlace = useCallback(() => {
    if (placed.current) return;
    const id = nextRef.current;
    if (id) {
      const meta = getLesson(id);
      if (pos.current.unit[meta.unit.id] === undefined || pos.current.node[id] === undefined) return;
    }
    place(id);
  }, [place]);

  // when the lesson you are on changes (you just finished one), move there without any animation
  useEffect(() => {
    if (placed.current) jump(nextId);
  }, [nextId, jump]);

  // safety net in case the content size never reports
  useEffect(() => {
    const t = setTimeout(() => {
      if (!placed.current) place(nextRef.current);
    }, 500);
    return () => clearTimeout(t);
  }, [place]);

  const pressNode = (lesson, state) => (rect) => {
    if (open && open.lesson.id === lesson.id) {
      setOpen(null);
      return;
    }
    if (!rect || !root.current) return;
    root.current.measureInWindow((x, y, w, h) => setOpen({ lesson, state, rect, root: { x, y, w, h } }));
  };

  return (
    <View ref={root} collapsable={false} style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TopStats style={{ justifyContent: 'space-between' }} />
        <View style={styles.goalRow}>
          <Text style={styles.goalText}>daily goal</Text>
          <ProgressBar value={goalDone / goalSecs} color={colors.yellow} height={12} style={{ flex: 1 }} />
          <Text style={styles.goalText}>
            {Math.floor(goalDone / 60)}/{p.goalMin} min
          </Text>
        </View>
      </View>

      <ScrollView
        ref={scroll}
        style={{ flex: 1, opacity: ready ? 1 : 0 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onLayout={(e) => (view.current = e.nativeEvent.layout.height)}
        onContentSizeChange={() => {
          tryPlace();
        }}
        onScrollBeginDrag={() => setOpen(null)}
      >
        {units.map((unit) => {
          if (unit.soon) {
            return (
              <View key={unit.id} style={styles.unitBlock}>
                <SoonCard unit={unit} />
              </View>
            );
          }
          const progress = unitProgress(unit, p.completed);
          return (
            <View
              key={unit.id}
              onLayout={(e) => {
                pos.current.unit[unit.id] = e.nativeEvent.layout.y;
                tryPlace();
              }}
              style={styles.unitBlock}
            >
              <UnitBanner unit={unit} progress={progress} />
              {unit.lessons.map((lesson) => {
                const meta = getLesson(lesson.id);
                const done = !!p.completed[lesson.id];
                const state = done ? 'done' : isUnlocked(p.completed, lesson.id) ? 'current' : 'locked';
                const offset = OFFSETS[meta.indexInUnit % OFFSETS.length];
                return (
                  <View
                    key={lesson.id}
                    onLayout={(e) => {
                      pos.current.node[lesson.id] = e.nativeEvent.layout.y;
                      tryPlace();
                    }}
                    style={styles.nodeRow}
                  >
                    {meta.chest ? (
                      <ChestBlock
                        tier={meta.chest}
                        offset={offset}
                        color={unit.color}
                        current={state === 'current'}
                        state={state === 'done' ? (p.chests[lesson.id] ? 'opened' : 'ready') : 'locked'}
                        onOpen={() => setChestOpen({ id: lesson.id, tier: meta.chest })}
                      />
                    ) : null}
                    {state === 'current' && !meta.chest ? (
                      <View style={[styles.codySpot, offset >= 0 ? { left: 4 } : { right: 4 }]}>
                        <CodyMe mood="wave" size={3} tap />
                      </View>
                    ) : null}
                    <LessonNode
                      lesson={lesson}
                      state={state}
                      color={unit.color}
                      dark={unit.dark}
                      offset={offset}
                      fill={(p.parts[lesson.id] || 0) / partsOf(lesson)}
                      onPress={pressNode(lesson, state)}
                    />
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>

      {chestOpen ? <ChestReveal key={chestOpen.id} tier={chestOpen.tier} chestId={chestOpen.id} onClose={() => setChestOpen(null)} /> : null}

      {open ? (
        <LessonCard
          key={open.lesson.id}
          info={open}
          next={next}
          partsDone={p.parts[open.lesson.id] || 0}
          onClose={() => setOpen(null)}
          onStart={(lesson) => {
            setOpen(null);
            onStart(lesson);
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 2, borderBottomColor: colors.line, gap: 10, backgroundColor: colors.bg },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  goalText: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, color: colors.muted },
  content: { padding: 16, paddingBottom: 80 },

  unitBlock: { marginBottom: 30 },
  unit: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, borderBottomWidth: 5, marginBottom: 24 },
  unitKicker: { fontFamily: fonts.pixel, fontSize: 16, color: '#05261d', opacity: 0.65, letterSpacing: 1.5 },
  unitTitle: { fontFamily: fonts.pixel, fontSize: 28, lineHeight: 30, color: '#05261d' },
  unitIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.18)', alignItems: 'center', justifyContent: 'center' },

  nodeRow: { alignItems: 'center', marginBottom: 18 },  trail: { position: 'absolute', height: TRAIL_H, borderRadius: TRAIL_H / 2 },
  codySpot: { position: 'absolute', top: 26 },
  nodeWrap: { alignItems: 'center' },
  nodeEdge: { width: NODE, height: FACE_H + DEPTH },
  nodeFace: { width: NODE, height: FACE_H, alignItems: 'center', justifyContent: 'center' },
  // an oval around the whole button, the same distance from it on every side
  ring: { position: "absolute", top: (BTN_H - RING_H) / 2, left: (NODE - RING_W) / 2 },
  nodeLabel: { marginTop: 8, fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, color: colors.text, textAlign: 'center' },
  startTag: { marginBottom: 4 + (RING_H - BTN_H) / 2 },

  card: {
    position: 'absolute',
    left: 16,
    right: 16,
    backgroundColor: colors.panel2,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.line,
    borderRadius: 16,
    padding: 14,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  cardArrow: { position: 'absolute', width: 14, height: 14, backgroundColor: colors.panel2, borderColor: colors.line, transform: [{ rotate: '45deg' }] },
  arrowUp: { borderLeftWidth: 2, borderTopWidth: 2 },
  arrowDown: { borderRightWidth: 2, borderBottomWidth: 2 },
  lockedNote: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.bg2, borderRadius: 10, padding: 10 },

  soon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.panel,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.line,
    borderRadius: 18,
    padding: 14,
  },
  soonKicker: { fontFamily: fonts.pixel, fontSize: 15, color: colors.dim, letterSpacing: 1.5 },
  soonTitle: { fontFamily: fonts.pixel, fontSize: 26, lineHeight: 28, color: colors.muted },
  soonTag: { backgroundColor: colors.panel3, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 2 },
  soonTagText: { fontFamily: fonts.pixel, fontSize: 17, color: colors.muted, letterSpacing: 1 },
});
