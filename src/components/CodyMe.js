import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import Cody from '../pixel/Cody';
import Text from './Text';
import { colors, fonts } from '../theme';
import { useProgress } from '../state/progress';
import { buzz, playSound } from '../feedback';

// What Cody says and how he looks when you tap him. Picked at random, never the same one twice in a row.
const REACTIONS = [
  { say: 'boop', mood: 'happy' },
  { say: 'hey!', mood: 'wave' },
  { say: 'beep boop', mood: 'excited' },
  { say: 'that tickles', mood: 'wink' },
  { say: 'ow', mood: 'oops' },
  { say: 'again', mood: 'excited' },
  { say: 'ok ok', mood: 'wink' },
  { say: 'bzzt', mood: 'think' },
];

// Cody wearing whatever the learner has equipped in the shop. plain = default mint Cody with no hat.
// tap = true makes him tappable: he hops, changes face and says something short.
export default function CodyMe({ mood = 'idle', size = 4, animated = true, shadow = true, style, plain = false, tap = false }) {
  const { p } = useProgress();
  const color = plain ? 'mint' : p?.equipped?.color || 'mint';
  const hat = plain ? 'none' : p?.equipped?.hat || 'none';

  const [react, setReact] = useState(null); // { say, mood, n }
  const last = useRef(-1);
  const timer = useRef(null);
  const hop = useSharedValue(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hopStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -hop.value * size * 3 }] }), [hop, size]);

  const onTap = useCallback(() => {
    let i = Math.floor(Math.random() * REACTIONS.length);
    if (i === last.current) i = (i + 1) % REACTIONS.length;
    last.current = i;
    const r = REACTIONS[i];
    setReact({ ...r, n: Date.now() });
    buzz('light');
    playSound('tap');
    hop.set(withSequence(withTiming(1, { duration: 120, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 180, easing: Easing.in(Easing.quad) })));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setReact(null), 1100);
  }, [hop]);

  const body = <Cody mood={react ? react.mood : mood} size={size} color={color} hat={hat} animated={animated} shadow={shadow} style={style} />;
  if (!tap) return body;

  return (
    <View>
      <Pressable onPress={onTap} hitSlop={8}>
        <Animated.View style={hopStyle}>{body}</Animated.View>
      </Pressable>
      {react ? (
        <Animated.View key={react.n} pointerEvents="none" entering={FadeIn.duration(120)} exiting={FadeOut.duration(160)} style={styles.sayWrap}>
          <View style={styles.say}>
            <Text style={styles.sayText}>{react.say}</Text>
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sayWrap: { position: 'absolute', top: -22, left: -20, right: -20, alignItems: 'center' },
  say: { backgroundColor: colors.panel, borderWidth: 2, borderColor: colors.line, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 1 },
  sayText: { fontFamily: fonts.pixel, fontSize: 20, lineHeight: 22, color: colors.text },
});
