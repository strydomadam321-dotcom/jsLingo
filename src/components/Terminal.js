import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, syntax } from '../theme';
import { tokenize } from '../runner';

const FONT_SIZE = 15;
const LINE_HEIGHT = 23;

// The black window with the three title bar squares.
export function TermWindow({ title = 'cody.js', children, style }) {
  return (
    <View style={[styles.window, style]}>
      <View style={styles.titleBar}>
        <View style={[styles.dot, { backgroundColor: '#ff5f57' }]} />
        <View style={[styles.dot, { backgroundColor: '#febc2e' }]} />
        <View style={[styles.dot, { backgroundColor: '#28c840' }]} />
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

// Colored, read only code. `prompt` shows a > at the start of every line.
export function CodeText({ code, prompt = false, cursor = false }) {
  const lines = code.split('\n');
  return (
    <View>
      {lines.map((line, i) => (
        <View key={i} style={{ flexDirection: 'row' }}>
          {prompt ? <Text style={styles.promptChar}>{'> '}</Text> : null}
          <Text style={styles.code}>
            {tokenize(line).map((tk, j) => (
              <Text key={j} style={{ color: syntax[tk.k] }}>
                {tk.t}
              </Text>
            ))}
            {cursor && i === lines.length - 1 ? <Text style={{ color: colors.mint }}>{'█'}</Text> : null}
          </Text>
        </View>
      ))}
    </View>
  );
}

// What the program printed (or the error it hit).
export function OutputView({ run, emptyText = '(nothing printed)', bare = false, file = 'cody.js' }) {
  if (!run) return null;
  return (
    <View style={bare ? null : styles.output}>
      <Text style={styles.runLine}>{`$ node ${file}`}</Text>
      {run.out.map((line, i) => (
        <Text key={i} style={styles.outLine}>
          {line === '' ? ' ' : line}
        </Text>
      ))}
      {run.error ? <Text style={styles.errLine}>{run.error.title}</Text> : null}
      {!run.error && run.out.length === 0 ? <Text style={styles.emptyLine}>{emptyText}</Text> : null}
    </View>
  );
}

// A terminal that types code by itself, then "runs" it and shows the output.
export function DemoTerminal({ code, out = [], error = null, title }) {
  const [t, setT] = useState(0);
  const total = code.length + 10 + out.length * 6 + 6;

  useEffect(() => {
    if (t >= total) return undefined;
    const id = setTimeout(() => setT((x) => x + 1), 32);
    return () => clearTimeout(id);
  }, [t, total]);

  const typed = Math.min(code.length, t);
  const typing = typed < code.length;
  const showRun = t >= code.length + 6;
  const shownOut = Math.max(0, Math.min(out.length, Math.floor((t - code.length - 10) / 6) + 1));
  const run = showRun ? { out: out.slice(0, shownOut), error: shownOut >= out.length ? error : null } : null;

  return (
    <Pressable onPress={() => setT(total)}>
      <TermWindow title={title}>
        <CodeText code={code.slice(0, typed)} prompt cursor={typing} />
        {showRun ? <OutputView run={run} /> : null}
      </TermWindow>
    </Pressable>
  );
}

const SYMBOLS = ['(', ')', '{', '}', '[', ']', '"', "'", '`', ';', ':', ',', '.', '=', '+', '-', '*', '/', '%', '<', '>', '!', '&', '|', '_', '$', '?', '\\'];

// Row of keys the phone keyboard makes hard to reach.
export function SymbolBar({ onInsert }) {
  return (
    <View style={styles.symbolBar}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="always" contentContainerStyle={{ paddingHorizontal: 6, gap: 6, alignItems: 'center' }}>
        {SYMBOLS.map((s) => (
          <Pressable key={s} onPress={() => onInsert(s)} style={({ pressed }) => [styles.symKey, pressed && { backgroundColor: colors.mintDark }]}>
            <Text style={styles.symText}>{s}</Text>
          </Pressable>
        ))}
        <Pressable onPress={() => onInsert('  ')} style={({ pressed }) => [styles.symKey, { width: 54 }, pressed && { backgroundColor: colors.mintDark }]}>
          <Text style={styles.symText}>tab</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

// The editable code area. Call ref.insert('text') to type at the cursor.
export const CodeEditor = forwardRef(function CodeEditor(
  { value, onChangeText, editable = true, autoFocus = false, placeholder = 'type your code here', minLines = 3, title },
  ref
) {
  const sel = useRef({ start: 0, end: 0 });
  const [forced, setForced] = useState(undefined);
  const input = useRef(null);

  useImperativeHandle(ref, () => ({
    insert: (text) => {
      const { start, end } = sel.current;
      const s = Math.min(start, value.length);
      const e = Math.min(end, value.length);
      const next = value.slice(0, s) + text + value.slice(e);
      const pos = s + text.length;
      sel.current = { start: pos, end: pos };
      onChangeText(next);
      setForced({ start: pos, end: pos });
      setTimeout(() => setForced(undefined), 60);
    },
    focus: () => input.current && input.current.focus(),
  }));

  const lineCount = Math.max(minLines, value.split('\n').length);

  return (
    <TermWindow title={title}>
      <View style={{ flexDirection: 'row' }}>
        <View>
          {Array.from({ length: lineCount }, (_, i) => (
            <Text key={i} style={[styles.promptChar, { height: LINE_HEIGHT }]}>
              {'> '}
            </Text>
          ))}
        </View>
        <TextInput
          ref={input}
          style={[styles.input, { minHeight: LINE_HEIGHT * minLines }]}
          value={value}
          onChangeText={onChangeText}
          onSelectionChange={(e) => {
            sel.current = e.nativeEvent.selection;
          }}
          selection={forced}
          multiline
          scrollEnabled={false}
          editable={editable}
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          autoComplete="off"
          keyboardType={Platform.OS === 'android' ? 'visible-password' : 'default'}
          textAlignVertical="top"
          underlineColorAndroid="transparent"
          selectionColor={colors.mint}
          cursorColor={colors.mint}
          placeholder={placeholder}
          placeholderTextColor={colors.dim}
        />
      </View>
    </TermWindow>
  );
});

const styles = StyleSheet.create({
  window: { backgroundColor: colors.term, borderRadius: 14, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, overflow: 'hidden' },
  titleBar: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.termBar, paddingHorizontal: 12, paddingVertical: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  titleText: { marginLeft: 6, color: colors.dim, fontFamily: fonts.mono, fontSize: 12 },
  body: { padding: 12 },
  code: { fontFamily: fonts.mono, fontSize: FONT_SIZE, lineHeight: LINE_HEIGHT, color: syntax.plain, flexShrink: 1 },
  promptChar: { fontFamily: fonts.mono, fontSize: FONT_SIZE, lineHeight: LINE_HEIGHT, color: colors.prompt },
  input: {
    flex: 1,
    padding: 0,
    margin: 0,
    fontFamily: fonts.mono,
    fontSize: FONT_SIZE,
    lineHeight: LINE_HEIGHT,
    color: colors.termText,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none', outlineWidth: 0 } : null),
  },
  output: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.line },
  runLine: { fontFamily: fonts.mono, fontSize: 13, color: colors.dim, marginBottom: 4 },
  outLine: { fontFamily: fonts.monoBold, fontSize: FONT_SIZE, lineHeight: LINE_HEIGHT, color: '#ffffff' },
  errLine: { fontFamily: fonts.mono, fontSize: FONT_SIZE, lineHeight: LINE_HEIGHT, color: colors.red },
  emptyLine: { fontFamily: fonts.mono, fontSize: 13, color: colors.dim },
  symbolBar: { backgroundColor: colors.termBar, borderTopWidth: 2, borderTopColor: colors.line, paddingVertical: 6 },
  symKey: { width: 38, height: 38, borderRadius: 10, backgroundColor: colors.panel3, alignItems: 'center', justifyContent: 'center' },
  symText: { color: colors.mint, fontFamily: fonts.monoBold, fontSize: 18 },
});
