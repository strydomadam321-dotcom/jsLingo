import { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts } from '../theme';
import RichText from '../components/RichText';
import { Reveal } from '../components/ui';
import { Visual } from '../components/Visuals';
import { CodeText, TermWindow } from '../components/Terminal';
import { shuffle } from '../util';
import { OptionButton, styles as common } from './common';

const norm = (s) =>
  String(s)
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .trim();

// Multiple choice. Also used for "predict the output" when options are provided.
export const ChoiceStep = forwardRef(function ChoiceStep({ step, locked, onReady }, ref) {
  const [sel, setSel] = useState(null);
  const options = useMemo(() => shuffle(step.options), [step]);

  useEffect(() => onReady(sel !== null), [sel, onReady]);
  useImperativeHandle(ref, () => ({ check: () => ({ correct: sel === step.answer, answer: step.answer }) }), [sel, step]);

  const mono = step.mono || !!step.code || step.type === 'predict';

  return (
    <ScrollView contentContainerStyle={common.pad} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <RichText style={styles.prompt}>{step.prompt}</RichText>
      {step.visual ? <Visual spec={step.visual} /> : null}
      {step.code ? (
        <TermWindow title={step.title}>
          <CodeText code={step.code} prompt />
        </TermWindow>
      ) : null}
      <View style={{ gap: 12 }}>
        {options.map((opt, i) => {
          let state = 'idle';
          if (locked) {
            if (opt === step.answer) state = 'correct';
            else if (opt === sel) state = 'wrong';
            else state = 'dim';
          } else if (opt === sel) state = 'selected';
          return (
            <Reveal key={opt} delay={60 + i * 55}>
              <OptionButton label={opt} mono={mono} state={state} disabled={locked} onPress={() => setSel(opt)} />
            </Reveal>
          );
        })}
      </View>
    </ScrollView>
  );
});

// Predict the output: choice if options are given, otherwise the learner types it.
export const PredictStep = forwardRef(function PredictStep(props, ref) {
  return props.step.options ? <ChoiceStep ref={ref} {...props} /> : <PredictTyped ref={ref} {...props} />;
});

const PredictTyped = forwardRef(function PredictTyped({ step, locked, onReady, onEdit }, ref) {
  const [text, setText] = useState('');
  const expected = Array.isArray(step.answer) ? step.answer.join('\n') : step.answer;
  const multi = expected.includes('\n');

  useEffect(() => onReady(text.trim().length > 0), [text, onReady]);
  useImperativeHandle(ref, () => ({ check: () => ({ correct: norm(text) === norm(expected), answer: expected }) }), [text, expected]);

  return (
    <ScrollView contentContainerStyle={common.pad} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <RichText style={styles.prompt}>{step.prompt}</RichText>
      {step.visual ? <Visual spec={step.visual} /> : null}
      <TermWindow title={step.title}>
        <CodeText code={step.code} prompt />
      </TermWindow>
      <Text style={styles.label}>type what shows up on the screen:</Text>
      <TermWindow title="output">
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.arrow}>{'< '}</Text>
          <TextInput
            style={[styles.input, multi && { minHeight: 70 }]}
            value={text}
            onChangeText={(t) => {
              setText(t);
              onEdit && onEdit();
            }}
            editable={!locked}
            multiline={multi}
            autoCapitalize="none"
            autoCorrect={false}
            spellCheck={false}
            autoComplete="off"
            keyboardType={Platform.OS === 'android' ? 'visible-password' : 'default'} // no word suggestions or autocorrect
            textAlignVertical="top"
            underlineColorAndroid="transparent"
            selectionColor={colors.mint}
            cursorColor={colors.mint}
            placeholder="type it here"
            placeholderTextColor={colors.dim}
          />
        </View>
      </TermWindow>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  prompt: { fontFamily: fonts.bodyBold, fontSize: 20, lineHeight: 28, color: colors.text },
  label: { fontFamily: fonts.body, color: colors.muted, fontSize: 14 },
  arrow: { fontFamily: fonts.mono, fontSize: 16, lineHeight: 22, color: colors.cyan },
  input: { flex: 1, padding: 0, margin: 0, fontFamily: fonts.mono, fontSize: 16, lineHeight: 22, color: '#ffffff' },
});
