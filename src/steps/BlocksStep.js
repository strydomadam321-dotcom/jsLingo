import { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { colors, fonts, springs } from '../theme';
import RichText from '../components/RichText';
import { TermWindow } from '../components/Terminal';
import { shuffle } from '../util';
import { buzz } from '../feedback';
import { styles as common } from './common';

function Chip({ label, onPress, tone = 'bank', disabled }) {
  const placed = tone === 'placed';
  const down = useSharedValue(0);
  const face = useAnimatedStyle(() => ({ transform: [{ translateY: down.value * 3 }] }), [down]);
  return (
    <Animated.View entering={FadeIn.duration(140)}>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => {
          down.value = withTiming(1, { duration: 50 });
        }}
        onPressOut={() => {
          down.value = withSpring(0, springs.snappy);
        }}
      >
        <View style={{ backgroundColor: placed ? colors.mintDark : '#0c1226', borderRadius: 12, paddingBottom: 4 }}>
          <Animated.View style={[styles.chip, placed && { backgroundColor: colors.mintBg, borderColor: colors.mint }, face]}>
            <Text style={[styles.chipText, placed && { color: colors.mintLight }]}>{label}</Text>
          </Animated.View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

// Tap pieces to build the line in the right order. Tap a placed piece to take it back.
const BlocksStep = forwardRef(function BlocksStep({ step, locked, onReady }, ref) {
  const items = useMemo(() => shuffle([...step.pieces, ...(step.decoys || [])].map((text, i) => ({ id: i, text }))), [step]);
  const [placed, setPlaced] = useState([]); // array of ids

  useEffect(() => onReady(placed.length > 0), [placed, onReady]);

  const answer = step.pieces.join(step.join);
  useImperativeHandle(
    ref,
    () => ({
      check: () => {
        const built = placed.map((id) => items.find((it) => it.id === id).text).join(step.join);
        return { correct: built === answer, answer };
      },
    }),
    [placed, items, step, answer]
  );

  const bank = items.filter((it) => !placed.includes(it.id));

  return (
    <ScrollView contentContainerStyle={common.pad} showsVerticalScrollIndicator={false}>
      <RichText style={styles.prompt}>{step.prompt}</RichText>

      <TermWindow title="build it">
        <View style={styles.lineRow}>
          <Text style={styles.promptChar}>{'> '}</Text>
          <View style={styles.placedWrap}>
            {placed.length === 0 ? <Text style={styles.hintText}>tap the pieces below</Text> : null}
            {placed.map((id) => (
              <Chip
                key={id}
                tone="placed"
                disabled={locked}
                label={items.find((it) => it.id === id).text}
                onPress={() => {
                  buzz('light');
                  setPlaced((p) => p.filter((x) => x !== id));
                }}
              />
            ))}
          </View>
        </View>
      </TermWindow>

      <View style={styles.bank}>
        {bank.map((it) => (
          <Chip
            key={it.id}
            label={it.text}
            disabled={locked}
            onPress={() => {
              buzz('light');
              setPlaced((p) => [...p, it.id]);
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
});

export default BlocksStep;

const styles = StyleSheet.create({
  prompt: { fontFamily: fonts.bodyBold, fontSize: 20, lineHeight: 28, color: colors.text },
  lineRow: { flexDirection: 'row', minHeight: 56 },
  promptChar: { fontFamily: fonts.mono, fontSize: 15, lineHeight: 40, color: colors.prompt },
  placedWrap: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' },
  hintText: { color: colors.dim, fontFamily: fonts.mono, fontSize: 13 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  chip: {
    backgroundColor: colors.panel2,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  chipText: { fontFamily: fonts.monoBold, fontSize: 16, color: colors.text },
});
