import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Keyboard, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts, keyboardBehavior, motion } from '../theme';
import { Panel, PixelButton, ProgressBar, type, useShake } from '../components/ui';
import RichText from '../components/RichText';
import CodyMe from '../components/CodyMe';
import { Icon } from '../pixel/icons';
import { getLesson } from '../content';
import { useProgress } from '../state/progress';
import { TermWindow } from '../components/Terminal';
import { VOICE, pick } from '../util';
import { bad, buzz, good } from '../feedback';
import TalkStep from '../steps/TalkStep';
import { ChoiceStep, PredictStep } from '../steps/ChoiceStep';
import TerminalStep from '../steps/TerminalStep';
import BlocksStep from '../steps/BlocksStep';
import BugStep from '../steps/BugStep';

// How long one part of a lesson may take, in seconds.
const LIMIT = 180;

const COMPONENTS = {
  talk: TalkStep,
  choice: ChoiceStep,
  predict: PredictStep,
  terminal: TerminalStep,
  blocks: BlocksStep,
  bug: BugStep,
};

let uidCounter = 0;
const makeItem = (step, redo = false) => ({ step, uid: ++uidCounter, redo });

// A one-line name for a question, so the redo screen can list what was missed.
const stepName = (step) => {
  const raw = step.type === 'terminal' ? step.task : step.type === 'predict' ? `what does ${String(step.code).split(String.fromCharCode(10))[0]} print?` : step.prompt;
  return String(raw || 'question').split('~').join('');
};

// Shows between the first pass and the redo round: which questions were missed, then a button to redo them.
function RedoNotice({ items, onGo }) {
  return (
    <Animated.View entering={FadeIn.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.intro}>
      <View style={styles.redo}>
        <CodyMe mood="think" size={6} />
        <Text style={[type.h2, { textAlign: 'center' }]}>redo the ones you missed</Text>
        <Text style={[type.small, { textAlign: 'center' }]}>{items.length === 1 ? 'one question to get right.' : `${items.length} questions to get right.`}</Text>
        <Panel style={{ alignSelf: 'stretch', gap: 10 }}>
          {items.slice(0, 5).map((it, n) => (
            <View key={it.uid} style={styles.redoRow}>
              <Text style={styles.redoNum}>{n + 1}</Text>
              <Text style={styles.redoText} numberOfLines={2}>
                {stepName(it.step)}
              </Text>
            </View>
          ))}
          {items.length > 5 ? <Text style={type.small}>{`and ${items.length - 5} more`}</Text> : null}
        </Panel>
        <PixelButton title="redo them" onPress={onGo} style={{ alignSelf: 'stretch' }} />
      </View>
    </Animated.View>
  );
}

// The splash that shows the lesson name for a moment before the first question.
function Intro({ lesson, onDone }) {
  const meta = getLesson(lesson.id);
  const partTag = lesson.parts > 1 ? ` / PART ${lesson.part + 1} OF ${lesson.parts}` : '';
  const kicker = lesson.review ? 'REVIEW' : lesson.test && meta ? `${meta.unit.title.toUpperCase()} / FINAL TEST` : meta ? `${meta.unit.title.toUpperCase()} / LESSON ${meta.indexInUnit + 1}${partTag}` : 'LESSON';
  const color = meta ? meta.unit.color : colors.mint;
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <Animated.View exiting={FadeOut.duration(220)} style={styles.intro}>
      <Pressable style={styles.introInner} onPress={onDone}>
        <Animated.View entering={FadeIn.duration(motion.enter)}>
          <CodyMe mood="wave" size={6} />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(120).duration(300)} style={{ alignItems: 'center', gap: 6 }}>
          <Text style={[styles.introKicker, { color }]}>{kicker}</Text>
          <Text style={styles.introTitle}>{lesson.title}</Text>
          <Text style={type.small}>{lesson.blurb}</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

// The countdown in the header. It counts real seconds into elapsedRef, so the daily goal measures real time.
// With no limit (reviews) it just counts and shows nothing.
function Clock({ running, limit, runKey, elapsedRef, onUp }) {
  const [secs, setSecs] = useState(0);
  const [seenKey, setSeenKey] = useState(runKey);
  if (seenKey !== runKey) {
    setSeenKey(runKey);
    setSecs(0);
  }
  useEffect(() => {
    elapsedRef.current = secs;
  }, [secs, elapsedRef]);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (limit && secs >= limit) onUp();
  }, [secs, limit, onUp]);
  if (!limit) return null;
  const left = Math.max(0, limit - secs);
  const text = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  return <Text style={[styles.clock, left <= 30 && { color: colors.orange }]}>{text}</Text>;
}

// What shows when the time runs out: Cody loses it.
function CrashOut({ onRetry, onLeave, test }) {
  const [shakeStyle, shake] = useShake();
  useEffect(() => {
    shake();
  }, [shake]);
  return (
    <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(motion.exit)} style={[styles.overlay, { backgroundColor: 'rgba(30,5,10,0.94)' }]}>
      <Animated.View entering={FadeInDown.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.crash}>
        <Animated.View style={shakeStyle}>
          <CodyMe mood="angry" size={6} />
        </Animated.View>
        <Text style={[type.h2, { textAlign: 'center', color: colors.red }]}>cody crashed out</Text>
        <TermWindow title="cody.exe" style={{ alignSelf: 'stretch' }}>
          <Text style={styles.crashLine}>{'> run lesson'}</Text>
          <Text style={[styles.crashLine, { color: colors.red }]}>TimeoutError: time is up</Text>
          <Text style={[styles.crashLine, { color: colors.red }]}>cody.exe stopped working</Text>
        </TermWindow>
        <Text style={[type.small, { textAlign: 'center' }]}>{test ? 'you ran out of time. the whole test starts over.' : 'you ran out of time. this part starts over.'}</Text>
        <View style={{ gap: 10, alignSelf: 'stretch', marginTop: 4 }}>
          <PixelButton title="try again" onPress={onRetry} />
          <PixelButton title="back to path" tone="gray" onPress={onLeave} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

export default function LessonScreen({ lesson, onExit, onFinish }) {
  const insets = useSafeAreaInsets();
  const { recordRun, addTime } = useProgress();

  const [queue, setQueue] = useState(() => lesson.steps.map((s) => makeItem(s)));
  const [pos, setPos] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | correct | wrong
  const [feedback, setFeedback] = useState(null);
  const [ready, setReady] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [intro, setIntro] = useState(true);
  const [timeUp, setTimeUp] = useState(false);
  const [redoNotice, setRedoNotice] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [shakeStyle, shake] = useShake();

  const stepRef = useRef(null);
  const slipped = useRef(new Set()); // steps that were wrong or needed retries
  const clean = useRef(new Set()); // steps right on the first try
  const firstTry = useRef(0);
  const elapsed = useRef(0);

  const total = lesson.steps.filter((s) => s.type !== 'talk').length;
  const item = queue[pos];
  const step = item.step;
  const Step = COMPONENTS[step.type];
  const isTalk = step.type === 'talk';
  const isTerminal = step.type === 'terminal';

  const handleReady = useCallback((v) => setReady(v), []);
  const handleEdit = useCallback(() => setFeedback((f) => (f && f.kind === 'retry' ? null : f)), []);
  const endIntro = useCallback(() => setIntro(false), []);
  const timed = !lesson.review;
  const onUp = useCallback(() => setTimeUp(true), []);

  // when the time is up: the minutes still count, and it should feel bad
  useEffect(() => {
    if (!timeUp) return;
    addTime(elapsed.current);
    bad();
    buzz('error');
  }, [timeUp, addTime]);

  const retry = () => {
    setQueue(lesson.steps.map((s) => makeItem(s)));
    setPos(0);
    setStatus('idle');
    setFeedback(null);
    setReady(false);
    slipped.current = new Set();
    clean.current = new Set();
    firstTry.current = 0;
    setAttempt((a) => a + 1);
    setTimeUp(false);
    setRedoNotice(false);
  };

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setConfirmQuit(true);
      return true;
    });
    return () => sub.remove();
  }, []);

  const finish = () => {
    const slippedCount = slipped.current.size;
    const review = !!lesson.review;
    // a normal lesson is worth 6 to 14 XP depending on how many you got right first try; review pays 1 per clean answer
    const part = lesson.part || 0;
    const parts = lesson.parts || 1;
    const lastPart = part + 1 >= parts;
    const xp = review ? firstTry.current : Math.max(2, Math.round((6 + (8 * firstTry.current) / Math.max(1, total)) / parts));
    const perfect = slippedCount === 0;
    onFinish({
      review,
      xp,
      gems: review || !lastPart ? 0 : (lesson.test ? 10 : 5) + (perfect ? 5 : 0),
      perfect,
      missed: [...slipped.current],
      clean: [...clean.current],
      total,
      firstTry: firstTry.current,
      secs: elapsed.current,
      test: !!lesson.test,
      part,
      parts,
    });
  };

  const advance = () => {
    setFeedback(null);
    setStatus('idle');
    setReady(false);
    if (pos + 1 >= queue.length) finish();
    else {
      // the first redo question comes up: say which ones were missed before starting them
      if (queue[pos + 1].redo && !item.redo) setRedoNotice(true);
      setPos(pos + 1);
    }
  };

  const checking = useRef(false);
  const primary = async () => {
    if (isTalk) {
      buzz('light');
      advance();
      return;
    }
    if (status !== 'idle') {
      advance();
      return;
    }
    if (checking.current) return;
    checking.current = true;
    let r;
    try {
      r = await stepRef.current.check(); // most steps answer at once, code that waits answers a moment later
    } finally {
      checking.current = false;
    }
    if (r.correct) {
      good();
      if (!slipped.current.has(step.id)) {
        firstTry.current += 1;
        clean.current.add(step.id);
      }
      setStatus('correct');
      setFeedback({ kind: 'correct', text: pick(VOICE.correct), explain: step.explain });
    } else if (r.retry) {
      Keyboard.dismiss(); // make room to read Cody's feedback next to the code
      bad();
      shake();
      slipped.current.add(step.id);
      setFeedback({ kind: 'retry', text: r.message, hint: r.hint, attempts: r.attempts, canShow: !!step.solution && r.attempts >= 3 });
    } else {
      bad();
      shake();
      slipped.current.add(step.id);
      setStatus('wrong');
      setFeedback({ kind: 'wrong', text: pick(VOICE.wrong), answer: r.answer, explain: step.explain });
      setQueue((q) => [...q, makeItem(step, true)]);
    }
  };

  const showAnswer = () => {
    slipped.current.add(step.id);
    stepRef.current.showSolution();
    setFeedback(null);
  };

  const label = isTalk ? 'continue' : status !== 'idle' ? 'continue' : isTerminal ? 'run' : 'check';
  const tone = status === 'wrong' ? 'red' : 'mint';
  const disabled = !isTalk && status === 'idle' && !ready;

  // the footer slowly changes color: neutral, green for right, red for wrong
  const mood = useSharedValue(0);
  useEffect(() => {
    mood.set(withTiming(status === 'correct' ? 1 : status === 'wrong' ? 2 : 0, { duration: 200 }));
  }, [status, mood]);
  const footerColors = useAnimatedStyle(
    () => ({
      backgroundColor: interpolateColor(mood.value, [0, 1, 2], [colors.bg, colors.mintBg, colors.redBg]),
      borderTopColor: interpolateColor(mood.value, [0, 1, 2], [colors.line, colors.mintDark, colors.redDark]),
    }),
    [mood]
  );

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={keyboardBehavior}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Pressable onPress={() => setConfirmQuit(true)} hitSlop={14} style={styles.close}>
          <Icon name="cross" size={2} />
        </Pressable>
        {/* dev only: long-press the progress bar to skip to the end of the lesson */}
        <Pressable style={{ flex: 1 }} onLongPress={__DEV__ ? finish : undefined} delayLongPress={600}>
          <ProgressBar value={pos / queue.length} height={18} />
        </Pressable>
        <Clock running={!intro && !confirmQuit && !timeUp && !redoNotice} limit={timed ? lesson.limit || LIMIT : 0} runKey={attempt} elapsedRef={elapsed} onUp={onUp} />
      </View>

      <Animated.View style={[{ flex: 1 }, shakeStyle]}>
        <Animated.View
          key={item.uid}
          entering={FadeIn.delay(90).duration(motion.enter)}
          exiting={FadeOut.duration(motion.exit)}
          style={StyleSheet.absoluteFill}
        >
          {item.redo ? <Text style={styles.redoTag}>MISSED EARLIER</Text> : null}
          <View style={{ flex: 1 }}>
            <Step
              ref={stepRef}
              step={step}
              locked={status !== 'idle'}
              status={status}
              onReady={handleReady}
              onEdit={handleEdit}
              onRan={recordRun}
            />
          </View>
        </Animated.View>
      </Animated.View>

      <Animated.View
        layout={LinearTransition.duration(180)}
        style={[styles.footer, footerColors, { paddingBottom: insets.bottom + 12 }]}
      >
        {feedback ? <FeedbackPanel key={`${item.uid}:${feedback.kind}`} fb={feedback} onShowAnswer={showAnswer} /> : null}
        <PixelButton title={label} tone={tone} disabled={disabled} onPress={primary} />
      </Animated.View>

      {confirmQuit ? (
        <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(140)} style={styles.overlay}>
          <Animated.View entering={FadeInDown.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.dialog}>
            <CodyMe mood="sad" size={5} />
            <Text style={[type.h2, { textAlign: 'center' }]}>leaving already?</Text>
            <Text style={[type.small, { textAlign: 'center' }]}>you will lose the progress you made in this lesson.</Text>
            <View style={{ gap: 10, alignSelf: 'stretch', marginTop: 6 }}>
              <PixelButton title="keep going" onPress={() => setConfirmQuit(false)} />
              <PixelButton title="quit lesson" tone="gray" onPress={onExit} />
            </View>
          </Animated.View>
        </Animated.View>
      ) : null}

      {redoNotice ? <RedoNotice items={queue.filter((q) => q.redo)} onGo={() => setRedoNotice(false)} /> : null}

      {timeUp ? <CrashOut onRetry={retry} onLeave={onExit} test={!!lesson.test} /> : null}

      {intro ? <Intro lesson={lesson} onDone={endIntro} /> : null}
    </KeyboardAvoidingView>
  );
}

function FeedbackPanel({ fb, onShowAnswer }) {
  const ok = fb.kind === 'correct';
  const color = ok ? colors.mint : colors.red;
  return (
    <Animated.View entering={FadeInDown.duration(motion.enter)} exiting={FadeOut.duration(100)} style={styles.fb}>
      <CodyMe mood={ok ? 'happy' : fb.kind === 'retry' ? 'think' : 'oops'} size={2} animated={false} shadow={false} />
      <ScrollView style={{ flex: 1, maxHeight: 190 }} showsVerticalScrollIndicator={false}>
        <Text style={[styles.fbTitle, { color }]}>{ok ? fb.text : fb.kind === 'wrong' ? fb.text : 'not yet'}</Text>
        {fb.kind === 'retry' ? <Text style={styles.fbMono}>{fb.text}</Text> : null}
        {fb.kind === 'wrong' && fb.answer ? <RichText style={styles.fbBody}>{`answer: ~${fb.answer}~`}</RichText> : null}
        {fb.explain && fb.kind !== 'retry' ? <RichText style={styles.fbBody}>{fb.explain}</RichText> : null}
        {fb.hint ? <RichText style={[styles.fbBody, { color: colors.yellow }]}>{`hint: ${fb.hint}`}</RichText> : null}
        {fb.canShow ? (
          <Pressable onPress={onShowAnswer} style={{ marginTop: 8 }}>
            <Text style={styles.link}>show me the answer</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingBottom: 8 },
  clock: { fontFamily: fonts.pixel, fontSize: 24, lineHeight: 26, color: colors.muted, minWidth: 48, textAlign: 'right' },
  crash: { alignSelf: 'stretch', alignItems: 'center', gap: 14 },
  crashLine: { fontFamily: fonts.mono, fontSize: 14, lineHeight: 21, color: colors.text },
  close: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.panel2, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 2, gap: 12, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  fb: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  fbTitle: { fontFamily: fonts.pixel, fontSize: 28, lineHeight: 30, marginBottom: 4 },
  fbBody: { fontSize: 15, lineHeight: 21, color: colors.text, marginTop: 2 },
  fbMono: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 19, color: colors.text, marginTop: 2 },
  link: { color: colors.cyan, fontFamily: fonts.pixel, fontSize: 20, textDecorationLine: 'underline' },
  redo: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  redoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  redoNum: { fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, color: colors.orange, width: 18 },
  redoText: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 15, lineHeight: 21, color: colors.text },
  redoTag: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, letterSpacing: 1.5, color: colors.orange, paddingHorizontal: 18, paddingTop: 6 },
  intro: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.bg },
  introInner: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24, padding: 24 },
  introKicker: { fontFamily: fonts.pixel, fontSize: 20, letterSpacing: 2 },
  introTitle: { fontFamily: fonts.pixel, fontSize: 42, lineHeight: 46, color: colors.text, textAlign: 'center' },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5,7,11,0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  dialog: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.panel,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.line,
    borderRadius: 22,
    padding: 22,
  },
});
