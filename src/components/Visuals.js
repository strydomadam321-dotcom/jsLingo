import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { G, Line, Path, Polygon } from 'react-native-svg';
import Text from './Text';
import { colors, fonts } from '../theme';
import { Reveal } from './ui';
import { CodeText, TermWindow } from './Terminal';

// Pictures that explain things the fake terminal cannot show (waiting, files, blueprints, errors).
// A talk or question step takes one as `visual: { kind, ... }`. Every kind is built from the same few pieces
// (a card, an arrow, a code window) so they all look like they belong to the same app.

const TONES = {
  mint: { border: colors.mintDark, bg: colors.mintBg, text: colors.mintLight, bar: colors.mint },
  red: { border: colors.redDark, bg: colors.redBg, text: '#ffb0b0', bar: colors.red },
  yellow: { border: colors.yellowDark, bg: '#2e2a12', text: colors.yellowLight, bar: colors.yellow },
  cyan: { border: colors.cyanDark, bg: colors.cyanBg, text: colors.cyanLight, bar: colors.cyan },
  purple: { border: colors.purpleDark, bg: '#241c3d', text: '#d9c7ff', bar: colors.purple },
  orange: { border: colors.orangeDark, bg: '#33200f', text: '#ffcfa3', bar: colors.orange },
  gray: { border: colors.line, bg: colors.panel, text: colors.text, bar: colors.dim },
};
const tone = (name) => TONES[name] || TONES.gray;

// One box: a title, an optional smaller line, and optional lines of code.
function Card({ title, sub, lines, tone: t, style, mono = false, dashed = false }) {
  const look = tone(t);
  return (
    <View style={[styles.card, { borderColor: look.border, backgroundColor: look.bg, borderStyle: dashed ? 'dashed' : 'solid' }, style]}>
      {title ? <Text style={[mono ? styles.cardCode : styles.cardTitle, { color: look.text }]}>{title}</Text> : null}
      {sub ? <Text style={styles.cardSub}>{sub}</Text> : null}
      {lines
        ? lines.map((l, i) => (
            <Text key={i} style={styles.cardLine}>
              {l}
            </Text>
          ))
        : null}
    </View>
  );
}

// A small arrow pointing down, with an optional label beside it.
function DownArrow({ label, color = colors.mint }) {
  return (
    <View style={styles.arrowRow}>
      <Svg width={18} height={30} viewBox="0 0 18 30">
        <Line x1={9} y1={0} x2={9} y2={20} stroke={color} strokeWidth={3} />
        <Polygon points="2,18 16,18 9,28" fill={color} />
      </Svg>
      {label ? <Text style={[styles.arrowLabel, { color }]}>{label}</Text> : null}
    </View>
  );
}

// flow: boxes joined by arrows. nodes is a list of rows. A row is one node, or a list of nodes side by side.
// dir "right" puts the nodes in one line instead. labels[i] sits on the arrow after row i.
function Flow({ nodes, dir = 'down', labels = [] }) {
  if (dir === 'right') {
    return (
      <View style={styles.rowFlow}>
        {nodes.map((n, i) => (
          <View key={i} style={styles.rowFlowItem}>
            <Reveal delay={i * 140} style={{ flex: 1 }}>
              <Card {...n} style={{ flex: 1 }} />
            </Reveal>
            {i < nodes.length - 1 ? (
              <View style={styles.rightArrow}>
                <Text style={styles.rightArrowText}>{'>'}</Text>
                {labels[i] ? <Text style={styles.rightArrowLabel}>{labels[i]}</Text> : null}
              </View>
            ) : null}
          </View>
        ))}
      </View>
    );
  }
  return (
    <View style={styles.col}>
      {nodes.map((row, i) => (
        <View key={i} style={styles.col}>
          <Reveal delay={i * 140} style={styles.nodeRow}>
            {Array.isArray(row) ? row.map((n, j) => <Card key={j} {...n} style={{ flex: 1 }} />) : <Card {...row} style={{ flex: 1 }} />}
          </Reveal>
          {i < nodes.length - 1 ? (
            <Reveal delay={i * 140 + 90}>
              <DownArrow label={labels[i]} />
            </Reveal>
          ) : null}
        </View>
      ))}
    </View>
  );
}

// timeline: things that happen over time, as bars on a ruler. lanes group the events.
// { max: 1000, unit: 'ms', ticks: [0, 500, 1000], lanes: [{ name, events: [{ at, len, text, tone }] }] }
// an event with no len is a single moment (a small dot).
function Timeline({ max = 1000, unit = 'ms', ticks, lanes }) {
  const marks = ticks || [0, max / 2, max];
  return (
    <View style={styles.timeline}>
      <View style={styles.tlRow}>
        <Text style={[styles.tlLabel, styles.tlUnit]}>{unit}</Text>
        <View style={styles.tlTrack}>
          {marks.map((m, i) => {
            // the first number sits on the left edge and the last on the right edge, so none runs off the card
            const edge = i === 0 ? { left: 0 } : i === marks.length - 1 ? { right: 0, textAlign: 'right' } : { left: `${(m / max) * 100}%`, width: 48, marginLeft: -24, textAlign: 'center' };
            return (
              <Text key={m} style={[styles.tick, edge]}>
                {m}
              </Text>
            );
          })}
        </View>
      </View>
      {lanes.map((lane, li) => (
        <View key={li} style={{ gap: 6 }}>
          {lane.name ? <Text style={styles.laneName}>{lane.name}</Text> : null}
          {lane.events.map((ev, i) => {
            const look = tone(ev.tone || 'mint');
            const left = (ev.at / max) * 100;
            const width = ev.len ? Math.max(2, (ev.len / max) * 100) : 0;
            return (
              <Reveal key={i} delay={200 + (ev.at / max) * 900 + li * 120}>
                <View style={styles.tlRow}>
                  <Text style={styles.tlLabel}>{ev.text}</Text>
                  <View style={styles.tlTrack}>
                    <View style={styles.tlGrid} />
                    {ev.len ? (
                      <View style={[styles.tlBar, { left: `${left}%`, width: `${Math.min(width, 100 - left)}%`, backgroundColor: look.bar }]} />
                    ) : (
                      <View style={[styles.tlDot, { left: `${left}%`, backgroundColor: look.bar }]} />
                    )}
                  </View>
                </View>
              </Reveal>
            );
          })}
        </View>
      ))}
    </View>
  );
}

// blueprint: a class on top and the objects made from it below. every object has its own values.
// { cls: { name, fields: ['name', 'age'], methods: ['bark()'] }, items: [{ name: 'rex', values: ['"Rex"', '3'] }] }
function Blueprint({ cls, items = [], verb = 'new' }) {
  return (
    <View style={styles.col}>
      <Reveal>
        <View style={[styles.card, styles.blueprint]}>
          <Text style={styles.blueTag}>CLASS</Text>
          <Text style={[styles.cardTitle, { color: colors.yellowLight }]}>{cls.name}</Text>
          {(cls.fields || []).map((f) => (
            <Text key={f} style={styles.cardLine}>
              {f}
            </Text>
          ))}
          {(cls.methods || []).map((m) => (
            <Text key={m} style={[styles.cardLine, { color: colors.cyanLight }]}>
              {m}
            </Text>
          ))}
        </View>
      </Reveal>
      {items.length ? (
        <>
          <Reveal delay={160}>
            <DownArrow label={verb} color={colors.yellow} />
          </Reveal>
          <View style={styles.nodeRow}>
            {items.map((it, i) => (
              <Reveal key={i} delay={260 + i * 140} style={{ flex: 1 }}>
                <View style={[styles.card, { borderColor: colors.mintDark, backgroundColor: colors.mintBg, flex: 1 }]}>
                  <Text style={[styles.cardCode, { color: colors.mintLight }]}>{it.name}</Text>
                  {(cls.fields || []).map((f, j) => (
                    <Text key={f} style={styles.cardLine}>
                      {f}: <Text style={{ color: colors.yellow }}>{it.values[j]}</Text>
                    </Text>
                  ))}
                </View>
              </Reveal>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

// tree: a parent box with child boxes under it. { parent: { title, lines }, children: [{ title, lines }], verb: 'extends' }
function Tree({ parent, children, verb = 'extends' }) {
  return (
    <View style={styles.col}>
      <Reveal>
        <Card {...parent} tone={parent.tone || 'yellow'} style={{ alignSelf: 'stretch' }} />
      </Reveal>
      <Reveal delay={160}>
        <View style={styles.arrowRow}>
          <Svg width={18} height={30} viewBox="0 0 18 30">
            <Line x1={9} y1={10} x2={9} y2={30} stroke={colors.cyan} strokeWidth={3} />
            <Polygon points="2,12 16,12 9,2" fill={colors.cyan} />
          </Svg>
          <Text style={[styles.arrowLabel, { color: colors.cyan }]}>{verb}</Text>
        </View>
      </Reveal>
      <View style={styles.nodeRow}>
        {children.map((c, i) => (
          <Reveal key={i} delay={260 + i * 140} style={{ flex: 1 }}>
            <Card {...c} tone={c.tone || 'mint'} style={{ flex: 1 }} />
          </Reveal>
        ))}
      </View>
    </View>
  );
}

// files: code files one under another, with a labelled arrow between them (what gets shared).
// { files: [{ name, code }], links: ['export add  >  import add'] }
function Files({ files, links = [] }) {
  return (
    <View style={styles.col}>
      {files.map((f, i) => (
        <View key={f.name} style={styles.col}>
          <Reveal delay={i * 200}>
            <TermWindow title={f.name}>
              <CodeText code={f.code} />
            </TermWindow>
          </Reveal>
          {i < files.length - 1 ? (
            <Reveal delay={i * 200 + 120}>
              <DownArrow label={links[i]} color={colors.cyan} />
            </Reveal>
          ) : null}
        </View>
      ))}
    </View>
  );
}

// stack: boxes piled up, the newest on top. frames are listed top first.
// { frames: [{ title, sub, tone }], label: 'call stack' }
function Stack({ frames, label = 'call stack' }) {
  return (
    <View style={styles.stackWrap}>
      <Text style={styles.laneName}>{label}</Text>
      <View style={styles.stack}>
        {frames.map((f, i) => (
          <Reveal key={i} delay={(frames.length - 1 - i) * 150}>
            <Card {...f} mono tone={f.tone || (i === 0 ? 'yellow' : 'gray')} style={{ alignSelf: 'stretch' }} />
          </Reveal>
        ))}
      </View>
    </View>
  );
}

// cards: a few small boxes that each explain one thing. { items: [{ title, text, code, tone }] }
function Cards({ items }) {
  return (
    <View style={styles.col}>
      {items.map((it, i) => {
        const look = tone(it.tone || 'gray');
        return (
          <Reveal key={i} delay={i * 110}>
            <View style={[styles.cardWide, { borderColor: look.border, backgroundColor: look.bg }]}>
              <Text style={[styles.cardCode, { color: look.text }]}>{it.title}</Text>
              <Text style={styles.cardSub}>{it.text}</Text>
              {it.code ? <Text style={styles.cardLine}>{it.code}</Text> : null}
            </View>
          </Reveal>
        );
      })}
    </View>
  );
}

// steps: a numbered list. { items: ['read the error', 'find the line'] }
function Steps({ items }) {
  return (
    <View style={styles.col}>
      {items.map((t, i) => (
        <Reveal key={i} delay={i * 120}>
          <View style={styles.stepRow}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumText}>{i + 1}</Text>
            </View>
            <Text style={styles.stepText}>{t}</Text>
          </View>
        </Reveal>
      ))}
    </View>
  );
}

// refs: names on the left, objects on the right, and a line from each name to the object it points at.
// { names: ['a', 'b'], objects: [{ lines: ['n: 1'] }], links: [0, 0] }   (links[i] is the object name i points at)
function Refs({ names, objects, links }) {
  const [w, setW] = useState(0);
  const ROW = 58;
  const H = names.length * ROW;
  const NAME_W = 64;
  const OBJ_W = 118;
  const objH = Math.min(ROW - 8, 64);
  const objCenter = (j) => ((j + 0.5) * H) / objects.length;
  const objLeft = Math.max(NAME_W + 60, w - OBJ_W);
  return (
    <View style={{ height: H }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {w ? (
        <Svg width={w} height={H} style={StyleSheet.absoluteFill}>
          {links.map((j, i) => {
            const y1 = i * ROW + ROW / 2;
            const y2 = objCenter(j);
            const x1 = NAME_W + 4;
            const x2 = objLeft - 8;
            return (
              <G key={i}>
                <Path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={colors.cyan} strokeWidth={3} />
                <Polygon points={`${x2 + 8},${y2} ${x2 - 4},${y2 - 6} ${x2 - 4},${y2 + 6}`} fill={colors.cyan} />
              </G>
            );
          })}
        </Svg>
      ) : null}
      {names.map((n, i) => (
        <Reveal key={n} delay={i * 120} style={{ position: 'absolute', left: 0, top: i * ROW + ROW / 2 - 17, width: NAME_W }}>
          <View style={styles.refName}>
            <Text style={styles.cardCode}>{n}</Text>
          </View>
        </Reveal>
      ))}
      {objects.map((o, j) => (
        <Reveal key={j} delay={200 + j * 140} style={{ position: 'absolute', left: objLeft, top: objCenter(j) - objH / 2, width: OBJ_W }}>
          <View style={[styles.card, { borderColor: colors.mintDark, backgroundColor: colors.mintBg, minHeight: objH, justifyContent: 'center' }]}>
            {o.lines.map((l, k) => (
              <Text key={k} style={styles.cardLine}>
                {l}
              </Text>
            ))}
          </View>
        </Reveal>
      ))}
    </View>
  );
}

// slots: an array as a row of boxes, with the spot number under each. { name: 'colors', items: ['"red"', '"blue"'], mark: 1 }
function Slots({ name, items, mark }) {
  return (
    <View style={{ gap: 8 }}>
      {name ? <Text style={styles.laneName}>{`${name}  (length ${items.length})`}</Text> : null}
      <View style={styles.slotRow}>
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 90} style={{ flex: 1 }}>
            <View style={[styles.slot, mark === i && { borderColor: colors.mint, backgroundColor: colors.mintBg }]}>
              <Text style={[styles.slotText, mark === i && { color: colors.mintLight }]} numberOfLines={1} adjustsFontSizeToFit>
                {it}
              </Text>
            </View>
            <Text style={[styles.slotIndex, mark === i && { color: colors.mint }]}>{i}</Text>
          </Reveal>
        ))}
      </View>
      <Text style={styles.slotHint}>the number under each box is its index</Text>
    </View>
  );
}

const KINDS = { flow: Flow, timeline: Timeline, blueprint: Blueprint, tree: Tree, files: Files, stack: Stack, cards: Cards, steps: Steps, refs: Refs, slots: Slots };

// <Visual spec={{ kind: 'flow', nodes: [...] }} />
export function Visual({ spec }) {
  const { kind, ...rest } = spec;
  const Kind = KINDS[kind];
  return Kind ? <Kind {...rest} /> : null;
}

const styles = StyleSheet.create({
  col: { gap: 6 },
  nodeRow: { flexDirection: 'row', gap: 10, alignItems: 'stretch' },
  card: { borderWidth: 2, borderBottomWidth: 4, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, gap: 2 },
  cardWide: { borderWidth: 2, borderBottomWidth: 4, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, gap: 3 },
  cardTitle: { fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, letterSpacing: 0.5 },
  cardCode: { fontFamily: fonts.monoBold, fontSize: 14, lineHeight: 20 },
  cardSub: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.muted },
  cardLine: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 19, color: colors.text },
  arrowRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 30 },
  arrowLabel: { fontFamily: fonts.monoBold, fontSize: 13 },
  rowFlow: { flexDirection: 'row', alignItems: 'stretch' },
  rowFlowItem: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  rightArrow: { width: 22, alignItems: 'center' },
  rightArrowText: { fontFamily: fonts.pixel, fontSize: 26, lineHeight: 28, color: colors.mint },
  rightArrowLabel: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted },
  blueprint: { borderColor: colors.yellowDark, backgroundColor: '#2e2a12', borderStyle: 'dashed' },
  blueTag: { fontFamily: fonts.monoBold, fontSize: 11, letterSpacing: 2, color: colors.yellowDark },
  timeline: { gap: 8, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 16, padding: 12 },
  tlRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  tlLabel: { width: '38%', fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, color: colors.text },
  tlUnit: { color: colors.muted, textAlign: 'right' },
  tlTrack: { flex: 1, height: 22, justifyContent: 'center' },
  tlGrid: { position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 2, backgroundColor: colors.panel3 },
  tlBar: { position: 'absolute', height: 14, borderRadius: 4 },
  tlDot: { position: 'absolute', width: 14, height: 14, borderRadius: 7, marginLeft: -7 },
  tick: { position: 'absolute', top: 0, fontFamily: fonts.mono, fontSize: 11, color: colors.muted },
  laneName: { fontFamily: fonts.pixel, fontSize: 20, lineHeight: 22, color: colors.muted, letterSpacing: 1 },
  stackWrap: { gap: 6 },
  stack: { gap: 6, borderLeftWidth: 3, borderRightWidth: 3, borderBottomWidth: 3, borderColor: colors.line, borderRadius: 10, padding: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 14, padding: 10 },
  stepNum: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, color: '#06281f' },
  stepText: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 22, color: colors.text },
  refName: { height: 34, borderRadius: 10, backgroundColor: colors.term, borderWidth: 2, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  slotRow: { flexDirection: 'row', gap: 6 },
  slot: { height: 48, borderRadius: 10, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, backgroundColor: colors.panel, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  slotText: { fontFamily: fonts.monoBold, fontSize: 14, color: colors.text },
  slotIndex: { textAlign: 'center', marginTop: 4, fontFamily: fonts.pixel, fontSize: 22, lineHeight: 24, color: colors.muted },
  slotHint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted },
});
