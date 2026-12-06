// Generates the little 8-bit sound effects in assets/sounds. Run: node tools/gen-sounds.js
const fs = require('fs');
const path = require('path');
const SR = 22050;

function note(freq, ms, { vol = 0.35, slideTo = null, wave = 'square' } = {}) {
  const n = Math.floor((SR * ms) / 1000);
  const out = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = slideTo ? freq + (slideTo - freq) * t : freq;
    phase += (2 * Math.PI * f) / SR;
    let s = wave === 'square' ? (Math.sin(phase) >= 0 ? 1 : -1) : Math.sin(phase);
    const env = Math.min(1, i / 120) * Math.pow(1 - t, 0.6);
    out[i] = s * vol * env;
  }
  return out;
}

function join(parts) {
  const total = parts.reduce((a, p) => a + p.length, 0);
  const out = new Float32Array(total);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

function wav(samples) {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) buf.writeInt16LE(Math.max(-1, Math.min(1, samples[i])) * 32767, 44 + i * 2);
  return buf;
}

const sounds = {
  tap: note(880, 45, { vol: 0.22 }),
  correct: join([note(660, 80), note(990, 160)]),
  wrong: join([note(240, 110, { slideTo: 190 }), note(170, 170, { slideTo: 120 })]),
  complete: join([note(523, 110), note(659, 110), note(784, 110), note(1047, 300)]),
  levelup: join([note(392, 100), note(523, 100), note(659, 100), note(784, 100), note(1047, 100), note(1319, 380)]),
  run: join([note(520, 50, { vol: 0.2 }), note(780, 70, { vol: 0.2 })]),
};

const dir = path.join(__dirname, '..', 'assets', 'sounds');
fs.mkdirSync(dir, { recursive: true });
for (const [name, data] of Object.entries(sounds)) fs.writeFileSync(path.join(dir, name + '.wav'), wav(data));
console.log('wrote', Object.keys(sounds).join(', '));
