import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Text from '../components/Text';
import { colors, fonts } from '../theme';
import { Bubble, Reveal } from '../components/ui';
import RichText from '../components/RichText';
import CodyMe from '../components/CodyMe';
import { CodeEditor, OutputView, SymbolBar, TermWindow } from '../components/Terminal';
import { gradeTerminal, gradeTerminalAsync, usesAsync } from '../runner';
import { styles as common } from './common';

// The core exercise: type real code into the fake terminal and run it.
const TerminalStep = forwardRef(function TerminalStep({ step, locked, onReady, onEdit, onRan }, ref) {
  const [code, setCode] = useState(step.starter || '');
  const [run, setRun] = useState(null);
  const attempts = useRef(0);
  const editor = useRef(null);

  useEffect(() => onReady(code.trim().length > 0), [code, onReady]);

  useImperativeHandle(
    ref,
    () => ({
      // code that waits (timers, promises, fetch) is graded after it finishes, so check can give back a promise
      check: () => {
        const finish = (res) => {
          setRun(res.run);
          if (res.ok) {
            onRan && onRan();
            return { correct: true };
          }
          attempts.current += 1;
          const hint = step.hints && step.hints.length ? step.hints[Math.min(attempts.current - 1, step.hints.length - 1)] : null;
          return { correct: false, retry: true, message: res.message, hint, attempts: attempts.current, kind: res.kind };
        };
        if (step.async || usesAsync(code)) return gradeTerminalAsync(step, code).then(finish);
        return finish(gradeTerminal(step, code));
      },
      showSolution: () => {
        setCode(step.solution || '');
        setRun(null);
      },
    }),
    [code, step, onRan]
  );

  const change = (t) => {
    setCode(t);
    onEdit && onEdit();
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={common.pad} keyboardShouldPersistTaps="always" showsVerticalScrollIndicator={false}>
        <View style={styles.row}>
          <CodyMe mood={locked ? 'happy' : 'think'} size={2} shadow={false} />
          <Reveal delay={60} style={{ flex: 1 }}>
            <Bubble>
              <RichText style={styles.task}>{step.task}</RichText>
            </Bubble>
          </Reveal>
        </View>

        <CodeEditor ref={editor} value={code} onChangeText={change} editable={!locked} autoFocus minLines={step.lines || 3} />

        {run ? (
          <Reveal>
            <TermWindow title="output">
              <OutputView run={run} bare />
            </TermWindow>
          </Reveal>
        ) : (
          <Text style={styles.tip}>press RUN when you are ready</Text>
        )}
      </ScrollView>
      {!locked ? <SymbolBar onInsert={(s) => editor.current && editor.current.insert(s)} /> : null}
    </View>
  );
});

export default TerminalStep;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  task: { fontSize: 16, lineHeight: 23, color: colors.text },
  tip: { color: colors.dim, fontSize: 13, textAlign: 'center', fontFamily: fonts.mono },
});
