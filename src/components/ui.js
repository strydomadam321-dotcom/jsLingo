import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Text from './Text';
import { Icon } from '../pixel/icons';
import { colors, fonts, motion, springs } from '../theme';

// Shared building blocks: buttons, bars, cards, and little animation helpers.
// (Every useAnimatedStyle here has a dependency array. The web build has no worklets Babel plugin and needs them.)

const tones = {
  mint: { face: colors.mint, edge: colors.mintDark, text: '#05261d' },
  cyan: { face: colors.cyan, edge: colors.cyanDark, text: '#04222d' },
  yellow: { face: colors.yellow, edge: colors.yellowDark, text: '#2b2200' },
  orange: { face: colors.orange, edge: colors.orangeDark, text: '#2b1400' },
  purple: { face: colors.purple, edge: colors.purpleDark, text: '#1a0d33' },
  pink: { face: colors.pink, edge: '#d9578f', text: '#33081c' },
  red: { face: colors.red, edge: colors.redDark, text: '#2b0a0a' },
  gray: { face: colors.panel3, edge: '#161e36', text: colors.text },
};
const DISABLED = { face: '#232c45', edge: '#182036', text: colors.dim };
const EDGE = 5;

// Chunky button with a thick bottom edge. It sinks when you press it and springs back.
export function PixelButton({ title, onPress, tone = 'mint', disabled = false, small = false, icon, style, textStyle }) {
  const t = disabled ? DISABLED : tones[tone] || tones.mint;
  const down = useSharedValue(0);
  const faceMove = useAnimatedStyle(() => ({ transform: [{ translateY: down.value * (EDGE - 1) }] }), [down]);
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        down.value = withTiming(1, { duration: 70 });
      }}
      onPressOut={() => {
        down.value = withSpring(0, springs.snappy);
      }}
      style={style}
    >
      <View style={{ backgroundColor: t.edge, borderRadius: small ? 12 : 16, paddingBottom: EDGE }}>
        <Animated.View
          style={[styles.face, small && styles.faceSmall, { backgroundColor: t.face, borderRadius: small ? 12 : 16 }, faceMove]}
        >
          {icon}
          {title ? (
            <Text style={[styles.btnText, small && styles.btnTextSmall, { color: t.text }, textStyle]}>{title.toUpperCase()}</Text>
          ) : null}
        </Animated.View>
      </View>
    </Pressable>
  );
}

// Anything that should squish a little when it is pressed (cards, list rows, tabs).
export function PressableScale({ onPress, children, style, disabled = false, to = 0.96, onLongPress, hitSlop }) {
  const s = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }), [s]);
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
      hitSlop={hitSlop}
      onPressIn={() => {
        s.set(withTiming(to, { duration: 80 }));
      }}
      onPressOut={() => {
        s.set(withSpring(1, springs.pop));
      }}
    >
      <Animated.View style={[style, anim]}>{children}</Animated.View>
    </Pressable>
  );
}

const clamp01 = (n) => Math.max(0, Math.min(1, n));

// A rounded progress bar that slides to its new value, with a soft highlight on top.
export function ProgressBar({ value, color = colors.mint, height = 16, track = colors.panel3, style }) {
  const w = useSharedValue(clamp01(value));
  const [full, setFull] = useState(0); // width of the whole bar in pixels
  useEffect(() => {
    w.value = withTiming(clamp01(value), { duration: 600, easing: Easing.out(Easing.cubic) });
  }, [value, w]);
  // pixel widths animate reliably everywhere (percentages do not on the web)
  const fill = useAnimatedStyle(() => ({ width: Math.max(height, w.value * full) }), [w, full, height]);
  const r = height / 2;
  return (
    <View
      onLayout={(e) => setFull(e.nativeEvent.layout.width)}
      style={[{ height, borderRadius: r, backgroundColor: track, overflow: 'hidden' }, style]}
    >
      <Animated.View style={[{ height: '100%', borderRadius: r, backgroundColor: color }, fill]}>
        <View
          style={{
            position: 'absolute',
            top: Math.round(height * 0.2),
            left: Math.round(height * 0.45),
            right: Math.round(height * 0.45),
            height: Math.max(2, Math.round(height * 0.2)),
            borderRadius: 4,
            backgroundColor: 'rgba(255,255,255,0.4)',
          }}
        />
      </Animated.View>
    </View>
  );
}

export function Panel({ children, style, tone }) {
  const border = tone === 'mint' ? colors.mintDark : tone === 'red' ? colors.redDark : tone === 'yellow' ? colors.yellowDark : colors.line;
  const bg = tone === 'mint' ? colors.mintBg : tone === 'red' ? colors.redBg : colors.panel;
  return <View style={[styles.panel, { borderColor: border, backgroundColor: bg }, style]}>{children}</View>;
}

// Speech bubble with a small tail pointing left toward Cody.
export function Bubble({ children, style, tail = true }) {
  return (
    <View style={[{ flex: 1, justifyContent: 'center' }, style]}>
      <View style={styles.bubble}>{children}</View>
      {tail ? <View style={styles.tail} /> : null}
    </View>
  );
}

// A round colored badge with a pixel icon inside. dull makes it gray (locked).
export function IconTile({ name, color = colors.mint, size = 56, iconSize = 2, dull = false, round = false, style }) {
  const bg = dull ? colors.panel3 : color;
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: round ? size / 2 : size * 0.3,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      <View style={{ backgroundColor: 'rgba(0,0,0,0.22)', borderRadius: round ? size / 2 : size * 0.26, width: size - 8, height: size - 8, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={name} size={iconSize} dull={dull} />
      </View>
    </View>
  );
}

// An icon next to a number. The number bounces whenever it changes.
export function Stat({ icon, value, color = colors.text, dull = false, size = 2 }) {
  const s = useSharedValue(1);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    s.value = withSequence(withTiming(1.14, { duration: 110 }), withTiming(1, { duration: 160 }));
  }, [value, s]);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }), [s]);
  return (
    <Animated.View style={[styles.stat, anim]}>
      <Icon name={icon} size={size} dull={dull} />
      <Text style={[styles.statText, { color: dull ? colors.dim : color }]}>{value}</Text>
    </Animated.View>
  );
}

// Fades and slides its children up a few pixels when they appear, and fades out when they leave.
export function Reveal({ children, delay = 0, style }) {
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(motion.enter + 60).easing(Easing.out(Easing.cubic))}
      exiting={FadeOut.duration(motion.exit)}
      style={style}
    >
      {children}
    </Animated.View>
  );
}

// A plain fade in and out. (Kept the old name so callers did not have to change.)
export function Pop({ children, delay = 0, style }) {
  return (
    <Animated.View entering={FadeIn.delay(delay).duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={style}>
      {children}
    </Animated.View>
  );
}

// const [shakeStyle, shake] = useShake(); <Animated.View style={shakeStyle}> ... shake() on a wrong answer.
export function useShake() {
  const x = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }), [x]);
  const shake = useCallback(() => {
    x.set(withSequence(withTiming(-9, { duration: 50 }), withRepeat(withTiming(9, { duration: 90 }), 5, true), withTiming(0, { duration: 50 })));
  }, [x]);
  return [style, shake];
}

// Counts up from 0 to `to`.
export function CountUp({ to, duration = 900, delay = 0, style, prefix = '', suffix = '' }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now;
      const k = Math.min(1, (now - start) / duration);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const t0 = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(t0);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);
  return (
    <Text style={style}>
      {prefix}
      {v}
      {suffix}
    </Text>
  );
}

const CONFETTI = [colors.mint, colors.cyan, colors.yellow, colors.pink, colors.purple, colors.orange, '#ffffff'];

function Piece({ t, vx, vy, g, spin, size, color, delay, wide }) {
  const style = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.value - delay) / (1 - delay)));
    const fade = p < 0.8 ? 1 : 1 - (p - 0.8) / 0.2;
    return {
      opacity: p <= 0 ? 0 : fade,
      transform: [{ translateX: vx * p }, { translateY: vy * p + 0.5 * g * p * p }, { rotate: `${spin * p}deg` }],
    };
  }, [t, vx, vy, g, spin, delay]);
  return <Animated.View style={[{ position: 'absolute', width: wide ? size * 2 : size, height: size, backgroundColor: color }, style]} />;
}

// A burst of square confetti. Change `burst` (any number) to fire it again. Set it to 0 for nothing.
// `at` is where it shoots from, as fractions of the screen: { x: 0.5, y: 0.45 } is the middle.
function makePieces(count, palette) {
  return Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 160 + Math.random() * 260;
    return {
      key: i,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      g: 520 + Math.random() * 260,
      spin: (Math.random() - 0.5) * 900,
      size: 6 + Math.round(Math.random() * 6),
      color: palette[i % palette.length],
      delay: Math.random() * 0.12,
      wide: Math.random() < 0.3,
    };
  });
}

export function Confetti({ burst = 1, count = 44, at, palette = CONFETTI }) {
  // a new burst number remounts the pieces, which picks fresh random ones and plays the fall again
  return burst ? <Burst key={burst} count={count} at={at || { x: 0.5, y: 0.45 }} palette={palette} /> : null;
}

function Burst({ count, at, palette }) {
  const t = useSharedValue(0);
  const [pieces] = useState(() => makePieces(count, palette));
  useEffect(() => {
    t.value = withTiming(1, { duration: 2200, easing: Easing.linear });
  }, [t]);
  return (
    <View pointerEvents="none" style={styles.confetti}>
      <View style={{ position: 'absolute', left: `${at.x * 100}%`, top: `${at.y * 100}%`, width: 0, height: 0 }}>
        {pieces.map(({ key, ...rest }) => (
          <Piece key={key} t={t} {...rest} />
        ))}
      </View>
    </View>
  );
}

// "+10 XP" style label that floats up and fades out. Remount it (change its key) to play again.
export function FloatText({ children, color = colors.yellow, style }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) });
  }, [p]);
  const anim = useAnimatedStyle(
    () => ({ opacity: p.value < 0.7 ? 1 : 1 - (p.value - 0.7) / 0.3, transform: [{ translateY: -60 * p.value }, { scale: 0.8 + 0.3 * Math.min(1, p.value * 4) }] }),
    [p]
  );
  return (
    <Animated.View pointerEvents="none" style={[anim, style]}>
      <Text style={{ fontFamily: fonts.pixel, fontSize: 36, color }}>{children}</Text>
    </Animated.View>
  );
}

export const type = StyleSheet.create({
  title: { fontFamily: fonts.pixel, fontSize: 40, color: colors.text, lineHeight: 44 },
  h1: { fontFamily: fonts.pixel, fontSize: 32, color: colors.text, lineHeight: 36 },
  h2: { fontFamily: fonts.pixel, fontSize: 26, color: colors.text, lineHeight: 30 },
  h3: { fontFamily: fonts.bodyHeavy, fontSize: 18, color: colors.text, lineHeight: 24 },
  body: { fontSize: 17, lineHeight: 25, color: colors.text },
  small: { fontSize: 14, lineHeight: 20, color: colors.muted },
  label: { fontFamily: fonts.pixel, fontSize: 17, color: colors.muted, letterSpacing: 1 },
});

const styles = StyleSheet.create({
  face: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    minHeight: 54,
  },
  faceSmall: { paddingVertical: 8, paddingHorizontal: 14, minHeight: 40 },
  btnText: { fontFamily: fonts.pixel, fontSize: 26, letterSpacing: 1.5, lineHeight: 30 },
  btnTextSmall: { fontSize: 20, lineHeight: 24 },
  panel: { borderWidth: 2, borderBottomWidth: 4, borderRadius: 16, padding: 14 },
  bubble: {
    backgroundColor: colors.panel,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  tail: {
    position: 'absolute',
    left: -6,
    top: 20,
    width: 12,
    height: 12,
    backgroundColor: colors.panel,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.line,
    transform: [{ rotate: '45deg' }],
  },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontFamily: fonts.pixel, fontSize: 28, lineHeight: 32 },
  confetti: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
