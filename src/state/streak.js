// Streak rules and streak freezes, kept apart from the rest of the progress code so chests and badges can use them.
//
// A streak counts the days in a row you finished a lesson. A streak freeze covers one missed day: when you come
// back after missing N whole days and you hold N freezes or more, the freezes are used up and the streak goes on.
// With fewer freezes than missed days the streak is gone and the freezes stay in your pocket.

export const FREEZE_PRICE = 400; // gems
export const MAX_FREEZES = 2; // you can hold this many at once

const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
export const yesterdayKey = (d = new Date()) => dayKey(addDays(d, -1));

// noon, so a daylight saving jump never moves a day
const parseKey = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);

// What the streak looks like right now, given how many days have gone by since the last lesson.
// Pure: it does not change anything, it only says what would happen.
// Returns { streak, freezes, frozen, lastDay, changed }. `frozen` is every day a freeze saved.
export function settle(p, now = new Date()) {
  const keep = { streak: p.streak, freezes: p.freezes, frozen: p.frozen, lastDay: p.lastDay, changed: false };
  if (!p.lastDay) return { ...keep, streak: 0, changed: p.streak !== 0 };
  if (p.lastDay === dayKey(now) || p.lastDay === yesterdayKey(now)) return keep;

  const missed = daysBetween(p.lastDay, dayKey(now)) - 1; // whole days with no lesson in between
  if (missed < 0) return keep; // the phone clock went backwards
  if (p.streak > 0 && missed <= p.freezes) {
    const saved = Array.from({ length: missed }, (_, i) => dayKey(addDays(parseKey(p.lastDay), i + 1)));
    return { streak: p.streak, freezes: p.freezes - missed, frozen: [...p.frozen, ...saved].slice(-120), lastDay: yesterdayKey(now), changed: true };
  }
  return { ...keep, streak: 0, changed: p.streak !== 0 };
}

// the same progress with the streak settled
export function settled(p, now = new Date()) {
  const s = settle(p, now);
  return s.changed ? { ...p, streak: s.streak, freezes: s.freezes, frozen: s.frozen, lastDay: s.lastDay } : p;
}
