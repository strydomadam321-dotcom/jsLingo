// Prints how many parts each lesson is split into (dev helper). Usage: node tools/parts.js
const path = require('path');
const os = require('os');
const fs = require('fs');
const { buildSync } = require('esbuild');
const entry = path.join(os.tmpdir(), 'jslingo-parts-entry.js');
const out = path.join(os.tmpdir(), 'jslingo-parts-bundle.cjs');
fs.writeFileSync(entry, `export * from ${JSON.stringify(path.join(__dirname, '../src/content/index.js').split(path.sep).join('/'))};`);
buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error' });
const { allLessons, partsOf, partSteps, countInteractive } = require(out);
for (const l of allLessons) {
  const sizes = Array.from({ length: partsOf(l) }, (_, i) => partSteps(l, i).filter((s) => s.type !== 'talk').length);
  console.log(l.id.padEnd(7), String(countInteractive(l)).padStart(2), 'questions ->', partsOf(l), 'parts', JSON.stringify(sizes), l.title);
}
