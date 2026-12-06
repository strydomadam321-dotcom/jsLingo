// A lesson is worth about 6 to 14 XP, so level 2 comes after roughly 3 lessons and level 4 after about 20.
export const levelFor = (xp) => Math.floor(Math.sqrt(xp / 30)) + 1;
export const xpAtLevel = (level) => 30 * (level - 1) * (level - 1);
