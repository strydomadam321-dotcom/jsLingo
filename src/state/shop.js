// What Cody can wear. Prices are in gems. rarity: common (no tag), rare, epic or legendary.
// Rare things can also drop out of chests on the learn path.
export const SHOP = {
  color: [
    { id: 'mint', price: 0 },
    { id: 'cyan', price: 30 },
    { id: 'orange', price: 30 },
    { id: 'purple', price: 40 },
    { id: 'pink', price: 40 },
    { id: 'ruby', price: 250, rarity: 'rare' },
    { id: 'gold', price: 300, rarity: 'rare' },
    { id: 'obsidian', price: 600, rarity: 'epic' },
    { id: 'prism', price: 1200, rarity: 'legendary' },
  ],
  hat: [
    { id: 'none', price: 0 },
    { id: 'cap', price: 25 },
    { id: 'party', price: 25 },
    { id: 'headphones', price: 40 },
    { id: 'shades', price: 40 },
    { id: 'wizard', price: 60 },
    { id: 'crown', price: 80 },
    { id: 'cat', price: 150, rarity: 'rare' },
    { id: 'pirate', price: 180, rarity: 'rare' },
    { id: 'halo', price: 250, rarity: 'rare' },
    { id: 'astro', price: 300, rarity: 'rare' },
    { id: 'flame', price: 450, rarity: 'epic' },
    { id: 'storm', price: 600, rarity: 'epic' },
    { id: 'laser', price: 700, rarity: 'epic' },
    { id: 'galaxy', price: 1000, rarity: 'legendary' },
    { id: 'dragon', price: 1500, rarity: 'legendary' },
    { id: 'aurora', price: 2000, rarity: 'legendary' },
  ],
};

export const RARITY = {
  common: { label: 'common', color: '#8d98b5' },
  rare: { label: 'rare', color: '#4cc9f0' },
  epic: { label: 'epic', color: '#b794f6' },
  legendary: { label: 'legendary', color: '#ffd23f' },
};
