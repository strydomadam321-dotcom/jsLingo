// Runs every lesson through the real grader to catch wrong solutions and bad expected outputs.
// Usage: npm run check
const path = require('path');
const fs = require('fs');
const os = require('os');
const { buildSync } = require('esbuild');

const root = path.join(__dirname, '..');
const outFile = path.join(os.tmpdir(), 'jslingo-check-bundle.cjs');

// bundle the content and the runner together so ES module imports just work
const entry = path.join(os.tmpdir(), 'jslingo-check-entry.js');
fs.writeFileSync(
  entry,
  `export * from ${JSON.stringify(path.join(root, 'src/content/index.js').replace(/\\/g, '/'))};\nexport * from ${JSON.stringify(path.join(root, 'src/runner.js').replace(/\\/g, '/'))};`
);
buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: outFile, logLevel: 'error' });
const { allLessons, runCode, runCodeAsync, gradeTerminal, gradeTerminalAsync, usesAsync } = require(outFile);

// code that waits (timers, promises, fetch) has to be run the async way
const runAny = (code) => (usesAsync(code) ? runCodeAsync(code) : Promise.resolve(runCode(code)));
const gradeAny = (step, code) => (step.async || usesAsync(code) ? gradeTerminalAsync(step, code) : Promise.resolve(gradeTerminal(step, code)));

let problems = 0;
let warnings = 0;
let steps = 0;
const fail = (id, msg) => {
  problems += 1;
  console.log(`FAIL  ${id}  ${msg}`);
};
const warn = (id, msg) => {
  warnings += 1;
  console.log(`warn  ${id}  ${msg}`);
};
const joinOut = (o) => o.join('\n').trim();

async function main() {
const seen = new Set();
for (const lesson of allLessons) {
  if (seen.has(lesson.id)) fail(lesson.id, 'duplicate lesson id');
  seen.add(lesson.id);

  for (const s of lesson.steps) {
    steps += 1;
    const id = s.id;

    if (s.type === 'talk' && s.demo) {
      const r = await runAny(s.demo.code);
      if (s.demo.error) {
        if (!r.error) fail(id, 'demo should error but ran fine');
      } else if (r.error) fail(id, `demo errors: ${r.error.title}`);
      else if (joinOut(r.out) !== joinOut(s.demo.out || [])) fail(id, `demo output mismatch: got ${JSON.stringify(r.out)}`);
    }

    if (s.type === 'terminal') {
      if (!s.solution) fail(id, 'terminal step has no solution');
      else {
        const g = await gradeAny(s, s.solution);
        if (!g.ok) fail(id, `solution does not pass: ${g.message}`);
      }
      if (s.starter && s.expect) {
        const g = await gradeAny(s, s.starter);
        if (g.ok) warn(id, 'starter code already passes');
      }
      if (!s.expect && !s.any && !s.check && !(s.rules && s.rules.length)) warn(id, 'terminal step checks nothing');
    }

    // static: true means the code is only shown (for example several files, which cannot run here)
    if (s.type === 'predict' && !s.static) {
      const r = await runAny(s.code);
      const want = Array.isArray(s.answer) ? s.answer.join('\n') : s.answer;
      if (r.error) fail(id, `predict code errors: ${r.error.title}`);
      else if (joinOut(r.out) !== joinOut([want])) fail(id, `predict answer ${JSON.stringify(want)} but code prints ${JSON.stringify(r.out)}`);
      if (s.options && new Set(s.options).size !== s.options.length) fail(id, 'duplicate options');
    }

    if (s.type === 'choice') {
      if (new Set(s.options).size !== s.options.length) fail(id, 'duplicate options');
      if (s.code && !s.static) {
        const r = await runAny(s.code);
        if (!r.error && s.options.includes(joinOut(r.out)) && joinOut(r.out) !== s.answer) {
          fail(id, `code prints ${JSON.stringify(joinOut(r.out))} but answer is ${JSON.stringify(s.answer)}`);
        }
      }
    }

    if (s.type === 'blocks') {
      if (!s.pieces.length) fail(id, 'no pieces');
      for (const d of s.decoys || []) if (s.pieces.includes(d)) fail(id, `decoy ${d} is also a piece`);
    }

    if (s.type === 'bug') {
      if (s.bugIndex < 0 || s.bugIndex >= s.lines.length) fail(id, 'bugIndex out of range');
    }
  }
}

const lessons = allLessons.length;
console.log(`\nchecked ${lessons} lessons, ${steps} steps. ${problems} problems, ${warnings} warnings.`);
process.exit(problems ? 1 : 0);
}

main();
