import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideInRight, SlideOutDown, SlideOutRight } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { Jersey15_400Regular } from '@expo-google-fonts/jersey-15/400Regular';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono/500Medium';
import { IBMPlexMono_600SemiBold } from '@expo-google-fonts/ibm-plex-mono/600SemiBold';
import { ProgressProvider, useProgress } from './src/state/progress';
import { makeReview, makeTopicPractice, partSteps, partsOf, topicResults, weakTopics } from './src/content';
import { BADGES } from './src/state/badges';
import { configureFeedback } from './src/feedback';
import { colors, motion } from './src/theme';
import Cody from './src/pixel/Cody';
import Text from './src/components/Text';
import TabBar from './src/components/TabBar';
import StreakSheet from './src/components/StreakSheet';
import { StreakSheetContext } from './src/state/streakSheet';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LearnScreen from './src/screens/LearnScreen';
import PracticeScreen from './src/screens/PracticeScreen';
import ShopScreen from './src/screens/ShopScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LessonScreen from './src/screens/LessonScreen';
import CompleteScreen from './src/screens/CompleteScreen';
import SandboxScreen from './src/screens/SandboxScreen';
import Gallery from './src/screens/Gallery';

// On the web, nothing in the app can be selected or highlighted by dragging or double clicking
// (the terminal and any text boxes still work). Phones already behave this way.
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent =
    '*{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}' +
    'input,textarea{-webkit-user-select:text;user-select:text}';
  document.head.appendChild(style);
}

// Keep the native splash up until the fonts are ready, so text never pops in with the wrong font.
SplashScreen.preventAutoHideAsync().catch(() => {});

function Loading() {
  return (
    <View style={styles.center}>
      <Cody mood="wave" size={6} />
      <Text style={styles.logo}>
        JS<Text style={{ color: colors.mint, fontFamily: 'Jersey15_400Regular' }}>.</Text>Lingo
      </Text>
    </View>
  );
}

// A full screen that sits on top of the tabs and animates in and out. The tabs stay mounted underneath,
// so the Learn path keeps its place while a lesson is open.
const Layer = ({ children, entering, exiting }) => (
  <Animated.View entering={entering} exiting={exiting} style={styles.layer}>
    {children}
  </Animated.View>
);

function Root() {
  const { p, finishLesson } = useProgress();
  const [tab, setTab] = useState('learn');
  const [lesson, setLesson] = useState(null);
  const [done, setDone] = useState(null); // { result, summary }
  const [sandbox, setSandbox] = useState(false);
  // The streak popup is mounted from the moment it opens until its fade out has finished.
  const [streak, setStreak] = useState('closed'); // closed | open | closing
  const streakTimer = useRef(null);
  const openStreak = useCallback(() => {
    clearTimeout(streakTimer.current);
    setStreak('open');
  }, []);
  const closeStreak = useCallback(() => {
    setStreak((s) => (s === 'open' ? 'closing' : s));
    clearTimeout(streakTimer.current);
    streakTimer.current = setTimeout(() => setStreak('closed'), motion.exit + 40);
  }, []);

  useEffect(() => {
    if (p) configureFeedback({ sound: p.sound, haptics: p.haptics });
  }, [p]);

  // Android back button: close the streak popup, leave sandbox, go back to the Learn tab, otherwise let the app close.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (lesson || done) return true;
      if (streak === 'open') {
        closeStreak();
        return true;
      }
      if (streak === 'closing') return true;
      if (sandbox) {
        setSandbox(false);
        return true;
      }
      if (tab !== 'learn') {
        setTab('learn');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [lesson, done, sandbox, tab, streak, closeStreak]);

  if (!p) return <Loading />;

  if (!p.onboarded) return <OnboardingScreen />;

  // A lesson is played one part at a time. A finished lesson can be replayed whole, as a review.
  const startLesson = (l) => {
    if (p.completed[l.id]) {
      setLesson({ ...l, review: true, blurb: 'a practice run' });
      return;
    }
    const part = Math.min(p.parts[l.id] || 0, partsOf(l) - 1);
    setLesson({ ...l, steps: partSteps(l, part), part, parts: partsOf(l) });
  };

  const startReview = () => {
    const review = makeReview(p.mistakes.map((m) => m.id));
    if (review.steps.length) setLesson(review);
  };

  // a round on the topics that went worst
  const startWeak = () => {
    const weak = weakTopics(p.topics);
    const practice = makeTopicPractice(weak.map((w) => w.id), p.mistakes.map((m) => m.id));
    if (practice.steps.length >= 3) setLesson(practice);
  };

  return (
    <StreakSheetContext.Provider value={openStreak}>
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* Learn stays mounted so it keeps its scroll spot: switching back never replays a scroll from the top. */}
        <View style={[StyleSheet.absoluteFill, { opacity: tab === 'learn' ? 1 : 0 }]} pointerEvents={tab === 'learn' ? 'auto' : 'none'}>
          <LearnScreen onStart={startLesson} />
        </View>
        {tab !== 'learn' ? (
          <Animated.View key={tab} entering={FadeIn.duration(160)} exiting={FadeOut.duration(120)} style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg }]}>
            {tab === 'practice' ? <PracticeScreen onSandbox={() => setSandbox(true)} onReview={startReview} onWeak={startWeak} /> : null}
            {tab === 'shop' ? <ShopScreen /> : null}
            {tab === 'profile' ? <ProfileScreen /> : null}
          </Animated.View>
        ) : null}
      </View>
      <TabBar tab={tab} onChange={setTab} />

      {streak !== 'closed' ? <StreakSheet key="streak" closing={streak === 'closing'} onClose={closeStreak} /> : null}

      {sandbox ? (
        <Layer key="sandbox" entering={SlideInRight.duration(260)} exiting={SlideOutRight.duration(220)}>
          <SandboxScreen onExit={() => setSandbox(false)} />
        </Layer>
      ) : null}

      {lesson ? (
        <Layer key="lesson" entering={SlideInDown.duration(300)} exiting={SlideOutDown.duration(240)}>
          <LessonScreen
            key={`${lesson.id}:${lesson.part || 0}`}
            lesson={lesson}
            onExit={() => setLesson(null)}
            onFinish={(res) => {
              const summary = finishLesson(lesson.review ? null : lesson.id, { ...res, weak: lesson.id === 'weak', topics: topicResults(res.clean, res.missed) });
              setLesson(null);
              setDone({ result: res, summary });
            }}
          />
        </Layer>
      ) : null}

      {done ? (
        <Layer key="done" entering={FadeIn.duration(260)} exiting={FadeOut.duration(220)}>
          <CompleteScreen result={done.result} summary={done.summary} onContinue={() => setDone(null)} />
        </Layer>
      ) : null}
    </View>
    </StreakSheetContext.Provider>
  );
}

export default function App() {
  // Jersey 15 (pixel) for titles and numbers, Nunito for sentences, IBM Plex Mono for code.
  const [loaded] = useFonts({
    Jersey15_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    IBMPlexMono_500Medium,
    IBMPlexMono_600SemiBold,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync().catch(() => {});
  }, [loaded]);

  const hash = Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.hash : '';
  if (hash === '#gallery') return <Gallery />;
  // dev only (web): #complete previews the whole reward flow with made up results, #complete-many with a pile of badges
  if ((hash === '#complete' || hash === '#complete-many') && loaded) {
    return (
      <SafeAreaProvider>
        <View style={styles.phone}>
          <ProgressProvider>
            <CompleteScreen
              result={{ review: false, xp: 14, gems: 10, perfect: true, total: 5, firstTry: 5 }}
              summary={{
                leveledUp: true,
                level: 3,
                newBadges: BADGES.slice(0, hash === '#complete-many' ? 14 : 2),
                goalReached: true,
                bonusGems: 5,
                streak: 4,
                streakGrew: true,
                goalMin: 10,
                secsToday: 600,
                lessonDone: true,
                part: 0,
                parts: 1,
              }}
              onContinue={() => {}}
            />
          </ProgressProvider>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.outer}>
        <View style={styles.phone}>
          {loaded ? (
            <ProgressProvider>
              <Root />
            </ProgressProvider>
          ) : null}
        </View>
      </View>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // On a wide browser window, keep the app phone-sized and centered.
  outer: { flex: 1, backgroundColor: '#05070b', alignItems: 'center' },
  phone: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: colors.bg, overflow: 'hidden' },
  layer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: colors.bg },
  logo: { fontFamily: 'Jersey15_400Regular', fontSize: 60, lineHeight: 62, color: colors.text },
});
