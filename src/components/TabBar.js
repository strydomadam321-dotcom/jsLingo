import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from './Text';
import { colors, fonts } from '../theme';
import { Icon } from '../pixel/icons';
import { buzz } from '../feedback';

const TABS = [
  { id: 'learn', label: 'learn', icon: 'house' },
  { id: 'practice', label: 'practice', icon: 'terminal' },
  { id: 'shop', label: 'shop', icon: 'bag' },
  { id: 'profile', label: 'me', icon: 'user' },
];

function TabItem({ tab, on, onPress }) {
  const s = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    s.value = withTiming(on ? 1 : 0, { duration: 180 });
  }, [on, s]);
  // the highlight just fades in and out behind the icon, nothing moves
  const pill = useAnimatedStyle(() => ({ opacity: s.value }), [s]);
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <View style={styles.iconBox}>
        <Animated.View style={[styles.pill, pill]} />
        <View>
          <Icon name={tab.icon} size={2} dull={!on} />
        </View>
      </View>
      <Text style={[styles.label, { color: on ? colors.mint : colors.dim }]}>{tab.label}</Text>
    </Pressable>
  );
}

export default function TabBar({ tab, onChange }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + 6 }]}>
      {TABS.map((t) => (
        <TabItem
          key={t.id}
          tab={t}
          on={tab === t.id}
          onPress={() => {
            if (tab !== t.id) buzz('light');
            onChange(t.id);
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: colors.panel, borderTopWidth: 2, borderTopColor: colors.line, paddingTop: 8 },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  iconBox: { width: 64, height: 44, alignItems: 'center', justifyContent: 'center' },
  pill: {
    position: 'absolute',
    width: 64,
    height: 44,
    borderRadius: 16,
    backgroundColor: colors.mintBg,
    borderWidth: 2,
    borderColor: colors.mintDark,
  },
  label: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, letterSpacing: 0.5 },
});
