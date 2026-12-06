import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts } from '../theme';
import { IconTile, PressableScale, Reveal, type } from '../components/ui';
import CodyMe from '../components/CodyMe';
import { useProgress } from '../state/progress';
import { weakTopics } from '../content';
import { buzz } from '../feedback';

function Card({ icon, title, sub, onPress, disabled, tint, delay }) {
  return (
    <Reveal delay={delay}>
      <PressableScale
        disabled={disabled}
        onPress={() => {
          buzz('light');
          onPress();
        }}
        style={[styles.card, { borderColor: disabled ? colors.line : tint, opacity: disabled ? 0.6 : 1 }]}
      >
        <IconTile name={icon} color={tint} size={64} iconSize={3} dull={disabled} />
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={type.small}>{sub}</Text>
        </View>
        <Text style={[styles.go, { color: disabled ? colors.dim : tint }]}>{'>'}</Text>
      </PressableScale>
    </Reveal>
  );
}

export default function PracticeScreen({ onSandbox, onReview, onWeak }) {
  const insets = useSafeAreaInsets();
  const { p } = useProgress();
  const n = p.mistakes.length;
  const weak = weakTopics(p.topics);
  const weakSub = weak.length
    ? `trickiest: ${weak.map((w) => w.lesson.title.toLowerCase()).slice(0, 2).join(', ')}`
    : Object.keys(p.topics).length
      ? 'no weak spots right now'
      : 'finish a few lessons first';

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <CodyMe mood="think" size={5} tap />
          <Text style={styles.title}>practice</Text>
          <Text style={[type.small, { textAlign: 'center' }]}>the best way to get good is to write code yourself. no pressure here.</Text>
        </View>
        <Card icon="terminal" tint={colors.mint} title="free terminal" sub="type any JavaScript and run it" onPress={onSandbox} delay={100} />
        <Card icon="bolt" tint={colors.cyan} title="weak spots" sub={weakSub} disabled={weak.length === 0} onPress={onWeak} delay={200} />
        <Card
          icon="bulb"
          tint={colors.yellow}
          title="review mistakes"
          sub={n ? `${n} question${n === 1 ? '' : 's'} to practice again` : 'nothing to review yet'}
          disabled={n === 0}
          onPress={onReview}
          delay={300}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14, paddingBottom: 40 },
  hero: { alignItems: 'center', gap: 8, paddingVertical: 10 },
  title: { fontFamily: fonts.pixel, fontSize: 44, lineHeight: 46, color: colors.text },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 5, borderRadius: 20, padding: 12 },
  cardTitle: { fontFamily: fonts.pixel, fontSize: 28, lineHeight: 30, color: colors.text },
  go: { fontFamily: fonts.pixel, fontSize: 32, paddingRight: 6 },
});
