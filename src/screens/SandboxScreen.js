import { useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Text from '../components/Text';
import { colors, fonts, keyboardBehavior } from '../theme';
import { PixelButton, Reveal, type } from '../components/ui';
import { CodeEditor, OutputView, SymbolBar, TermWindow } from '../components/Terminal';
import { Icon } from '../pixel/icons';
import { runCode, runCodeAsync, usesAsync } from '../runner';
import { useProgress } from '../state/progress';
import { playSound, buzz } from '../feedback';

const KEY = 'jslingo:sandbox';

// A free terminal: type any JavaScript and run it.
export default function SandboxScreen({ onExit }) {
  const insets = useSafeAreaInsets();
  const { recordRun } = useProgress();
  const [code, setCode] = useState('console.log("hello from the free terminal")');
  const [run, setRun] = useState(null);
  const editor = useRef(null);
  const scroller = useRef(null);
  const follow = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((v) => v && setCode(v)).catch(() => {});
  }, []);

  const change = (t) => {
    follow.current = false;
    setCode(t);
    AsyncStorage.setItem(KEY, t).catch(() => {});
  };

  const go = async () => {
    // code that waits (timers, promises, fetch) runs on a fake clock, so it finishes at once
    const r = usesAsync(code) ? await runCodeAsync(code) : runCode(code);
    setRun(r);
    Keyboard.dismiss(); // free up the screen so the whole result is visible
    follow.current = true; // and scroll to the fresh output
    playSound('run');
    buzz('light');
    if (!r.error) recordRun();
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={keyboardBehavior}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Pressable onPress={onExit} hitSlop={14} style={styles.close}>
          <Icon name="cross" size={2} />
        </Pressable>
        <Text style={styles.title}>free terminal</Text>
      </View>
      <ScrollView
        ref={scroller}
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        keyboardShouldPersistTaps="always"
        onContentSizeChange={() => follow.current && scroller.current && scroller.current.scrollToEnd({ animated: true })}
      >
        <Text style={type.small}>{"write anything. try console.log with text, numbers, math. break it on purpose, it's fine."}</Text>
        <CodeEditor ref={editor} value={code} onChangeText={change} minLines={6} title="playground.js" />
        {run ? (
          <Reveal key={run.out.join('|') + (run.error ? run.error.title : '')}>
            <TermWindow title="output">
              <OutputView run={run} file="playground.js" bare />
              {run.error ? <Text style={styles.hint}>{run.error.hint}</Text> : null}
            </TermWindow>
          </Reveal>
        ) : null}
      </ScrollView>
      <SymbolBar onInsert={(s) => editor.current && editor.current.insert(s)} />
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <PixelButton title="run" onPress={go} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 2, borderBottomColor: colors.line },
  close: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.panel2, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.pixel, fontSize: 32, lineHeight: 34, color: colors.text },
  footer: { paddingHorizontal: 16, paddingTop: 10, backgroundColor: colors.bg },
  hint: { color: colors.yellow, fontSize: 14, marginTop: 6 },
});
