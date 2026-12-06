// Small helpers for writing lessons. Every lesson is just an array of steps.
//
//   say(text | [texts], { mood, demo: { code, out, error? }, code, visual, boxes })  Cody explains (no question). boxes: [{ name, value }] draws variable boxes
//   mc(prompt, answer, wrongs, explain, { code, mono, visual })        multiple choice
//   predict(code, answer, explain, { wrongs, prompt, visual, static })  what will it print? typed, or choice if wrongs given. static: true means the code is only shown (a module, several files), so the checker does not run it
//
// visual is a picture for what the terminal cannot show: { kind: 'flow' | 'timeline' | 'blueprint' | 'tree' | 'files' | 'stack' | 'cards' | 'steps' | 'refs' | 'slots', ... }.
// The shape of each kind is documented above its component in src/components/Visuals.js, and every picture in the app is listed in the dev gallery at /#gallery.
//   term(task, { starter, expect, rules, check, hints, solution, explain, any })   type code in the terminal
//   fix(task, brokenCode, { expect, rules, solution, hints })           like term, but the terminal starts with broken code the learner repairs
//   blocks(prompt, pieces, { decoys, join, explain, show })           tap pieces into the right order
//   bug(prompt, lines, bugIndex, explain)                             tap the line that is wrong

export const say = (text, o = {}) => ({ type: 'talk', say: Array.isArray(text) ? text : [text], ...o });

export const mc = (prompt, answer, wrongs, explain, o = {}) => ({
  type: 'choice',
  prompt,
  answer,
  options: [answer, ...wrongs],
  explain,
  ...o,
});

export const predict = (code, answer, explain, o = {}) => ({
  type: 'predict',
  prompt: 'what will this print?',
  code,
  answer,
  options: o.wrongs ? [answer, ...o.wrongs] : null,
  explain,
  ...o,
});

export const term = (task, o = {}) => ({ type: 'terminal', task, starter: '', hints: [], ...o });

// A terminal step that starts with broken code. The learner reads the error or the wrong output and repairs it.
export const fix = (task, starter, o = {}) => term(task, { starter, lines: starter.split(String.fromCharCode(10)).length + 1, ...o });

export const blocks = (prompt, pieces, o = {}) => ({ type: 'blocks', prompt, pieces, decoys: [], join: '', ...o });

export const bug = (prompt, lines, bugIndex, explain) => ({ type: 'bug', prompt, lines, bugIndex, explain });

// extra.parts forces how many parts the lesson is played in (1 to 4). Leave it out and it follows the length.
// A unit's final test is { parts: 1, test: true, limit: 600 }: one sitting, 10 minutes.
export const lesson = (id, title, blurb, steps, extra = {}) => ({ id, title, blurb, steps, ...extra });
