import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts } from '../theme';
import { IconTile, PixelButton, Pop, ProgressBar, Reveal, type } from '../components/ui';
import CodyMe from '../components/CodyMe';
import { Icon } from '../pixel/icons';
import { GOALS, currentStreak, levelFor, useProgress, xpAtLevel } from '../state/progress';
import { BADGES, BADGE_GROUPS } from '../state/badges';

function StatBox({ icon, label, value, delay }) {
  return (
    <Reveal delay={delay} style={styles.statBox}>
      <Icon name={icon} size={2} />
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </Reveal>
  );
}

function Toggle({ label, on, onPress }) {
  return (
    <View style={styles.setting}>
      <Text style={styles.settingLabel}>{label}</Text>
      <PixelButton small title={on ? 'on' : 'off'} tone={on ? 'mint' : 'gray'} onPress={onPress} style={{ minWidth: 80 }} />
    </View>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { p, setProfile, reset } = useProgress();
  const [confirm, setConfirm] = useState(false);

  const level = levelFor(p.xp);
  const from = xpAtLevel(level);
  const to = xpAtLevel(level + 1);
  const gotCount = BADGES.filter((b) => p.badges[b.id]).length;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <CodyMe mood="happy" size={6} tap />
          <Text style={styles.name}>{p.name || 'you'}</Text>
          <View style={styles.levelTag}>
            <Text style={styles.levelText}>LEVEL {level}</Text>
          </View>
          <ProgressBar value={(p.xp - from) / (to - from)} color={colors.yellow} height={18} style={{ alignSelf: 'stretch' }} />
          <Text style={type.small}>
            {p.xp - from} / {to - from} XP to level {level + 1}
          </Text>
        </View>

        <View style={styles.stats}>
          <StatBox icon="flame" label="day streak" value={currentStreak(p)} delay={80} />
          <StatBox icon="trophy" label="best streak" value={p.best} delay={140} />
          <StatBox icon="bolt" label="total XP" value={p.xp} delay={200} />
          <StatBox icon="book" label="lessons done" value={p.stats.lessons} delay={260} />
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.section}>badges</Text>
          <Text style={styles.sectionCount}>
            {gotCount} / {BADGES.length}
          </Text>
        </View>
        {BADGE_GROUPS.map((g) => {
          const list = BADGES.filter((b) => b.group === g.id);
          return (
            <View key={g.id} style={{ gap: 10 }}>
              <View style={styles.groupRow}>
                <Text style={styles.groupTitle}>{g.title}</Text>
                <Text style={styles.groupCount}>
                  {list.filter((b) => p.badges[b.id]).length} / {list.length}
                </Text>
              </View>
              <View style={styles.badges}>
                {list.map((b, i) => {
                  const got = !!p.badges[b.id];
                  return (
                    <Pop key={b.id} delay={Math.min(i, 5) * 40} style={[styles.badge, got && { borderColor: b.color }]}>
                      <IconTile name={got ? b.icon : 'lock'} color={b.color} size={68} iconSize={3} round dull={!got} />
                      <Text style={[styles.badgeTitle, !got && { color: colors.muted }]}>{b.title}</Text>
                      <Text style={styles.badgeDesc}>{b.desc}</Text>
                    </Pop>
                  );
                })}
              </View>
            </View>
          );
        })}

        <Text style={styles.section}>settings</Text>
        <View style={styles.settings}>
          <Toggle label="sound" on={p.sound} onPress={() => setProfile({ sound: !p.sound })} />
          <Toggle label="vibration" on={p.haptics} onPress={() => setProfile({ haptics: !p.haptics })} />
          <View style={{ gap: 8 }}>
            <Text style={styles.settingLabel}>daily goal</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {GOALS.map((g) => (
                <PixelButton key={g.min} title={`${g.min} min`} tone={p.goalMin === g.min ? 'mint' : 'gray'} small onPress={() => setProfile({ goalMin: g.min })} style={{ flex: 1 }} />
              ))}
            </View>
          </View>
        </View>

        {confirm ? (
          <View style={styles.confirm}>
            <Text style={[type.body, { textAlign: 'center' }]}>this wipes all your progress, gems and hats. sure?</Text>
            <PixelButton
              title="yes, wipe it"
              tone="red"
              small
              onPress={() => {
                setConfirm(false);
                reset();
              }}
            />
            <PixelButton title="no, keep it" tone="gray" small onPress={() => setConfirm(false)} />
          </View>
        ) : (
          <PixelButton title="reset progress" tone="gray" small onPress={() => setConfirm(true)} />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  hero: { alignItems: 'center', gap: 8, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 5, borderColor: colors.line, borderRadius: 24, padding: 18 },
  name: { fontFamily: fonts.pixel, fontSize: 40, lineHeight: 42, color: colors.text },
  levelTag: { backgroundColor: colors.purple, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 2 },
  levelText: { fontFamily: fonts.pixel, fontSize: 20, color: '#1a0d33', letterSpacing: 1.5 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statBox: { width: '48%', flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 16, padding: 12 },
  statValue: { fontFamily: fonts.pixel, fontSize: 30, lineHeight: 30, color: colors.text },
  statLabel: { color: colors.muted, fontSize: 12 },
  section: { fontFamily: fonts.pixel, fontSize: 24, color: colors.muted, letterSpacing: 1.5, textTransform: 'uppercase' },
  sectionRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionCount: { fontFamily: fonts.pixel, fontSize: 24, color: colors.yellow },
  groupRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  groupTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
  groupCount: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.muted },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: { width: '48%', alignItems: 'center', gap: 6, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 16, padding: 12 },
  badgeTitle: { fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, color: colors.text, textAlign: 'center' },
  badgeDesc: { color: colors.muted, fontSize: 12, textAlign: 'center' },
  settings: { gap: 12, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 16, padding: 14 },
  setting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  settingLabel: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
  confirm: { gap: 10, backgroundColor: colors.redBg, borderWidth: 2, borderColor: colors.redDark, borderRadius: 16, padding: 12 },
});
