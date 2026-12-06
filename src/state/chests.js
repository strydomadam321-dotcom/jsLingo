// Treasure chests on the learn path. A chest sits beside a lesson and opens once that lesson is done.
// Most of the time it holds gems. Now and then it holds something rare for Cody to wear, or a streak freeze.
import { SHOP } from './shop';
import { MAX_FREEZES } from './streak';

// freeze: the chance of a streak freeze (never when you already hold the most). loot: the chance of something to wear.
export const TIERS = {
  bronze: { name: 'bronze chest', gems: [5, 15], freeze: 0.05, loot: 0.15, odds: { rare: 70, epic: 28, legendary: 2 } },
  silver: { name: 'silver chest', gems: [15, 35], freeze: 0.1, loot: 0.15, odds: { rare: 50, epic: 42, legendary: 8 } },
  gold: { name: 'gold chest', gems: [30, 70], freeze: 0.15, loot: 0.15, odds: { rare: 30, epic: 50, legendary: 20 } },
};

// Which chest sits beside a lesson: bronze by the third lesson of a unit, silver by the seventh,
// and gold by the final test. Mixed reviews and everything else have none.
export function chestFor(lesson, index) {
  if (lesson.test) return 'gold';
  if (lesson.mixed) return null;
  return index === 2 ? 'bronze' : index === 6 ? 'silver' : null;
}

const between = ([lo, hi], rand) => lo + Math.floor(Math.pow(rand(), 1.4) * (hi - lo + 1));

// Everything a chest could hand out that the learner does not have yet.
function lootPool(owned) {
  const pool = [];
  Object.keys(SHOP).forEach((kind) => {
    SHOP[kind].forEach((item) => {
      if (item.rarity && item.rarity !== 'common' && !owned[kind].includes(item.id)) pool.push({ kind, id: item.id, rarity: item.rarity });
    });
  });
  return pool;
}

// Decides what is inside. Returns { type: 'gems', gems }, { type: 'item', kind, id, rarity } or { type: 'freeze' }.
// `held` is how many streak freezes you hold now. `rand` is injectable so it can be tested.
export function rollChest(tier, owned, rand = Math.random, held = MAX_FREEZES) {
  const t = TIERS[tier];
  if (held < MAX_FREEZES && rand() < t.freeze) return { type: 'freeze' };
  if (rand() < t.loot) {
    const pool = lootPool(owned);
    if (pool.length) {
      // pick a rarity by the chest's odds, falling back to whatever is left
      const rarities = Object.keys(t.odds).filter((r) => pool.some((it) => it.rarity === r));
      const total = rarities.reduce((n, r) => n + t.odds[r], 0);
      let roll = rand() * total;
      let rarity = rarities[0];
      for (const r of rarities) {
        roll -= t.odds[r];
        if (roll < 0) {
          rarity = r;
          break;
        }
      }
      const options = pool.filter((it) => it.rarity === rarity);
      const pick = options[Math.floor(rand() * options.length)];
      return { type: 'item', kind: pick.kind, id: pick.id, rarity };
    }
  }
  return { type: 'gems', gems: between(t.gems, rand) };
}
