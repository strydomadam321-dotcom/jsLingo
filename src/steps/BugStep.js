import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, fonts, syntax } from '../theme';
import RichText from '../components/RichText';
import { TermWindow } from '../components/Terminal';
import { tokenize } from '../runner';
import { buzz } from '../feedback';
import { styles as common } from './common';

// Word colors would give the answer away (a misspelled `consol` is not colored like `console`),
// so keywords and method names stay plain here.
const BLIND = new Set(['keyword', 'method']);

// Tap the line of code that has the bug.
const BugStep = forwardRef(function BugStep({ step, locked, onReady }, ref) {
  const [sel, setSel] = useState(null);

  useEffect(() => onReady(sel !== null), [sel, onReady]);
  useImperativeHandle(ref, () => ({ check: () => ({ correct: sel === step.bugIndex, answer: `line ${step.bugIndex + 1}: ${step.lines[step.bugIndex]}` }) }), [sel, step]);

  return (
    <ScrollView contentContainerStyle={common.pad} showsVerticalScrollIndicator={false}>
      <RichText style={styles.prompt}>{step.prompt}</RichText>
      <TermWindow title="buggy.js">
        {step.lines.map((line, i) => {
          let bg = 'transparent';
          let border = 'transparent';
          if (locked) {
            if (i === step.bugIndex) {
              bg = colors.mintBg;
              border = colors.mintDark;
            } else if (i === sel) {
              bg = colors.redBg;
              border = colors.redDark;
            }
          } else if (i === sel) {
            bg = colors.cyanBg;
            border = colors.cyan;
          }
          return (
            <Pressable
              key={i}
              disabled={locked}
              onPress={() => {
                buzz('light');
                setSel(i);
              }}
              style={[styles.line, { backgroundColor: bg, borderColor: border }]}
            >
              <Text style={styles.num}>{i + 1}</Text>
              <Text style={styles.code}>
                {tokenize(line).map((tk, j) => (
                  <Text key={j} style={{ color: syntax[BLIND.has(tk.k) ? 'plain' : tk.k] }}>
                    {tk.t}
                  </Text>
                ))}
              </Text>
            </Pressable>
          );
        })}
      </TermWindow>
      <Text style={styles.tip}>tap the line you think is wrong</Text>
    </ScrollView>
  );
});

export default BugStep;

const styles = StyleSheet.create({
  prompt: { fontFamily: fonts.bodyBold, fontSize: 20, lineHeight: 28, color: colors.text },
  line: { flexDirection: 'row', gap: 12, borderWidth: 2, borderRadius: 10, paddingVertical: 5, paddingHorizontal: 6, marginVertical: 1 },
  num: { width: 18, color: colors.dim, fontFamily: fonts.mono, fontSize: 14, lineHeight: 22, textAlign: 'right' },
  code: { flex: 1, fontFamily: fonts.mono, fontSize: 15, lineHeight: 22, color: syntax.plain },
  tip: { fontFamily: fonts.body, color: colors.dim, fontSize: 13, textAlign: 'center' },
});
