import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import Text from './Text';
import { colors, fonts, motion } from '../theme';
import { Confetti, CountUp, PixelButton, type, useShake } from './ui';
import Cody, { itemName } from '../pixel/Cody';
import { Icon } from '../pixel/icons';
import { MAX_FREEZES, useProgress } from '../state/progress';
import { TIERS } from '../state/chests';
import { RARITY } from '../state/shop';
import { buzz, good } from '../feedback';

export const TIER_COLOR = { bronze: '#d98a4a', silver: '#c3cde4', gold: colors.yellow };
const cap = (tier) => `${tier[0].toUpperCase()}${tier.slice(1)}`;
export const CHEST_SIZE = 4; // icon pixels, so the chest is 64 px wide

// A chest beside a lesson. Gray until the lesson is done, then it can be opened once.
// state: locked | ready | opened
export function ChestSpot({ tier, state, onPress, style }) {
  const [shakeStyle, shake] = useShake();
  const color = TIER_COLOR[tier];
  // a locked chest is a plain light gray one, easy to see against the dark path
  const icon = state === 'opened' ? `chestOpen${cap(tier)}` : state === 'locked' ? 'chestLocked' : `chest${cap(tier)}`;
  return (
    <Animated.View style={[styles.spot, style, shakeStyle]}>
      <Pressable
        onPress={() => {
          if (state === 'locked') {
            shake();
            buzz('error');
          } else if (state === 'ready') {
            buzz('light');
            onPress();
          }
        }}
        style={styles.hit}
      >
        <Icon name={icon} size={CHEST_SIZE} dull={state === 'opened'} />
      </Pressable>
      <Text style={[styles.label, { color: state === 'ready' ? color : colors.muted }]}>{state === 'opened' ? 'opened' : state === 'locked' ? 'locked' : TIERS[tier].name}</Text>
    </Animated.View>
  );
}

// Opening a chest: just the chest on a dark screen. Tap it 3 to 5 times and it bursts open.
const sparkColors = (tier) => [TIER_COLOR[tier], colors.yellow, '#ffffff'];
const CHEST_AT = { x: 0.5, y: 0.4 };

export function ChestReveal({ tier, chestId, onClose }) {
  const { p, openChest, equip } = useProgress();
  const [need] = useState(() => 3 + Math.floor(Math.random() * 3));
  const [taps, setTaps] = useState(0);
  const [reward, setReward] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [spark, setSpark] = useState(0);
  const [burst, setBurst] = useState(0);
  const [shakeStyle, shake] = useShake();
  const color = TIER_COLOR[tier];

  // let the open chest show for a moment, then bring in what was inside
  useEffect(() => {
    if (!reward) return undefined;
    const t = setTimeout(() => setRevealed(true), 1100);
    return () => clearTimeout(t);
  }, [reward]);

  const tap = () => {
    if (reward) return;
    shake();
    const n = taps + 1;
    setTaps(n);
    if (n < need) {
      buzz('light');
      setSpark(n);
      return;
    }
    const r = openChest(chestId, tier);
    if (!r) return;
    good();
    setReward(r);
    setBurst(1);
  };

  const rarity = reward && reward.type === 'item' ? RARITY[reward.rarity] : null;
  const wearColor = reward && reward.type === 'item' && reward.kind === 'color' ? reward.id : p.equipped.color;
  const wearHat = reward && reward.type === 'item' && reward.kind === 'hat' ? reward.id : p.equipped.hat;

  return (
    <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(motion.exit)} style={styles.overlay}>
      {!revealed ? (
        <Animated.View key="tap" exiting={FadeOut.duration(motion.exit)} style={styles.stage}>
          <Animated.View style={shakeStyle}>
            <Pressable onPress={tap} style={({ pressed }) => [styles.big, { opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.96 : 1 }] }]}>
              <Icon name={reward ? `chestOpen${cap(tier)}` : `chest${cap(tier)}`} size={10} />
            </Pressable>
          </Animated.View>
          <Text style={[type.h2, { textAlign: 'center' }]}>{TIERS[tier].name}</Text>
          <View style={styles.pips}>
            {Array.from({ length: need }, (_, i) => (
              <View key={i} style={[styles.pip, { backgroundColor: i < taps ? color : colors.line }]} />
            ))}
          </View>
          <Text style={[type.small, { textAlign: 'center' }]}>{reward ? ' ' : 'tap the chest to open it'}</Text>
        </Animated.View>
      ) : reward.type === 'freeze' ? (
        <Animated.View key="freeze" entering={FadeIn.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.stage}>
          <Icon name="freeze" size={8} />
          <Text style={[styles.rarity, { color: colors.cyan }]}>FOUND</Text>
          <Text style={[type.h2, { textAlign: 'center' }]}>streak freeze</Text>
          <Text style={[type.small, { textAlign: 'center' }]}>
            it covers one missed day, so your streak survives. you hold {p.freezes} / {MAX_FREEZES}.
          </Text>
          <View style={styles.buttons}>
            <PixelButton title="collect" onPress={onClose} />
          </View>
        </Animated.View>
      ) : reward.type === 'gems' ? (
        <Animated.View key="gems" entering={FadeIn.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.stage}>
          <Icon name="gem" size={8} />
          <CountUp to={reward.gems} prefix="+" delay={100} style={[styles.amount, { color: colors.cyan }]} />
          <Text style={[type.small, { textAlign: 'center' }]}>gems, added to your total.</Text>
          <View style={styles.buttons}>
            <PixelButton title="collect" onPress={onClose} />
          </View>
        </Animated.View>
      ) : (
        <Animated.View key="item" entering={FadeIn.duration(motion.enter)} exiting={FadeOut.duration(motion.exit)} style={styles.stage}>
          <View style={styles.codyBox}>
            <Cody mood="excited" size={6} color={wearColor} hat={wearHat} shadow={false} />
          </View>
          <Text style={[styles.rarity, { color: rarity.color }]}>{rarity.label.toUpperCase()}</Text>
          <Text style={[type.h2, { textAlign: 'center' }]}>{itemName(reward.kind, reward.id)}</Text>
          <Text style={[type.small, { textAlign: 'center' }]}>a new {reward.kind === 'hat' ? 'hat' : 'color'} for your closet.</Text>
          <View style={styles.buttons}>
            <PixelButton
              title="wear it"
              onPress={() => {
                equip(reward.kind, reward.id);
                onClose();
              }}
            />
            <PixelButton title="keep it" tone="gray" onPress={onClose} />
          </View>
        </Animated.View>
      )}
      {spark ? <Confetti key="spark" burst={spark} count={10} at={CHEST_AT} palette={sparkColors(tier)} /> : null}
      {burst ? <Confetti burst={burst} count={reward && reward.type === 'item' ? 90 : 70} at={CHEST_AT} palette={[...sparkColors(tier), colors.cyan, colors.pink]} /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  spot: { position: 'absolute', alignItems: 'center', width: 96 },
  hit: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, marginTop: 2, textAlign: 'center' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(5,7,11,0.97)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  stage: { alignSelf: 'stretch', alignItems: 'center', gap: 12 },
  big: { alignItems: 'center', justifyContent: 'center', height: 190, width: 190 },
  pips: { flexDirection: 'row', gap: 8, height: 12 },
  pip: { width: 12, height: 12, borderRadius: 3 },
  codyBox: { alignItems: 'center', justifyContent: 'center', height: 190 },
  amount: { fontFamily: fonts.pixel, fontSize: 52, lineHeight: 56 },
  rarity: { fontFamily: fonts.pixel, fontSize: 20, letterSpacing: 2 },
  buttons: { gap: 10, alignSelf: 'stretch', marginTop: 12 },
});
