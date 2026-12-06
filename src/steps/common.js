import { StyleSheet, View, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import Text from '../components/Text';
import { colors, fonts, springs } from '../theme';
import RichText from '../components/RichText';
import { Icon } from '../pixel/icons';

const LOOK = {
  idle: { bg: colors.panel, border: colors.line, edge: '#0c1226', text: colors.text },
  selected: { bg: colors.cyanBg, border: colors.cyan, edge: colors.cyanDark, text: colors.cyanLight },
  correct: { bg: colors.mintBg, border: colors.mint, edge: colors.mintDark, text: colors.mintLight },
  wrong: { bg: colors.redBg, border: colors.red, edge: colors.redDark, text: '#ffb0b0' },
  dim: { bg: colors.panel, border: colors.line, edge: '#0c1226', text: colors.dim },
};

// An answer you can tap. state: 'idle' | 'selected' | 'correct' | 'wrong' | 'dim'
export function OptionButton({ label, state = 'idle', onPress, mono = false, disabled = false }) {
  const look = LOOK[state];
  const down = useSharedValue(0);
  const face = useAnimatedStyle(() => ({ transform: [{ translateY: down.value * 3 }] }), [down]);
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        down.value = withTiming(1, { duration: 60 });
      }}
      onPressOut={() => {
        down.value = withSpring(0, springs.snappy);
      }}
    >
      <View style={{ backgroundColor: look.edge, borderRadius: 16, paddingBottom: 4 }}>
        <Animated.View style={[styles.option, { backgroundColor: look.bg, borderColor: look.border }, face]}>
          {mono ? (
            <Text style={[styles.optionText, { color: look.text, fontFamily: fonts.monoBold, fontSize: 16 }]}>{label}</Text>
          ) : (
            <RichText style={[styles.optionText, { color: look.text }]}>{label}</RichText>
          )}
          {state === 'correct' ? <Icon name="check" size={2} /> : null}
          {state === 'wrong' ? <Icon name="cross" size={2} /> : null}
        </Animated.View>
      </View>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  option: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 2, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  optionText: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 17, lineHeight: 23 },
  pad: { padding: 18, paddingBottom: 28, gap: 16 },
});
