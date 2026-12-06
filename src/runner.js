// Runs the learner's JavaScript for real, captures what it prints, and grades it.
// The code runs on the learner's own device, in a function that only sees a fake `console`.

const LOOP_LIMIT = 200000;

// Prints values the way Node's console.log does.
function fmt(v, top = true, depth = 0) {
  if (typeof v === 'string') return top ? v : `'${v.replace(/'/g, "\\'")}'`;
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'number') return Object.is(v, -0) ? '-0' : String(v);
  if (typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  if (typeof v === 'function') return v.name ? `[Function: ${v.name}]` : '[Function (anonymous)]';
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]';
    if (depth > 2) return '[Array]';
    return `[ ${v.map((x) => fmt(x, false, depth + 1)).join(', ')} ]`;
  }
  if (typeof Promise !== 'undefined' && v instanceof Promise) return 'Promise { <pending> }';
  if (v instanceof Error) return top ? `${v.name}: ${v.message}` : `[${v.name}: ${v.message}]`;
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    // an object made by a class shows the class name first, like Node does: Dog { name: 'Rex' }
    const proto = Object.getPrototypeOf(v);
    const cls = proto && proto.constructor && proto.constructor !== Object && proto.constructor.name ? `${proto.constructor.name} ` : '';
    if (keys.length === 0) return `${cls}{}`;
    if (depth > 2) return cls ? `[${cls.trim()}]` : '[Object]';
    return `${cls}{ ${keys.map((k) => `${k}: ${fmt(v[k], false, depth + 1)}`).join(', ')} }`;
  }
  return String(v);
}

// Given the index of an opening quote, returns the index just after the closing quote.
function skipQuoted(code, start) {
  const q = code[start];
  const n = code.length;
  let j = start + 1;
  while (j < n && code[j] !== q) {
    if (code[j] === '\\') j += 1;
    j += 1;
  }
  return j + 1;
}

// The phone's engine (Hermes) does not stop you from using a let or const variable on a line above
// the one that creates it, it just gives you undefined. Real JavaScript throws, so we check for it.
// Only top level code is checked (nothing inside {} blocks, function parameters, or lines with an
// arrow function or function keyword), so it never blames code that is legal.
// Returns { name, lineStart, line } for the first offending use, or null.
export function findEarlyUse(code) {
  const n = code.length;
  const ids = [];
  const arrowNames = new Set();
  const stack = []; // open ( brackets: { param, from }
  let braces = 0;
  let params = 0; // how many open ( brackets are function parameter lists
  let prev = '';
  let prev2 = '';
  let i = 0;
  const setPrev = (t) => {
    prev2 = prev;
    prev = t;
  };

  while (i < n) {
    const c = code[i];
    if (c === '"' || c === "'" || c === '`') {
      i = skipQuoted(code, i);
      setPrev('"');
      continue;
    }
    if (c === '/' && code[i + 1] === '/') {
      const end = code.indexOf('\n', i);
      i = end === -1 ? n : end;
      continue;
    }
    if (c === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i + 1;
      while (j < n && /[\w$]/.test(code[j])) j += 1;
      const word = code.slice(i, j);
      let k = j;
      while (k < n && /[ \t]/.test(code[k])) k += 1;
      const next = code.slice(k, k + 2);
      if (next === '=>') arrowNames.add(word);
      ids.push({ word, start: i, braces, depth: stack.length, inParams: params > 0, prev, next, afterDot: code[i - 1] === '.' });
      setPrev(word);
      i = j;
      continue;
    }
    if (/\d/.test(c)) {
      let j = i + 1;
      while (j < n && /[\w.]/.test(code[j])) j += 1;
      setPrev('0');
      i = j;
      continue;
    }
    if (c === '{') braces += 1;
    else if (c === '}') braces -= 1;
    else if (c === '(') {
      const param = prev === 'function' || prev === 'catch' || (prev2 === 'function' && /^[A-Za-z_$]/.test(prev));
      stack.push({ param, from: ids.length });
      if (param) params += 1;
    } else if (c === ')') {
      const open = stack.pop();
      if (open) {
        if (open.param) params -= 1;
        let k = i + 1;
        while (k < n && /[ \t]/.test(code[k])) k += 1;
        if (code.slice(k, k + 2) === '=>') for (let m = open.from; m < ids.length; m += 1) arrowNames.add(ids[m].word);
      }
    }
    if (!/\s/.test(c)) setPrev(c);
    i += 1;
  }

  const lineOf = (pos) => {
    const from = code.lastIndexOf('\n', pos - 1) + 1;
    const to = code.indexOf('\n', pos);
    return code.slice(from, to === -1 ? n : to);
  };
  const NOT_USES = new Set(['let', 'const', 'var', 'function', 'class']);

  let found = null;
  for (const decl of ids) {
    if (decl.braces !== 0 || decl.depth !== 0 || (decl.prev !== 'let' && decl.prev !== 'const')) continue;
    if (arrowNames.has(decl.word)) continue;
    const use = ids.find((t) => {
      if (t.word !== decl.word || t.start >= decl.start || t.afterDot || t.braces !== 0 || t.inParams) return false;
      if (NOT_USES.has(t.prev) || t.next[0] === ':') return false;
      const line = lineOf(t.start);
      return !/=>|\bfunction\b/.test(line); // a function made here may only run later, when the variable exists
    });
    if (use && (!found || use.start < found.start)) found = use;
  }
  if (!found) return null;
  return {
    name: found.word,
    lineStart: code.lastIndexOf('\n', found.start - 1) + 1,
    line: code.slice(0, found.start).split('\n').length,
  };
}

// Finds a const that the code tries to change later (used when the engine only says "invalid assignment").
export function findConstReassign(code) {
  const bare = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const names = [...bare.matchAll(/\bconst\s+([A-Za-z_$][\w$]*)/g)].map((m) => m[1]);
  for (const name of names) {
    const id = name.replace(/\$/g, '\\$');
    const re = new RegExp(`(?:^|[^.\\w$])${id}\\s*(?:[-+*/%]?=(?!=)|\\+\\+|--)|(?:\\+\\+|--)\\s*${id}(?![\\w$])`, 'g');
    // the line that creates the const matches too, so more than one match means it is changed later
    if ((bare.match(re) || []).length > 1) return name;
  }
  return null;
}

// Inserts a counter into every loop body so a loop that never ends throws instead of freezing the app.
function guardLoops(code) {
  const guard = ' if (++__g.n > ' + LOOP_LIMIT + ') { throw new Error("loop ran too many times"); } ';
  let out = '';
  let i = 0;
  const n = code.length;
  const isId = (c) => /[A-Za-z0-9_$]/.test(c || '');

  const skipString = (start) => skipQuoted(code, start);

  while (i < n) {
    const c = code[i];
    if (c === '"' || c === "'" || c === '`') {
      const end = skipString(i);
      out += code.slice(i, end);
      i = end;
      continue;
    }
    if (c === '/' && code[i + 1] === '/') {
      const end = code.indexOf('\n', i);
      const stop = end === -1 ? n : end;
      out += code.slice(i, stop);
      i = stop;
      continue;
    }
    if (c === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      const stop = end === -1 ? n : end + 2;
      out += code.slice(i, stop);
      i = stop;
      continue;
    }

    const word = code.slice(i).match(/^(for|while|do)\b/);
    if (word && !isId(code[i - 1])) {
      const kw = word[1];
      let j = i + kw.length;
      out += kw;
      if (kw !== 'do') {
        // find the matching ) of the loop header
        while (j < n && /\s/.test(code[j])) {
          out += code[j];
          j += 1;
        }
        if (code[j] === '(') {
          let depth = 0;
          let k = j;
          while (k < n) {
            if (code[k] === '"' || code[k] === "'" || code[k] === '`') {
              k = skipString(k);
              continue;
            }
            if (code[k] === '(') depth += 1;
            if (code[k] === ')') {
              depth -= 1;
              if (depth === 0) break;
            }
            k += 1;
          }
          out += code.slice(j, k + 1);
          j = k + 1;
        }
      }
      // copy whitespace, then add the guard right after an opening brace
      while (j < n && /\s/.test(code[j])) {
        out += code[j];
        j += 1;
      }
      if (code[j] === '{') {
        out += '{' + guard;
        j += 1;
      }
      i = j;
      continue;
    }

    out += c;
    i += 1;
  }
  return out;
}

const earlyUseError = (name, line) => ({
  title: `ReferenceError: ${name} used too early`,
  hint: `${line ? `check line ${line}. ` : ''}you used ${name} on a line above the one that creates it. the computer reads from top to bottom, so create it first.`,
});

// Turns engine specific error text into one simple, friendly explanation.
export function describeError(e, code) {
  const name = (e && e.name) || 'Error';
  const raw = String((e && e.message) || e || '');

  if (name === 'ReferenceError') {
    if (/before initialization|uninitialized|before it is defined/i.test(raw)) {
      const who = raw.match(/'([A-Za-z_$][\w$]*)'/);
      return earlyUseError(who ? who[1] : 'a variable');
    }
    const m = raw.match(/'?([A-Za-z_$][\w$]*)'? (?:doesn't exist|is not defined)/i);
    if (m) {
      return {
        title: `ReferenceError: ${m[1]} is not defined`,
        hint: `the computer does not know what "${m[1]}" is. check the spelling and the capital letters, or make sure you created it first.`,
      };
    }
  }
  if (name === 'SyntaxError') {
    // Hermes (the phone) starts its message with "line:column:". It counts the "use strict" line
    // that runCode adds on top, so the line the learner sees is one less.
    const loc = raw.match(/^(\d+):(\d+):/);
    const total = String(code || '').split('\n').length;
    const seen = loc ? Number(loc[1]) - 1 : 0;
    const atEnd = !!loc && seen > total; // the problem is that the code stopped too soon

    // Hermes reports changing a const as "invalid assignment", with no mention of const.
    if (/invalid assignment left-hand side/i.test(raw)) {
      const c = findConstReassign(code || '');
      if (c) {
        return {
          title: 'TypeError: cannot change a const',
          hint: `${loc ? `check line ${Math.max(seen, 1)}. ` : ''}${c} is a const, and a const can never get a new value. use let if you need to change it.`,
        };
      }
    }

    let hint = 'the computer could not read this code. check your spelling, quotes and brackets.';
    let title = 'SyntaxError: the code is written wrong';
    if (/already (?:been )?declared|redeclar/i.test(raw)) {
      const who = raw.match(/'([A-Za-z_$][\w$]*)'/);
      title = `SyntaxError: ${who ? who[1] : 'that name'} was made twice`;
      hint = 'you made this variable twice. use let only the first time. after that, change it with just the name and =.';
    } else if (/invalid numeric literal|identifier starts immediately after numeric/i.test(raw)) {
      hint = 'a number was written wrong. a name cannot start with a number, so put a letter first.';
    } else if (/';' expected|unexpected identifier/i.test(raw)) {
      hint = 'two things sit side by side with nothing joining them. a name cannot have a space in it, and each instruction needs its own line.';
    } else if (/non-terminated|unterminated|invalid or unexpected token/i.test(raw)) {
      hint = 'a piece of text was not closed. every opening quote needs a matching closing quote.';
    } else if (/'\)' expected|\) expected|expected '\)'|missing \)/i.test(raw)) {
      hint = 'the computer expected a closing ) here. either one is missing, or two things sit side by side with no comma between them.';
    } else if (atEnd || /end of input|end of file|unexpected eof|expected '\}'|'\}' expected/i.test(raw)) {
      hint = 'your code ended too early. something was opened but never closed, like a bracket, a brace or a quote.';
    } else if (/invalid expression|unexpected token|unexpected string|unexpected number/i.test(raw)) {
      hint = 'something is missing or does not belong here. look for a + or = with nothing after it, or a stray symbol.';
    }
    if (loc && !atEnd) hint = `check line ${Math.max(seen, 1)}. ${hint}`;
    return { title, hint };
  }
  if (name === 'TypeError') {
    if (/const/i.test(raw)) {
      return { title: 'TypeError: cannot change a const', hint: 'a const can never get a new value. use let if you need to change it.' };
    }
    // the phone and the browser word this error differently, so show one clear version
    const read = raw.match(/Cannot read propert(?:y|ies) (?:'([^']*)' of |of )(undefined|null)(?: \(reading '([^']*)'\))?/i);
    if (read) {
      const prop = read[1] || read[3];
      return {
        title: `TypeError: Cannot read properties of ${read[2]}${prop ? ` (reading '${prop}')` : ''}`,
        hint: `something before the dot is ${read[2]}, so you cannot read ${prop ? `"${prop}"` : 'anything'} from it. check the step before the dot.`,
      };
    }
    if (/is not a function|not a function/i.test(raw)) {
      return { title: 'TypeError: that is not a function', hint: 'you tried to run something with () that cannot be run. check the spelling of the name before the brackets.' };
    }
    return { title: 'TypeError: ' + raw, hint: 'you tried to use a value in a way it does not allow.' };
  }
  if (/timer ran too many times/.test(raw)) {
    return { title: 'Error: timer never stopped', hint: 'your timer kept firing again and again. a setInterval needs a clearInterval to stop it.' };
  }
  if (/loop ran too many times/.test(raw)) {
    return { title: 'Error: loop never stopped', hint: 'your loop kept going and going. make sure its condition can become false.' };
  }
  if (name === 'RangeError') {
    return { title: 'RangeError: ' + raw, hint: 'something went out of range, or a function kept calling itself forever.' };
  }
  return { title: `${name}: ${raw}`, hint: 'read the message, it points at what went wrong.' };
}

// Runs code and returns { out: string[], error: null | {title, hint} }.
export function runCode(code) {
  const early = findEarlyUse(code);
  if (early) {
    // like a real crash: whatever printed before the bad line still shows up
    const before = code.slice(0, early.lineStart);
    const run = before.trim() ? runCode(before) : { out: [], error: null };
    return { out: run.out, error: run.error || earlyUseError(early.name, early.line) };
  }

  const out = [];
  const push = (...args) => out.push(args.map((a) => fmt(a)).join(' '));
  const fakeConsole = { log: push, info: push, warn: push, error: push, debug: push };
  const counter = { n: 0 };

  try {
    const fn = new Function('console', '__g', '"use strict";\n' + guardLoops(code));
    fn(fakeConsole, counter);
    return { out, error: null };
  } catch (e) {
    return { out, error: describeError(e, code) };
  }
}

// ---------------------------------------------------------------------------------------------
// Code that waits (setTimeout, promises, async and await, fetch).
// The run uses a fake clock: a timer of 2 seconds does not make the learner wait, the clock just jumps
// ahead. And fetch talks to a small pretend server, so it works offline and always gives the same answer.

export const usesAsync = (code) => /\b(setTimeout|setInterval|Promise|async|await|fetch|queueMicrotask)\b/.test(code);

const USERS = [
  { id: 1, name: 'Ann', age: 20 },
  { id: 2, name: 'Bo', age: 15 },
  { id: 3, name: 'Cy', age: 31 },
];
const API = 'https://api.jslingo.dev';
const FETCH_MS = 100; // pretend the network takes this long

// What the pretend server answers: { status, data, ms } or null for "no connection".
function serve(url, opts) {
  const text = String(url);
  if (!text.startsWith(API)) return null;
  const path = text.slice(API.length).split('?')[0];
  const method = String((opts && opts.method) || 'GET').toUpperCase();
  let m;
  if (path === '/users' && method === 'GET') return { status: 200, data: USERS };
  if (path === '/users' && method === 'POST') {
    let body = {};
    try {
      body = JSON.parse(opts.body);
    } catch (_e) {
      return { status: 400, data: { error: 'bad json' } };
    }
    return { status: 201, data: { id: 4, ...body } };
  }
  if ((m = path.match(/^\/users\/(\d+)$/))) {
    const user = USERS.find((u) => u.id === Number(m[1]));
    return user ? { status: 200, data: user } : { status: 404, data: { error: 'user not found' } };
  }
  if (path === '/weather') return { status: 200, data: { city: 'Rome', temp: 21, sunny: true } };
  if (path === '/joke') return { status: 200, data: { setup: 'why was the function sad?', punchline: 'it had no return' } };
  if (path === '/slow') return { status: 200, data: { done: true }, ms: 800 };
  if (path === '/broken') return { status: 500, data: { error: 'server error' } };
  return { status: 404, data: { error: 'not found' } };
}

const realWait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function makeClock() {
  let now = 0;
  let seq = 0;
  let fired = 0;
  const timers = [];
  const add = (fn, ms, every, args) => {
    const id = ++seq;
    timers.push({ id, at: now + Math.max(0, Number(ms) || 0), n: id, fn, every, args });
    return id;
  };
  return {
    setTimeout: (fn, ms, ...args) => add(fn, ms, 0, args),
    setInterval: (fn, ms, ...args) => add(fn, Math.max(1, Number(ms) || 1), Math.max(1, Number(ms) || 1), args),
    clear: (id) => {
      const i = timers.findIndex((t) => t.id === id);
      if (i !== -1) timers.splice(i, 1);
    },
    pending: () => timers.length > 0,
    // runs the next timer that is due. returns false when the learner's code kept firing too many times
    fireNext: () => {
      timers.sort((a, b) => a.at - b.at || a.n - b.n);
      const t = timers.shift();
      now = Math.max(now, t.at);
      fired += 1;
      if (fired > 120) throw new Error('timer ran too many times');
      if (t.every) {
        t.at = now + t.every;
        t.n = ++seq;
        timers.push(t);
      }
      t.fn(...t.args);
    },
  };
}

// Same as runCode, but waits for timers and promises. Returns a promise of { out, error }.
export async function runCodeAsync(code) {
  const early = findEarlyUse(code);
  if (early) {
    const before = code.slice(0, early.lineStart);
    const run = before.trim() ? await runCodeAsync(before) : { out: [], error: null };
    return { out: run.out, error: run.error || earlyUseError(early.name, early.line) };
  }

  const out = [];
  const push = (...args) => out.push(args.map((a) => fmt(a)).join(' '));
  const fakeConsole = { log: push, info: push, warn: push, error: push, debug: push };
  const counter = { n: 0 };
  const clock = makeClock();
  let error = null;
  const fail = (e) => {
    if (!error) error = describeError(e, code);
  };

  const fakeFetch = (url, opts) =>
    new Promise((resolve, reject) => {
      const answer = serve(url, opts);
      if (!answer) {
        clock.setTimeout(() => reject(new TypeError('Failed to fetch')), FETCH_MS);
        return;
      }
      clock.setTimeout(() => {
        const { status, data } = answer;
        resolve({
          ok: status >= 200 && status < 300,
          status,
          url: String(url),
          json: () => Promise.resolve(JSON.parse(JSON.stringify(data))),
          text: () => Promise.resolve(JSON.stringify(data)),
        });
      }, answer.ms || FETCH_MS);
    });

  let main;
  try {
    // one header line, so error line numbers match the learner's code
    const fn = new Function('console', '__g', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'fetch', '"use strict";return (async () => {\n' + guardLoops(code) + '\n})()');
    main = fn(fakeConsole, counter, clock.setTimeout, clock.setInterval, clock.clear, clock.clear, fakeFetch);
  } catch (e) {
    return { out, error: describeError(e, code) };
  }
  main.catch(fail);

  try {
    await realWait(0); // lets every promise that is ready run first
    while (!error && clock.pending()) {
      try {
        clock.fireNext();
      } catch (e) {
        fail(e);
        break;
      }
      await realWait(0);
    }
  } catch (e) {
    fail(e);
  }
  return { out, error };
}

const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

const norm = (lines) => lines.map((l) => String(l).replace(/\s+$/g, '')).join('\n').trim();

// Grades a terminal step. Returns { ok, run, kind, message }.
// step.expect: array of expected printed lines. step.rules: [{ test: RegExp, msg }] checked on the code.
// step.any: pass as long as the code runs without error. step.check(out, code): custom, return true or a message.
export function gradeTerminal(step, code) {
  return gradeRun(step, code, runCode(code));
}

// For steps that wait (timers, promises, fetch). Gives back a promise of the same result.
export async function gradeTerminalAsync(step, code) {
  return gradeRun(step, code, await runCodeAsync(code));
}

function gradeRun(step, code, run) {
  if (code.trim() === '') {
    return { ok: false, run, kind: 'empty', message: 'type some code first, then run it.' };
  }
  if (run.error) {
    return { ok: false, run, kind: 'error', message: run.error.hint };
  }

  if (step.expect && norm(run.out) !== norm(step.expect)) {
    const got = run.out.length ? run.out.join('\n') : '(nothing printed)';
    return {
      ok: false,
      run,
      kind: 'output',
      message: `it ran, but the output is different.\nyou printed:\n${got}\nI wanted:\n${step.expect.join('\n')}`,
    };
  }

  if (step.check) {
    const r = step.check(run.out, code);
    if (r !== true) return { ok: false, run, kind: 'rule', message: r || 'not quite what I asked for.' };
  }

  // `rules` look at the code without comments, `rawRules` look at the code exactly as typed.
  const bare = stripComments(code);
  const lists = [
    [step.rules || [], bare],
    [step.rawRules || [], code],
  ];
  for (const [rules, text] of lists) {
    for (const rule of rules) {
      const re = rule.test;
      const passes = re instanceof RegExp ? re.test(text) : text.includes(re);
      if (!passes) return { ok: false, run, kind: 'rule', message: rule.msg };
    }
  }

  if (step.any && run.out.length === 0 && !step.allowSilent) {
    return { ok: false, run, kind: 'output', message: 'it ran, but nothing printed. use console.log to show something.' };
  }

  return { ok: true, run, kind: 'ok', message: '' };
}

// Splits code into colored tokens for display.
const KEYWORDS = new Set([
  'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'of', 'in', 'new',
  'true', 'false', 'null', 'undefined', 'break', 'continue', 'switch', 'case', 'typeof',
  'class', 'extends', 'super', 'this', 'static', 'try', 'catch', 'finally', 'throw', 'async', 'await',
  'instanceof', 'import', 'export', 'default',
]);

export function tokenize(line) {
  const tokens = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|(.)/g;
  let m;
  let prevDot = false;
  while ((m = re.exec(line)) !== null) {
    if (m[1]) tokens.push({ t: m[1], k: 'comment' });
    else if (m[2]) tokens.push({ t: m[2], k: 'string' });
    else if (m[3]) tokens.push({ t: m[3], k: 'number' });
    else if (m[4]) {
      let k = 'plain';
      if (KEYWORDS.has(m[4])) k = 'keyword';
      else if (prevDot || m[4] === 'console') k = 'method';
      tokens.push({ t: m[4], k });
    } else if (m[5]) tokens.push({ t: m[5], k: 'plain' });
    else tokens.push({ t: m[6], k: /[(){}\[\];,.]/.test(m[6]) ? 'punct' : 'plain' });
    prevDot = !!m[6] && m[6] === '.';
    if (m[5]) prevDot = false;
  }
  return tokens;
}
