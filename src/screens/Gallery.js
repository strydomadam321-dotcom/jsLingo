import { ScrollView, View } from 'react-native';
import Text from '../components/Text';
import Cody, { CODY_COLORS, HAT_LIST } from '../pixel/Cody';
import { Icon, iconNames } from '../pixel/icons';
import { colors, fonts } from '../theme';
import { Visual } from '../components/Visuals';
import { allLessons } from '../content';

const MOODS = ['idle', 'happy', 'excited', 'sad', 'think', 'wink', 'sleep', 'wave', 'oops', 'angry'];

const label = { color: colors.muted, fontSize: 12, marginTop: 4 };
const head = { color: colors.text, fontSize: 24, fontFamily: fonts.pixel };

// Dev screen: open the web build at /#gallery to see every sprite.
export default function Gallery() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16, gap: 16 }}>
      <Text style={head}>Cody moods</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
        {MOODS.map((m) => (
          <View key={m} style={{ alignItems: 'center' }}>
            <Cody mood={m} size={4} animated={false} />
            <Text style={label}>{m}</Text>
          </View>
        ))}
      </View>

      <Text style={head}>Hats</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
        {HAT_LIST.map((h) => (
          <View key={h} style={{ alignItems: 'center' }}>
            <Cody mood="happy" hat={h} size={4} animated={false} live />
            <Text style={label}>{h}</Text>
          </View>
        ))}
      </View>

      <Text style={head}>Colors</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
        {Object.keys(CODY_COLORS).map((c) => (
          <View key={c} style={{ alignItems: 'center' }}>
            <Cody mood="idle" color={c} size={4} animated={false} live />
            <Text style={label}>{c}</Text>
          </View>
        ))}
      </View>

      <Text style={head}>Icons</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {iconNames.map((n) => (
          <View key={n} style={{ alignItems: 'center', backgroundColor: colors.panel, padding: 8, borderRadius: 8 }}>
            <Icon name={n} size={4} />
            <Text style={label}>{n}</Text>
          </View>
        ))}
      </View>

      <Text style={head}>Icons, gray</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {iconNames.map((n) => (
          <View key={n} style={{ alignItems: 'center', backgroundColor: colors.panel, padding: 8, borderRadius: 8 }}>
            <Icon name={n} size={2} dull />
          </View>
        ))}
      </View>

      <Text style={head}>Fonts</Text>
      <View style={{ backgroundColor: colors.panel, padding: 14, borderRadius: 12, gap: 8 }}>
        <Text style={{ fontFamily: fonts.pixel, fontSize: 40, color: colors.mint }}>Lesson complete! 1234567890</Text>
        <Text style={{ fontFamily: fonts.pixel, fontSize: 24, color: colors.text }}>+25 XP   7 day streak   120 gems</Text>
        <Text style={{ fontFamily: fonts.bodyBold, fontSize: 16 }}>Nunito bold: Variables hold values, like a labeled box.</Text>
        <Text style={{ fontSize: 15, color: colors.muted }}>Nunito: type the code and press run, nothing breaks.</Text>
        <Text style={{ fontFamily: fonts.mono, fontSize: 15, color: colors.termText }}>{'const age = 12; console.log(age);'}</Text>
      </View>

      <Text style={head}>Lesson visuals</Text>
      {VISUALS.map((v) => (
        <View key={v.id} style={{ gap: 6 }}>
          <Text style={label}>{v.id}</Text>
          <Visual spec={v.spec} />
        </View>
      ))}
    </ScrollView>
  );
}

// every picture that lessons use, in lesson order (an id like u8l1:2 is lesson u8l1, step 2)
const VISUALS = allLessons.flatMap((l) => l.steps.filter((s) => s.visual && typeof s.visual === 'object').map((s) => ({ id: s.id, spec: s.visual })));
