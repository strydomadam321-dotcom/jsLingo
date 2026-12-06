import { unit1 } from './unit1';
import { unit2 } from './unit2';
import { unit3 } from './unit3';
import { unit4 } from './unit4';
import { unit5 } from './unit5';
import { unit6 } from './unit6';
import { unit7 } from './unit7';
import { unit8 } from './unit8';
import { unit9 } from './unit9';
import { unit10 } from './unit10';
import { final1, final2, final3, final4, final5, final6, final7, final8, final9, final10 } from './finals';
import { chestFor } from '../state/chests';
import { say } from './dsl';

// every unit ends with a final test: a quick starter round, then building one whole thing
const withTest = (unit, test) => ({ ...unit, lessons: [...unit.lessons, test] });

// One path made of units. A unit is a topic with its own color and icon, and it holds lessons.
// Lessons unlock one after another across the whole path: finish one to open the next.
// To add content: write a unit file, then add it to this list. A unit with `soon: true` has no
// lessons yet and shows up as a preview card.
export const soonUnit = (n, name, blurb, color, dark, icon) => ({ id: `u${n}`, title: `Unit ${n}`, subtitle: name, blurb, color, dark, icon, soon: true, lessons: [] });

export const units = [
  withTest(unit1, final1),
  withTest(unit2, final2),
  withTest(unit3, final3),
  withTest(unit4, final4),
  withTest(unit5, final5),
  withTest(unit6, final6),
  withTest(unit7, final7),
  withTest(unit8, final8),
  withTest(unit9, final9),
  withTest(unit10, final10),
];

// Give every step a stable id like "u1l3:5" so mistakes can be saved and replayed.
const stepIndex = {};
export const allLessons = [];

// The first lesson of every unit after the first mixes questions from all the units before it,
// so older ideas keep coming back. It picks evenly across everything already learned.
const QUICK = new Set(['choice', 'predict', 'blocks', 'bug']);
function mixedReview(before, unit) {
  const pool = [];
  before.forEach((u) =>
    u.lessons.forEach((l) => {
      if (!l.test) l.steps.forEach((st) => QUICK.has(st.type) && pool.push(st));
    })
  );
  const count = 10;
  const picked = Array.from({ length: count }, (_, k) => {
    // `from` remembers the lesson a question came from, so a miss here still counts against that topic
    const { id: from, ...step } = pool[Math.floor(((k + 0.5) * pool.length) / count)];
    return { ...step, from };
  });
  return {
    id: `${unit.id}r`,
    title: 'Mixed review',
    blurb: 'a mix from everything so far',
    mixed: true,
    parts: 1,
    limit: 300,
    steps: [
      say([`before new stuff, a mix of questions from the units so far. old ideas stick when they come back.`, `ten questions. no new rules, just what you already know.`], { mood: 'think' }),
      ...picked,
      say([`review done. the new unit starts now.`], { mood: 'happy' }),
    ],
  };
}

units.forEach((unit, ui) => {
  if (ui > 0 && !unit.soon) unit.lessons.unshift(mixedReview(units.slice(0, ui).filter((u) => !u.soon), unit));
  unit.lessons.forEach((lesson, i) => {
    lesson.steps = lesson.steps.map((s, n) => ({ ...s, id: `${lesson.id}:${n}` }));
    lesson.steps.forEach((s) => {
      stepIndex[s.id] = s;
    });
    allLessons.push({ ...lesson, unit, index: allLessons.length, indexInUnit: i, chest: chestFor(lesson, i) });
  });
});

export const getLesson = (id) => allLessons.find((l) => l.id === id);

// Lessons come in one fixed order. A lesson is open when it is the first one, or the one before it is done.
export const isUnlocked = (completed, lessonId) => {
  const meta = getLesson(lessonId);
  if (!meta) return false;
  if (meta.index === 0) return true;
  return !!completed[allLessons[meta.index - 1].id];
};

// The first lesson that is not done yet (the one to do next), or null when everything is done.
export const nextLesson = (completed) => allLessons.find((l) => !completed[l.id]) || null;

export const unitProgress = (unit, completed) => {
  const done = unit.lessons.filter((l) => completed[l.id]).length;
  return { done, total: unit.lessons.length, finished: unit.lessons.length > 0 && done === unit.lessons.length };
};

// A review lesson made from steps the learner got wrong before.
export function makeReview(ids) {
  const steps = ids.map((id) => stepIndex[id]).filter((s) => s && s.type !== 'talk');
  return { id: 'review', title: 'Review', blurb: 'practice your mistakes', steps, review: true };
}

// ---------------------------------------------------------------------------------------------
// Topics. Every normal lesson is one topic. How each one went is saved (progress.topics), so Practice can
// pick the weakest ones and ask about them again.

// The lesson a question belongs to. A question in a mixed review points back at where it came from.
export const topicOf = (stepId) => {
  const step = stepIndex[stepId];
  return String((step && step.from) || stepId).split(':')[0];
};

const isTopic = (id) => {
  const l = getLesson(id);
  return !!l && !l.test && !l.mixed;
};

// Turns one finished run into { lessonId: { right, wrong } } (right = right on the first try).
export function topicResults(clean = [], missed = []) {
  const out = {};
  const add = (ids, key) =>
    ids.forEach((id) => {
      const t = topicOf(id);
      if (!isTopic(t)) return;
      out[t] = out[t] || { right: 0, wrong: 0 };
      out[t][key] += 1;
    });
  add(clean, 'right');
  add(missed, 'wrong');
  return out;
}

// The topics that went worst, trickiest first. A topic needs a few answers before it can count as weak.
export function weakTopics(topics, limit = 3) {
  return Object.entries(topics || {})
    .filter(([id, t]) => isTopic(id) && t.a >= 3)
    .map(([id, t]) => ({ id, lesson: getLesson(id), weak: t.w / (t.a + 2) }))
    .filter((t) => t.weak >= 0.15)
    .sort((a, b) => b.weak - a.weak)
    .slice(0, limit);
}

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// A practice round from the weak topics: questions you missed before come first, then other quick ones,
// taken turn by turn from each topic so no single topic takes over.
export function makeTopicPractice(topicIds, mistakeIds = [], count = 10) {
  const missed = new Set(mistakeIds);
  const lists = topicIds.map((id) => {
    const quick = getLesson(id).steps.filter((s) => QUICK.has(s.type));
    return [...shuffle(quick.filter((s) => missed.has(s.id))), ...shuffle(quick.filter((s) => !missed.has(s.id)))];
  });
  const steps = [];
  for (let round = 0; steps.length < count && lists.some((l) => l.length > round); round += 1) {
    lists.forEach((l) => {
      if (l[round] && steps.length < count) steps.push(l[round]);
    });
  }
  return { id: 'weak', title: 'Weak spots', blurb: 'your trickiest topics', steps, review: true };
}

export const countInteractive = (lesson) => lesson.steps.filter((s) => s.type !== 'talk').length;

// A lesson is played in 1 to 4 parts so each sitting stays short. Longer lessons get more parts.
// A lesson can force its own number with a "parts" field.
export const partsOf = (lesson) => {
  if (lesson.parts) return lesson.parts;
  const n = countInteractive(lesson);
  return n <= 8 ? 1 : n <= 15 ? 2 : n <= 22 ? 3 : 4;
};

// The steps of one part. The questions are shared out evenly; explanations stay with the question after them.
export function partSteps(lesson, part) {
  const parts = partsOf(lesson);
  if (parts === 1) return lesson.steps;
  const quota = Math.ceil(countInteractive(lesson) / parts);
  const chunks = [[]];
  let asked = 0;
  lesson.steps.forEach((s) => {
    chunks[chunks.length - 1].push(s);
    if (s.type !== 'talk') {
      asked += 1;
      if (asked % quota === 0 && chunks.length < parts) chunks.push([]);
    }
  });
  return chunks[Math.min(part, chunks.length - 1)];
}

