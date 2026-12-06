export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Cody's reactions. Casual, short, not trying too hard.
export const VOICE = {
  correct: [
    'yep, that is it.',
    'clean. you got it.',
    'exactly right.',
    'ayy, correct.',
    'no notes. that works.',
    'okay you are actually getting this.',
    'bet. that is right.',
    'there it is.',
    'easy for you.',
  ],
  wrong: [
    'nah, not that one.',
    'close, but no.',
    'oof, not quite.',
    'hmm, nope. here is why:',
    'that one trips everybody up at first.',
    'not this time, but that is fine.',
  ],
  retry: [
    'not yet. look at it again.',
    'almost. something is off.',
    'nope, try again.',
    'it did not work. read what it says.',
  ],
};
