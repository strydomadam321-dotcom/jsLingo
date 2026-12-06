import { forwardRef, useImperativeHandle } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Text from '../components/Text';
import { colors, fonts } from '../theme';
import { Bubble, Pop, Reveal } from '../components/ui';
import RichText from '../components/RichText';
import { Visual } from '../components/Visuals';
import CodyMe from '../components/CodyMe';
import { CodeText, DemoTerminal, TermWindow } from '../components/Terminal';
import { Icon } from '../pixel/icons';
import { styles as common } from './common';

function Box({ icon, title, sub }) {
  return (
    <View style={styles.ipoBox}>
      <Icon name={icon} size={3} />
      <Text style={styles.ipoTitle}>{title}</Text>
      <Text style={styles.ipoSub}>{sub}</Text>
    </View>
  );
}

function IpoDiagram() {
  return (
    <View style={styles.ipo}>
      <Box icon="terminal" title="INPUT" sub="you type" />
      <Text style={styles.ipoArrow}>{'>'}</Text>
      <Box icon="computer" title="THINK" sub="computer works" />
      <Text style={styles.ipoArrow}>{'>'}</Text>
      <Box icon="star" title="OUTPUT" sub="screen shows" />
    </View>
  );
}

// Labeled boxes that show what a variable holds: boxes = [{ name: 'age', value: '12' }]
function VarBoxes({ boxes }) {
  return (
    <View style={styles.vars}>
      {boxes.map((b, i) => (
        <Pop key={i} delay={i * 90}>
          <View style={styles.varCard}>
            <View style={styles.varTag}>
              <Text style={styles.varName}>{b.name}</Text>
            </View>
            <Icon name="box" size={4} />
            <Text style={styles.varValue}>{b.value}</Text>
          </View>
        </Pop>
      ))}
    </View>
  );
}

const TalkStep = forwardRef(function TalkStep({ step }, ref) {
  useImperativeHandle(ref, () => ({ check: () => ({ correct: true }) }));

  const [first, ...rest] = step.say;
  return (
    <ScrollView contentContainerStyle={common.pad} showsVerticalScrollIndicator={false}>
      <View style={styles.row}>
        <CodyMe mood={step.mood || 'idle'} size={3} />
        <Reveal delay={80} style={{ flex: 1 }}>
          <Bubble>
            <RichText style={styles.text}>{first}</RichText>
          </Bubble>
        </Reveal>
      </View>

      {rest.map((t, i) => (
        <Reveal key={i} delay={220 + i * 160} style={styles.bubbleRow}>
          <Bubble tail={false}>
            <RichText style={styles.text}>{t}</RichText>
          </Bubble>
        </Reveal>
      ))}

      {step.visual === 'ipo' ? (
        <Reveal delay={300}>
          <IpoDiagram />
        </Reveal>
      ) : null}
      {step.visual && typeof step.visual === 'object' ? (
        <Reveal delay={300}>
          <Visual spec={step.visual} />
        </Reveal>
      ) : null}
      {step.boxes ? <VarBoxes boxes={step.boxes} /> : null}

      {step.code ? (
        <Reveal delay={300}>
          <TermWindow title={step.title || 'cody.js'}>
            <CodeText code={step.code} prompt />
          </TermWindow>
        </Reveal>
      ) : null}

      {step.demo ? (
        <Reveal delay={300}>
          <DemoTerminal code={step.demo.code} out={step.demo.out || []} error={step.demo.error || null} />
        </Reveal>
      ) : null}

      {step.after ? (
        <Reveal delay={500} style={styles.bubbleRow}>
          <Bubble tail={false}>
            <RichText style={styles.text}>{step.after}</RichText>
          </Bubble>
        </Reveal>
      ) : null}
    </ScrollView>
  );
});

export default TalkStep;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  bubbleRow: { flexDirection: 'row', paddingLeft: 98 },
  text: { fontSize: 17, lineHeight: 25, color: colors.text },
  ipo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4 },
  ipoBox: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.panel,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.line,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  ipoTitle: { fontFamily: fonts.pixel, color: colors.text, fontSize: 20, letterSpacing: 1 },
  ipoSub: { color: colors.muted, fontSize: 12, textAlign: 'center' },
  ipoArrow: { fontFamily: fonts.pixel, color: colors.mint, fontSize: 28 },
  vars: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  varCard: {
    minWidth: 110,
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.panel,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.line,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  varTag: { backgroundColor: colors.term, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3 },
  varName: { fontFamily: fonts.monoBold, color: colors.cyan, fontSize: 15 },
  varValue: { fontFamily: fonts.monoBold, color: colors.yellow, fontSize: 18 },
});
