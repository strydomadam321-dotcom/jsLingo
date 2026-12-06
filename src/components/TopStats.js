import { View } from 'react-native';
import { PressableScale, Stat } from './ui';
import { colors } from '../theme';
import { currentStreak, useProgress } from '../state/progress';
import { useStreakSheet } from '../state/streakSheet';

// Streak, XP and gems along the top of a screen. Tapping the streak opens the streak popup.
export default function TopStats({ style }) {
  const { p } = useProgress();
  const openStreak = useStreakSheet();
  const streak = currentStreak(p);
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 18 }, style]}>
      <PressableScale onPress={openStreak} to={0.92} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Stat icon="flame" value={streak} color={colors.orange} dull={!streak} />
      </PressableScale>
      <Stat icon="bolt" value={p.xp} color={colors.yellow} />
      <Stat icon="gem" value={p.gems} color={colors.cyan} />
    </View>
  );
}
