import { bug, fix, lesson, mc, predict, say, term } from './dsl';

// The final test at the end of every unit: a quick starter round, then build one whole thing from scratch
// using everything learned so far. One sitting, 10 minutes, one hint per task, not a lot of hand holding.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${

const TEST = { parts: 1, test: true, limit: 600 };
const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };

// ---------------------------------------------------------------------------------------------
// UNIT 1: a business card
const CARD1 = `// business card\nconsole.log("==========")\nconsole.log("Cody Bot")`;
const CARD2 = `${CARD1}\nconsole.log("junior developer")\nconsole.log("==========")`;
const CARD3 = `// business card\nconsole.log("==========")\nconsole.log("Cody Bot")\nconsole.log("junior developer")\nconsole.log('likes: pizza, code')\nconsole.log("==========")`;
const CARD4 = `// business card\nconsole.log("==========")\nconsole.log("Cody Bot")\nconsole.log("junior developer")\n// console.log('likes: pizza, code')\nconsole.log("==========") // card done`;
const BAR = `==========`;

export const final1 = lesson(
  'u1l10',
  'Final test: business card',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. first a quick round, then you build a whole business card from scratch.`, `no step by step this time. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`// console.log("a")\nconsole.log("b")\n// console.log("c")`, `b`, `both a and c are comments, so only b runs.`, OUT),
    bug(`one of these lines will not run. which one?`, [`console.log("one")`, `console.log('two')`, `console.log("three')`, `console.log("four")`], 2, `line 3 opens with a double quote and closes with a single quote. they have to match.`),
    mc(`why does ~console.log(hello)~ crash?`, `without quotes the computer looks for a thing called hello`, [`console.log cannot show words`, `hello is a reserved word`, `the brackets are in the wrong place`], `text needs quotes. without them the computer thinks hello is a name it should already know.`),
    predict(`console.log("1 + 1")\nconsole.log("done")`, [`1 + 1`, `done`], `inside quotes it's just text, so no math happens.`, LINES),
    fix(`two things are wrong. fix both so it shows ~hi~ then ~there~`, `consol.log("hi")\nconsole.log("there"`, {
      expect: [`hi`, `there`],
      solution: `console.log("hi")\nconsole.log("there")`,
      hints: [`one typo in a word, one missing bracket.`],
    }),
    mc(`you press a key and the letter shows up on the screen. what is the screen doing?`, `output`, [`input`, `processing`, `storing`], `the keyboard is input. the screen shows the result, so it's output.`),
    say([`warm up done. now build the card. when it's finished it prints a frame with a name and a job inside.`], { mood: 'think' }),
    term(`start the card. a comment on the first line (anything you want), then a line of ten ~=~ signs, then ~Cody Bot~`, {
      expect: [BAR, `Cody Bot`],
      rawRules: [{ test: /^\s*\/\/.+/, msg: `the very first line should be a comment starting with //` }],
      solution: CARD1,
      hints: [`each line of output is its own console.log.`],
      lines: 7,
    }),
    term(`add the line ~junior developer~, then close the card with another line of ten ~=~ signs`, {
      starter: `${CARD1}\n`,
      expect: [BAR, `Cody Bot`, `junior developer`, BAR],
      solution: CARD2,
      hints: [`the output follows the order of your lines.`],
      lines: 9,
    }),
    term(`add the line ~likes: pizza, code~ just above the closing line of ~=~. use single quotes for this one`, {
      starter: `${CARD2}\n`,
      expect: [BAR, `Cody Bot`, `junior developer`, `likes: pizza, code`, BAR],
      rules: [{ test: /console\.log\(\s*'likes: pizza, code'\s*\)/, msg: `use single quotes: console.log('likes: pizza, code')` }],
      solution: CARD3,
      hints: [`it has to sit between the job line and the last ===== line.`],
      lines: 10,
    }),
    term(`your boss drops the likes line, but you might want it back. switch it off without deleting it. then put a comment on the same line as the last console.log`, {
      starter: `${CARD3}\n`,
      expect: [BAR, `Cody Bot`, `junior developer`, BAR],
      rawRules: [
        { test: /\/\/\s*console\.log\('likes: pizza, code'\)/, msg: `comment the likes line out: put // in front of it.` },
        { test: /console\.log\("={10}"\)\s*\/\/[^\n]+\s*$/, msg: `the last line should end with a comment after the console.log, like // done` },
      ],
      solution: CARD4,
      hints: [`// in front switches a line off. // after the code adds a note.`],
      lines: 10,
    }),
    say([`business card done. that's unit 1 end to end: lines, text, quotes, comments and fixing your own typos.`, `next up: numbers and math.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 2: a pizza bill splitter (no variables yet, so everything is written out)
const BILL1 = `console.log("total: " + (3 * 11.5 + 4))`;
const BILL2 = `${BILL1}\nconsole.log("each pays: " + Math.ceil((3 * 11.5 + 4) / 4))`;
const BILL3 = `${BILL2}\nconsole.log("left over: " + (4 * 10 - (3 * 11.5 + 4)))`;
const BILL4 = `${BILL3}\nconsole.log("slices left: " + 10 % 4)`;

export const final2 = lesson(
  'u2l10',
  'Final test: pizza bill',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes. quick round first, then you build a pizza bill splitter.`, `the order of operations and quotes will try to trick you. read slowly.`], { mood: 'excited' }),
    predict(`console.log(2 + 3 * 4)`, `14`, `multiply first: 3 * 4 is 12, then 2 + 12.`, OUT),
    predict(`console.log((2 + 3) * 4)`, `20`, `brackets first: 5, then 5 * 4.`, OUT),
    predict(`console.log("3" + 4 + 5)`, `345`, `the first one is text, so everything after gets glued on as text.`, OUT),
    predict(`console.log(17 % 5 + Math.floor(7.9))`, `9`, `17 % 5 is 2, Math.floor(7.9) is 7, and 2 + 7 is 9.`, OUT),
    predict(`console.log(typeof ("5" + 5))`, `string`, `text plus a number glues into text, and typeof says string.`, OUT),
    mc(`which one gives ~3~?`, `Math.ceil(2.1)`, [`Math.floor(2.9)`, `Math.round(2.4)`, `Math.max(1, 2)`], `ceil always goes up: 2.1 becomes 3. the others all give 2.`, { mono: true }),
    say([`warm up done. the job: 3 pizzas at 11.5 each plus 4 delivery, split between 4 friends. build it up line by line.`], { mood: 'think' }),
    term(`show ~total: 38.5~. work the total out in the code (3 pizzas at 11.5 plus 4 delivery) and glue it onto the text`, {
      expect: [`total: 38.5`],
      rules: [
        { test: /3\s*\*\s*11\.5/, msg: `let the code do the math: 3 * 11.5` },
        { test: /\(/, msg: `the math has to finish before it gets glued onto the text. brackets help.` },
      ],
      solution: BILL1,
      hints: [`"total: " + (the math in brackets)`],
      lines: 4,
    }),
    term(`add a line ~each pays: 10~. the total split between 4 friends, rounded up to a whole number`, {
      starter: `${BILL1}\n`,
      expect: [`total: 38.5`, `each pays: 10`],
      rules: [
        { test: /Math\.ceil/, msg: `round up with Math.ceil` },
        { test: /\/\s*4/, msg: `split between 4 friends by dividing by 4` },
      ],
      solution: BILL2,
      hints: [`the whole total goes in brackets, divided by 4, inside Math.ceil.`],
      lines: 6,
    }),
    term(`add a line ~left over: 1.5~. everyone pays the rounded amount, so how much extra is collected?`, {
      starter: `${BILL2}\n`,
      expect: [`total: 38.5`, `each pays: 10`, `left over: 1.5`],
      rules: [{ test: /\b4\s*\*\s*(10|Math\.ceil)/, msg: `4 friends each paying 10 is 4 * 10` }],
      solution: BILL3,
      hints: [`money collected minus the real total.`],
      lines: 7,
    }),
    term(`last line: ~slices left: 2~. the pizzas have 10 slices left to share between 4 friends. use the remainder trick`, {
      starter: `${BILL3}\n`,
      expect: [`total: 38.5`, `each pays: 10`, `left over: 1.5`, `slices left: 2`],
      rules: [{ test: /10\s*%\s*4/, msg: `the remainder of 10 shared by 4 is 10 % 4` }],
      solution: BILL4,
      hints: [`% gives what's left after dividing.`],
      lines: 8,
    }),
    say([`bill split. that's unit 2 end to end: the math, rounding, order of operations and text glue.`, `next up: variables.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 3: a player stat sheet
const STAT1 = `const name = "Cody"\nlet hp = 100\nlet coins = 0\nconsole.log(\`\${name}: \${hp} hp, \${coins} coins\`)`;
const STAT2 = `${STAT1}\ncoins += 15\nhp -= 30\nconsole.log(\`\${name}: \${hp} hp, \${coins} coins\`)`;
const STAT3 = `${STAT2}\nhp = Math.min(hp + 50, 100)\nconsole.log(\`\${name}: \${hp} hp, \${coins} coins\`)`;
const STAT4 = `${STAT3}\ncoins *= 2\nconsole.log(\`coins doubled: \${coins}\`)`;

export const final3 = lesson(
  'u3l11',
  'Final test: player stats',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes. quick round, then you build a player stat sheet that changes as the game goes on.`, `it pulls from units 2 and 3, so keep your math tools handy.`], { mood: 'excited' }),
    predict(`let x = 2\nx = x * 5\nx += 1\nconsole.log(x)`, `11`, `2 times 5 is 10, then += 1 makes 11.`, OUT),
    bug(`this crashes. which line?`, [`const lives = 3`, `let score = 0`, `lives = lives - 1`, `console.log(lives)`], 2, `lives is a const, so line 3 can't change it.`),
    mc(`which is the best variable name?`, `playerScore`, [`player score`, `1score`, `player-score`], `no spaces, no starting with a number, no dashes. camelCase is the usual style.`),
    predict(`let hp = 80\nconsole.log(\`hp: \${hp - 25}\`)`, `hp: 55`, `the math happens inside the curly brackets: 80 - 25 is 55.`, OUT),
    predict(`let a = 4\nlet b = a * 2\na = 1\nconsole.log(a + b)`, `9`, `b was set to 8 when a was 4. changing a later doesn't change b. so 1 + 8.`, OUT),
    fix(`this should show ~8~ but shows 5. fix it`, `let coins = 5\ncoins + 3\nconsole.log(coins)`, {
      expect: [`8`],
      rules: [{ test: /coins\s*(\+=\s*3|=\s*coins\s*\+\s*3)/, msg: `an addition on its own line throws the answer away. store it back: coins += 3` }],
      solution: `let coins = 5\ncoins += 3\nconsole.log(coins)`,
      hints: [`the answer of coins + 3 isn't being saved anywhere.`],
    }),
    say([`warm up done. build the stat sheet. it starts at full health and changes four times.`], { mood: 'think' }),
    term(`make a const ~name~ holding ~Cody~, a let ~hp~ holding ~100~ and a let ~coins~ holding ~0~. show them in one sentence: ~Cody: 100 hp, 0 coins~ (a template string)`, {
      expect: [`Cody: 100 hp, 0 coins`],
      rules: [
        { test: /const\s+name\s*=\s*["']Cody["']/, msg: `name never changes, so make it a const holding "Cody".` },
        { test: /let\s+hp\s*=\s*100/, msg: `hp changes, so use let hp = 100` },
        { test: /let\s+coins\s*=\s*0/, msg: `coins changes, so use let coins = 0` },
        { test: /`[^`]*\$\{\s*name\s*\}[^`]*\$\{\s*hp\s*\}[^`]*\$\{\s*coins\s*\}[^`]*`/, msg: `use backticks with \${name}, \${hp} and \${coins} inside.` },
      ],
      solution: STAT1,
      hints: [`const for the one that never changes, let for the rest.`],
      lines: 6,
    }),
    term(`cody finds 15 coins and takes 30 damage. update the variables with shortcuts (leave the starting values alone), then show the sentence again`, {
      starter: `${STAT1}\n`,
      expect: [`Cody: 100 hp, 0 coins`, `Cody: 70 hp, 15 coins`],
      rules: [
        { test: /coins\s*\+=\s*15/, msg: `add the coins with a shortcut: coins += 15` },
        { test: /hp\s*-=\s*30/, msg: `take the damage with a shortcut: hp -= 30` },
      ],
      solution: STAT2,
      hints: [`+= and -= change a variable in place.`],
      lines: 9,
    }),
    term(`a potion heals 50 hp, but hp can never go above 100. use a math tool to cap it, then show the sentence a third time`, {
      starter: `${STAT2}\n`,
      expect: [`Cody: 100 hp, 0 coins`, `Cody: 70 hp, 15 coins`, `Cody: 100 hp, 15 coins`],
      rules: [{ test: /hp\s*=\s*Math\.min\(/, msg: `store the smaller of (hp + 50) and 100 back into hp: hp = Math.min(...)` }],
      solution: STAT3,
      hints: [`Math.min picks the smaller number.`],
      lines: 11,
    }),
    term(`a shop doubles your coins. use a shortcut, then show ~coins doubled: 30~`, {
      starter: `${STAT3}\n`,
      expect: [`Cody: 100 hp, 0 coins`, `Cody: 70 hp, 15 coins`, `Cody: 100 hp, 15 coins`, `coins doubled: 30`],
      rules: [{ test: /coins\s*\*=\s*2/, msg: `double it with a shortcut: coins *= 2` }],
      solution: STAT4,
      hints: [`*= multiplies in place.`],
      lines: 13,
    }),
    say([`stat sheet done. that's unit 3 end to end: variables, const, shortcuts, template strings, and a math tool from unit 2.`, `next up: decisions.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 4: a ticket machine
const TICKET1 = `let age = 16\nlet isStudent = true\nlet price = 12\nconsole.log(\`price: \${price}\`)`;
const TICKET2 = `let age = 16\nlet isStudent = true\nlet price = 12\nif (age < 13) {\n  price = 6\n} else if (isStudent || age >= 65) {\n  price = 9\n}\nconsole.log(\`price: \${price}\`)`;
const TICKET3_BAD = `let age = 65\nlet isStudent = false\nlet price = 12\nif (age < 13) {\n  price = 6\n} else if (isStudent || age > 65) {\n  price = 9\n}\nconsole.log(\`price: \${price}\`)`;
const TICKET3 = TICKET3_BAD.replace('age > 65', 'age >= 65');
const TICKET4 = `${TICKET3}\nlet tickets = 4\nlet total = price * tickets\nif (tickets >= 4) {\n  total -= 5\n}\nconsole.log(\`total for \${tickets}: \${total}\`)`;

export const final4 = lesson(
  'u4l11',
  'Final test: ticket machine',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes. a quick round with some ai code in it, then you build a ticket machine that works out what everyone pays.`, `edges are where it breaks. watch them.`], { mood: 'excited' }),
    predict(`let age = 13\nif (age < 13) {\n  console.log("child")\n} else if (age <= 17) {\n  console.log("teen")\n} else {\n  console.log("adult")\n}`, `teen`, `13 is not under 13, but it is 17 or less, so teen.`, { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` }),
    predict(`console.log(!(3 > 2) || 5 === "5")`, `false`, `!(true) is false. 5 === "5" is false because one is text. false or false is false.`, OUT),
    fix(`the ai says "non members pay 12" but this prints 8. fix the real bug so it prints ~12~`, `let isMember = false\nlet price = 12\nif (isMember = true) {\n  price = 8\n}\nconsole.log(price)`, {
      expect: [`12`],
      rules: [{ test: /if\s*\(\s*isMember\s*(===\s*true\s*)?\)/, msg: `one = stores a value instead of asking a question. use if (isMember) or ===.` }],
      solution: `let isMember = false\nlet price = 12\nif (isMember) {\n  price = 8\n}\nconsole.log(price)`,
      hints: [`look closely at the question inside the brackets.`],
    }),
    bug(`the ai says "entry is free for anyone 60 or older". which line breaks that?`, [`let age = 60`, `if (age > 60) {`, `  console.log("free")`, `}`], 1, `age > 60 leaves out 60 itself. it should be age >= 60.`),
    mc(`you check grades in an else if chain: 50 and up, 70 and up, 90 and up. which must come first?`, `the 90 check`, [`the 50 check`, `the 70 check`, `it doesn't matter`], `the first true check wins, so the strictest goes first or the others swallow everything.`),
    predict(`let total = 0\ntotal += 8\ntotal += 8 * 2\nconsole.log(\`total: \${total}\`)`, `total: 24`, `8, then 8 * 2 is 16 added on, so 24.`, OUT),
    say([`warm up done. build the ticket machine. kids pay 6, students and 65+ pay 9, everyone else pays 12.`], { mood: 'think' }),
    term(`make ~age~ hold ~16~, ~isStudent~ hold ~true~ and ~price~ hold ~12~. then show ~price: 12~ with a template string`, {
      expect: [`price: 12`],
      rules: [
        { test: /let\s+age\s*=\s*16/, msg: `let age = 16` },
        { test: /let\s+isStudent\s*=\s*true/, msg: `let isStudent = true` },
        { test: /let\s+price\s*=\s*12/, msg: `let price = 12` },
        { test: /`[^`]*\$\{\s*price\s*\}[^`]*`/, msg: `use backticks with \${price} inside.` },
      ],
      solution: TICKET1,
      hints: [`three variables, then one console.log with backticks.`],
      lines: 6,
    }),
    term(`add the pricing rules above the show line: under 13 pays 6, otherwise students or anyone 65 and over pay 9. everyone else keeps 12. it should now show ~price: 9~`, {
      starter: `${TICKET1}\n`,
      expect: [`price: 9`],
      rules: [
        { test: /if\s*\(\s*age\s*<\s*13\s*\)/, msg: `start with: if (age < 13) {` },
        { test: /else\s+if/, msg: `use else if for the second rule.` },
        { test: /isStudent\s*\|\|\s*age\s*>=\s*65|age\s*>=\s*65\s*\|\|\s*isStudent/, msg: `students OR 65 and over: isStudent || age >= 65` },
      ],
      solution: TICKET2,
      hints: [`the show line stays at the bottom. the rules go above it.`],
      lines: 11,
    }),
    fix(`a 65 year old who isn't a student should pay 9, but the ai's version charges 12. fix it`, TICKET3_BAD, {
      expect: [`price: 9`],
      rules: [{ test: /age\s*>=\s*65/, msg: `65 counts as 65 and over. use >= instead of >.` }],
      solution: TICKET3,
      hints: [`test the exact edge: age 65.`],
    }),
    term(`groups: add ~tickets~ holding ~4~ and a ~total~ of price times tickets. groups of 4 or more get 5 off the total. show ~total for 4: 31~ after the price line`, {
      starter: `${TICKET3}\n`,
      expect: [`price: 9`, `total for 4: 31`],
      rules: [
        { test: /let\s+tickets\s*=\s*4/, msg: `let tickets = 4` },
        { test: /tickets\s*>=\s*4/, msg: `the discount is for 4 or more: if (tickets >= 4)` },
        { test: /-=\s*5|-\s*5/, msg: `take 5 off the total.` },
      ],
      solution: TICKET4,
      hints: [`total = price * tickets, then an if for the discount.`],
      lines: 16,
    }),
    say([`ticket machine done. that's unit 4 end to end: variables, math, comparisons, else if, and / or, and ai code you can read and fix.`, `next up: functions.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 5: a bill splitter built from small functions
const SPLIT1 = `function tip(bill, pct) {\n  return bill * pct / 100\n}`;
const SPLIT2 = `${SPLIT1}\nfunction total(bill, pct) {\n  return bill + tip(bill, pct)\n}`;
const SPLIT3 = `${SPLIT2}\nfunction split(amount, people) {\n  return amount / people\n}`;
const SPLIT4 = `${SPLIT3}\nfunction receipt(bill, pct, people) {\n  console.log("bill: " + bill)\n  console.log("tip: " + tip(bill, pct))\n  console.log("total: " + total(bill, pct))\n  console.log("each: " + split(total(bill, pct), people))\n}\nreceipt(80, 15, 4)`;

export const final5 = lesson(
  'u5l12',
  'Final test: bill splitter',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a bill splitter out of small functions.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`function f(a, b) {\n  return a - b\n}\nconsole.log(f(10, 4))`, `6`, `a is 10, b is 4, and it returns 10 minus 4.`, OUT),
    mc(`a function has no ~return~. what does calling it give back?`, `undefined`, [`0`, `an empty string`, `an error`], `no return means no value comes back. that shows up as undefined.`),
    predict(`let n = 3\nfunction show() {\n  let n = 8\n  console.log(n)\n}\nshow()\nconsole.log(n)`, [`8`, `3`], `the function has its own n. the outside n stays 3.`, LINES),
    bug(`one line makes this crash. which one?`, [`function add(a, b) {`, `  return a + b`, `}`, `console.log(add(2, 3)`], 3, `the last line is missing its closing round bracket.`),
    fix(`it should show ~12~ but shows ~undefined~. fix it`, `const area = (w, h) => {\n  w * h\n}\nconsole.log(area(3, 4))`, {
      expect: [`12`],
      solution: `const area = (w, h) => {\n  return w * h\n}\nconsole.log(area(3, 4))`,
      hints: [`curly brackets on an arrow need an explicit return.`],
    }),
    mc(`~function greet(name)~ and then ~greet("Mia")~. which one is the argument?`, `"Mia"`, [`name`, `greet`, `function`], `the argument is the value you hand over in the call. name is the parameter.`, { mono: true }),
    say([`warm up done. now build a bill splitter from four small functions, one task at a time.`], { mood: 'think' }),
    term(`write a function ~tip~ that takes ~bill~ and ~pct~ and returns bill times pct divided by 100. show ~tip(80, 15)~`, {
      expect: [`12`],
      rules: [{ test: /function\s+tip\s*\(\s*bill\s*,\s*pct\s*\)/, msg: `start with: function tip(bill, pct) {` }],
      solution: `${SPLIT1}\nconsole.log(tip(80, 15))`,
      hints: [`return bill * pct / 100`],
      lines: 7,
    }),
    term(`add a function ~total~ that takes ~bill~ and ~pct~ and returns the bill plus the tip (use your tip function). show ~total(80, 15)~`, {
      starter: `${SPLIT1}\n`,
      expect: [`92`],
      rules: [
        { test: /function\s+total\s*\(\s*bill\s*,\s*pct\s*\)/, msg: `add: function total(bill, pct) {` },
        { test: /tip\(\s*bill\s*,\s*pct\s*\)/, msg: `reuse your helper inside: tip(bill, pct)` },
      ],
      solution: `${SPLIT2}\nconsole.log(total(80, 15))`,
      hints: [`return bill + tip(bill, pct)`],
      lines: 11,
    }),
    term(`add a function ~split~ that takes ~amount~ and ~people~ and returns what each person pays. show ~split(total(80, 15), 4)~`, {
      starter: `${SPLIT2}\n`,
      expect: [`23`],
      rules: [{ test: /function\s+split\s*\(\s*amount\s*,\s*people\s*\)/, msg: `add: function split(amount, people) {` }],
      solution: `${SPLIT3}\nconsole.log(split(total(80, 15), 4))`,
      hints: [`return amount / people`],
      lines: 14,
    }),
    term(`add a function ~receipt~ with ~bill~, ~pct~ and ~people~ that shows four lines: ~bill: 80~, ~tip: 12~, ~total: 92~, ~each: 23~. build every number with your functions. call ~receipt(80, 15, 4)~`, {
      starter: `${SPLIT3}\n`,
      expect: [`bill: 80`, `tip: 12`, `total: 92`, `each: 23`],
      rules: [
        { test: /function\s+receipt\s*\(\s*bill\s*,\s*pct\s*,\s*people\s*\)/, msg: `add: function receipt(bill, pct, people) {` },
        { test: /split\(/, msg: `use split for the last line.` },
      ],
      solution: SPLIT4,
      hints: [`four console.log lines, each joining a label with a call, like "tip: " + tip(bill, pct)`],
      lines: 20,
    }),
    say([`bill splitter done. four small functions, each doing one job, working together. that's unit 5 end to end.`, `next up: arrays and loops.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 6: a score board built from arrays, loops and small functions
const BOARD1 = `function total(scores) {\n  let sum = 0\n  for (const s of scores) {\n    sum = sum + s\n  }\n  return sum\n}`;
const BOARD2 = `${BOARD1}\nfunction average(scores) {\n  return total(scores) / scores.length\n}`;
const BOARD3 = `${BOARD2}\nfunction best(scores) {\n  let top = scores[0]\n  for (const s of scores) {\n    if (s > top) {\n      top = s\n    }\n  }\n  return top\n}`;
const BOARD4 = `${BOARD3}\nfunction passed(scores) {\n  return scores.filter((s) => s >= 60)\n}`;
const BOARD5 = `${BOARD4}\nfunction report(scores) {\n  console.log("scores: " + scores.length)\n  console.log("total: " + total(scores))\n  console.log("average: " + average(scores))\n  console.log("best: " + best(scores))\n  console.log("passed: " + passed(scores).length)\n}\nreport([70, 85, 90, 55])`;

export const final6 = lesson(
  'u6l13',
  'Final test: score board',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a score board out of arrays, loops and small functions.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`let a = [10, 20, 30]\nconsole.log(a[0] + a[2])`, `40`, `index 0 is 10 and index 2 is 30. 10 plus 30 is 40.`, OUT),
    mc(`an array has 6 items. what is the index of the last one?`, `5`, [`6`, `7`, `4`], `indexes start at 0, so six items end at index 5.`),
    predict(`let a = [1, 2]\na.push(3)\na.push(4)\nconsole.log(a.length)`, `4`, `two items plus two pushes is four.`, OUT),
    predict(`for (let i = 2; i < 5; i++) {\n  console.log(i)\n}`, [`2`, `3`, `4`], `it starts at 2 and stops before 5.`, LINES),
    bug(`this should show every item. which line makes it miss the last one?`, [`let a = [4, 5, 6]`, `for (let i = 0; i < a.length - 1; i++) {`, `  console.log(a[i])`, `}`], 1, `the - 1 stops the loop one round early.`),
    fix(`it should show ~[ 2, 4, 6 ]~ but shows ~[ 1, 2, 3 ]~. fix it`, `let nums = [1, 2, 3]\nconsole.log(nums.filter((n) => n * 2))`, {
      expect: [`[ 2, 4, 6 ]`],
      solution: `let nums = [1, 2, 3]\nconsole.log(nums.map((n) => n * 2))`,
      hints: [`filter keeps items. you want to change every item.`],
    }),
    say([`warm up done. now build a score board from small functions, one task at a time.`], { mood: 'think' }),
    term(`write a function ~total~ that takes ~scores~ and returns their sum. use a loop. show ~total([70, 85, 90, 55])~`, {
      expect: [`300`],
      rules: [
        { test: /function\s+total\s*\(\s*scores\s*\)/, msg: `start with: function total(scores) {` },
        { test: /for\s*\(/, msg: `use a loop to add them up.` },
      ],
      solution: `${BOARD1}\nconsole.log(total([70, 85, 90, 55]))`,
      hints: [`let sum = 0, loop over scores, return sum.`],
      lines: 11,
    }),
    term(`add a function ~average~ that takes ~scores~ and returns the average (use your total function). show ~average([70, 85, 90, 55])~`, {
      starter: `${BOARD1}\n`,
      expect: [`75`],
      rules: [
        { test: /function\s+average\s*\(\s*scores\s*\)/, msg: `add: function average(scores) {` },
        { test: /total\(\s*scores\s*\)/, msg: `reuse your helper inside: total(scores)` },
      ],
      solution: `${BOARD2}\nconsole.log(average([70, 85, 90, 55]))`,
      hints: [`return total(scores) / scores.length`],
      lines: 14,
    }),
    term(`add a function ~best~ that returns the biggest score. show ~best([70, 85, 90, 55])~`, {
      starter: `${BOARD2}\n`,
      expect: [`90`],
      rules: [{ test: /function\s+best\s*\(\s*scores\s*\)/, msg: `add: function best(scores) {` }],
      solution: `${BOARD3}\nconsole.log(best([70, 85, 90, 55]))`,
      hints: [`start with scores[0], and replace it when you meet a bigger one.`],
      lines: 22,
    }),
    term(`add a function ~passed~ that returns only the scores that are ~60~ or more. show ~passed([70, 85, 90, 55])~`, {
      starter: `${BOARD3}\n`,
      expect: [`[ 70, 85, 90 ]`],
      rules: [{ test: /function\s+passed\s*\(\s*scores\s*\)/, msg: `add: function passed(scores) {` }],
      solution: `${BOARD4}\nconsole.log(passed([70, 85, 90, 55]))`,
      hints: [`return scores.filter((s) => s >= 60)`],
      lines: 26,
    }),
    term(`add a function ~report~ that takes ~scores~ and shows five lines: ~scores: 4~, ~total: 300~, ~average: 75~, ~best: 90~, ~passed: 3~. build every number with your functions. call ~report([70, 85, 90, 55])~`, {
      starter: `${BOARD4}\n`,
      expect: [`scores: 4`, `total: 300`, `average: 75`, `best: 90`, `passed: 3`],
      rules: [
        { test: /function\s+report\s*\(\s*scores\s*\)/, msg: `add: function report(scores) {` },
        { test: /passed\(\s*scores\s*\)\.length/, msg: `count the passed ones with passed(scores).length` },
      ],
      solution: BOARD5,
      hints: [`five console.log lines, each joining a label with a call, like "best: " + best(scores)`],
      lines: 34,
    }),
    say([`score board done. arrays hold the data, loops walk it, small functions do one job each. that's unit 6 end to end.`, `next up: objects.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 7: an inventory built from objects, lists and small functions
const STOCK = `let items = [\n  { name: "pen", price: 3, qty: 5 },\n  { name: "book", price: 12, qty: 2 },\n  { name: "bag", price: 20, qty: 1 },\n]`;
const INV1 = `function itemTotal(item) {\n  return item.price * item.qty\n}`;
const INV2 = `${INV1}\nfunction inventoryValue(list) {\n  let sum = 0\n  for (const it of list) {\n    sum = sum + itemTotal(it)\n  }\n  return sum\n}`;
const INV3 = `${INV2}\nfunction lowStock(list) {\n  return list.filter((it) => it.qty < 3).map((it) => it.name)\n}`;
const INV4 = `${INV3}\nfunction restock(item, amount) {\n  return { ...item, qty: item.qty + amount }\n}`;
const INV5 = `${INV4}\nfunction report(list) {\n  console.log("items: " + list.length)\n  console.log("value: " + inventoryValue(list))\n  console.log("low: " + lowStock(list).join(", "))\n}\nreport(items)`;

export const final7 = lesson(
  'u7l13',
  'Final test: inventory',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a shop inventory out of objects, lists and small functions.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`let p = { name: "Ana", age: 30 }\np.age = p.age + 1\nconsole.log(p.age)`, `31`, `the property is replaced with 30 plus 1.`, OUT),
    mc(`~let o = { a: 1 }~. what does ~o.b~ give?`, `undefined`, [`0`, `an error`, `null`], `a property that is not there gives undefined, not an error.`, { mono: true }),
    predict(`let list = [{ n: 2 }, { n: 5 }]\nconsole.log(list[1].n + list[0].n)`, `7`, `5 plus 2 is 7.`, OUT),
    predict(`let a = { x: 1 }\nlet b = a\nb.x = 9\nconsole.log(a.x)`, `9`, `b is the same object as a, not a copy.`, OUT),
    bug(`this crashes. which line is wrong?`, [`let o = { a: 1, b: 2 }`, `for (const k of o) {`, `  console.log(k)`, `}`], 1, `of is for arrays. a plain object needs for...in.`),
    fix(`it should show ~Rome~ but shows ~undefined~. fix it`, `let u = { name: "Mia", address: { city: "Rome" } }\nconsole.log(u.city)`, {
      expect: [`Rome`],
      solution: `let u = { name: "Mia", address: { city: "Rome" } }\nconsole.log(u.address.city)`,
      hints: [`the city lives inside address.`],
    }),
    say([`warm up done. now build an inventory from small functions, one task at a time. every item is an object with a name, a price and a qty.`], { mood: 'think' }),
    term(`write a function ~itemTotal~ that takes an ~item~ and returns its price times its qty. show ~itemTotal({ name: "pen", price: 3, qty: 5 })~`, {
      expect: [`15`],
      rules: [{ test: /function\s+itemTotal\s*\(\s*item\s*\)/, msg: `start with: function itemTotal(item) {` }],
      solution: `${INV1}\nconsole.log(itemTotal({ name: "pen", price: 3, qty: 5 }))`,
      hints: [`return item.price * item.qty`],
      lines: 6,
    }),
    term(`add a function ~inventoryValue~ that takes a ~list~ of items and returns the sum of every item's total (use itemTotal). show ~inventoryValue(items)~`, {
      starter: `${INV1}\n${STOCK}\n`,
      expect: [`59`],
      rules: [{ test: /function\s+inventoryValue\s*\(\s*list\s*\)/, msg: `add: function inventoryValue(list) {` }, { test: /itemTotal\(\s*\w+\s*\)/, msg: `reuse your helper inside: itemTotal(it)` }],
      solution: `${INV2}\n${STOCK}\nconsole.log(inventoryValue(items))`,
      hints: [`loop over the list, add itemTotal(it) to a running total.`],
      lines: 22,
    }),
    term(`add a function ~lowStock~ that takes a ~list~ and returns an array of the names of items with a qty under ~3~. show ~lowStock(items)~`, {
      starter: `${INV2}\n${STOCK}\n`,
      expect: [`[ 'book', 'bag' ]`],
      rules: [{ test: /function\s+lowStock\s*\(\s*list\s*\)/, msg: `add: function lowStock(list) {` }],
      solution: `${INV3}\n${STOCK}\nconsole.log(lowStock(items))`,
      hints: [`list.filter((it) => it.qty < 3).map((it) => it.name)`],
      lines: 26,
    }),
    term(`add a function ~restock~ that takes an ~item~ and an ~amount~ and returns a new copy of the item with the qty raised. the original must stay the same. show ~restock(items[0], 10).qty~ and then ~items[0].qty~`, {
      starter: `${INV3}\n${STOCK}\n`,
      expect: [`15`, `5`],
      rules: [{ test: /function\s+restock\s*\(\s*item\s*,\s*amount\s*\)/, msg: `add: function restock(item, amount) {` }, { test: /\.\.\.\s*item/, msg: `copy the item with the spread: { ...item, qty: ... }` }],
      solution: `${INV4}\n${STOCK}\nconsole.log(restock(items[0], 10).qty)\nconsole.log(items[0].qty)`,
      hints: [`return { ...item, qty: item.qty + amount }`],
      lines: 30,
    }),
    term(`add a function ~report~ that takes a ~list~ and shows three lines: ~items: 3~, ~value: 59~ and ~low: book, bag~. build every part with your functions. call ~report(items)~`, {
      starter: `${INV4}\n${STOCK}\n`,
      expect: [`items: 3`, `value: 59`, `low: book, bag`],
      rules: [{ test: /function\s+report\s*\(\s*list\s*\)/, msg: `add: function report(list) {` }, { test: /lowStock\(\s*list\s*\)\.join\(/, msg: `join the low stock names with join(", ")` }],
      solution: `${INV5.replace('report(items)', '')}${STOCK}\nreport(items)`,
      hints: [`three console.log lines, like "value: " + inventoryValue(list), and lowStock(list).join(", ") for the last.`],
      lines: 34,
    }),
    say([`inventory done. objects hold the facts, a list holds the objects, small functions do one job each. that's unit 7 end to end.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 8: a sign up form that checks its input and never crashes
const SIGN1 = `function checkName(name) {\n  if (name === "") {\n    throw new Error("name is empty")\n  }\n  return name\n}`;
const SIGN2 = `${SIGN1}\nfunction checkAge(text) {\n  let age = Number(text)\n  if (text === "" || Number.isNaN(age)) {\n    throw new Error("age must be a number")\n  }\n  if (age < 13) {\n    throw new Error("too young")\n  }\n  return age\n}`;
const SIGN3 = `${SIGN2}\nfunction signUp(name, ageText) {\n  let n = checkName(name)\n  let a = checkAge(ageText)\n  return "welcome, " + n + " (" + a + ")"\n}`;
const SIGN4 = `${SIGN3}\nfunction safeSignUp(name, ageText) {\n  try {\n    return signUp(name, ageText)\n  } catch (e) {\n    return "error: " + e.message\n  }\n}`;
const SIGN5 = `${SIGN4}\nfunction check(label, got, want) {\n  console.log(label + ": " + (got === want ? "pass" : "fail"))\n}\ncheck("good", safeSignUp("Ana", "16"), "welcome, Ana (16)")\ncheck("empty name", safeSignUp("", "16"), "error: name is empty")\ncheck("young", safeSignUp("Bo", "9"), "error: too young")`;

export const final8 = lesson(
  'u8l13',
  'Final test: sign up form',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a sign up form that checks everything and never crashes.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    mc(`~console.log(scor)~ crashes and says ~scor is not defined~. which error is it?`, `ReferenceError`, [`SyntaxError`, `TypeError`, `RangeError`], `a name the computer has never heard of is a ReferenceError.`, { mono: true }),
    predict(`try {\n  console.log("a")\n  throw new Error("x")\n} catch (e) {\n  console.log("b")\n} finally {\n  console.log("c")\n}`, [`a`, `b`, `c`], `a runs, the throw jumps to catch (b), and finally (c) always runs.`, LINES),
    predict(`try {\n  throw new Error("nope")\n} catch (e) {\n  console.log(e.message)\n}`, `nope`, `e.message is the text you gave the error.`, OUT),
    predict(`let n = 0\nconsole.log(n ?? 9)\nconsole.log(n || 9)`, [`0`, `9`], `?? only replaces missing values. || also replaces 0.`, LINES),
    bug(`this loop reads one spot past the end. which line is wrong?`, [`let list = [1, 2, 3]`, `for (let i = 0; i <= list.length; i++) {`, `  console.log(list[i])`, `}`], 1, `the last index is length - 1, so the loop must use < not <=.`),
    fix(`it should show ~caught~ but crashes. fix it`, `try {\n  JSON.parse("{")\n}\nconsole.log("caught")`, {
      expect: [`caught`],
      solution: `try {\n  JSON.parse("{")\n} catch (e) {\n  console.log("caught")\n}`,
      hints: [`a try needs a catch right after it.`],
    }),
    say([`warm up done. now build a sign up form from small functions. every check throws a clear error, and one safe function catches them all.`], { mood: 'think' }),
    term(`write ~checkName(name)~. if the name is an empty text throw ~new Error("name is empty")~, otherwise return the name. show ~checkName("Ana")~`, {
      expect: [`Ana`],
      rules: [{ test: /function\s+checkName\s*\(\s*name\s*\)/, msg: `start with: function checkName(name) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw for the bad case.` }],
      solution: `${SIGN1}\nconsole.log(checkName("Ana"))`,
      hints: [`if (name === "") { throw new Error("name is empty") } return name`],
      lines: 9,
    }),
    term(`add ~checkAge(text)~. turn the text into a number. if the text is empty or not a number throw ~new Error("age must be a number")~. if the age is under ~13~ throw ~new Error("too young")~. otherwise return the age. show ~checkAge("16")~`, {
      starter: `${SIGN1}\n`,
      expect: [`16`],
      rules: [{ test: /function\s+checkAge\s*\(\s*text\s*\)/, msg: `add: function checkAge(text) {` }, { test: /Number\.isNaN|isNaN/, msg: `check the number with Number.isNaN(...)` }, { test: /too young/, msg: `throw the "too young" error for ages under 13.` }],
      solution: `${SIGN2}\nconsole.log(checkAge("16"))`,
      hints: [`let age = Number(text), then two ifs that throw, then return age.`],
      lines: 20,
    }),
    term(`add ~signUp(name, ageText)~ that checks both with your functions and returns ~"welcome, " + name + " (" + age + ")"~. show ~signUp("Ana", "16")~`, {
      starter: `${SIGN2}\n`,
      expect: [`welcome, Ana (16)`],
      rules: [{ test: /function\s+signUp\s*\(\s*name\s*,\s*ageText\s*\)/, msg: `add: function signUp(name, ageText) {` }, { test: /checkName\(/, msg: `reuse checkName inside.` }, { test: /checkAge\(/, msg: `reuse checkAge inside.` }],
      solution: `${SIGN3}\nconsole.log(signUp("Ana", "16"))`,
      hints: [`let n = checkName(name), let a = checkAge(ageText), then build the text.`],
      lines: 26,
    }),
    term(`add ~safeSignUp(name, ageText)~ that returns ~signUp(name, ageText)~, but if anything throws returns ~"error: "~ plus the message. show ~safeSignUp("", "16")~ and ~safeSignUp("Bo", "9")~`, {
      starter: `${SIGN3}\n`,
      expect: [`error: name is empty`, `error: too young`],
      rules: [{ test: /function\s+safeSignUp\s*\(\s*name\s*,\s*ageText\s*\)/, msg: `add: function safeSignUp(name, ageText) {` }, { test: /try\s*\{/, msg: `use try and catch.` }],
      solution: `${SIGN4}\nconsole.log(safeSignUp("", "16"))\nconsole.log(safeSignUp("Bo", "9"))`,
      hints: [`try { return signUp(name, ageText) } catch (e) { return "error: " + e.message }`],
      lines: 34,
    }),
    term(`add a small ~check(label, got, want)~ helper that shows ~label: pass~ or ~label: fail~. then test ~safeSignUp~ three times: ~"good"~ with ("Ana", "16"), ~"empty name"~ with ("", "16") and ~"young"~ with ("Bo", "9"). all three should pass`, {
      starter: `${SIGN4}\n`,
      expect: [`good: pass`, `empty name: pass`, `young: pass`],
      rules: [{ test: /function\s+check\s*\(\s*label\s*,\s*got\s*,\s*want\s*\)/, msg: `add: function check(label, got, want) {` }, { test: /safeSignUp\(/, msg: `test safeSignUp, not signUp.` }],
      solution: SIGN5,
      hints: [`check("good", safeSignUp("Ana", "16"), "welcome, Ana (16)")`, `the want for the other two is the exact error text, like "error: too young".`],
      lines: 40,
    }),
    say([`sign up form done. small checks that throw clear errors, one function that catches them, and tests that prove it works. that's unit 8 end to end.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 9: a small library built from classes
const LIB1 = `class Book {\n  constructor(title, author) {\n    this.title = title\n    this.author = author\n    this.out = false\n  }\n  describe() {\n    return this.title + " by " + this.author\n  }\n}`;
const LIB2 = `${LIB1}\nclass EBook extends Book {\n  constructor(title, author, mb) {\n    super(title, author)\n    this.mb = mb\n  }\n  describe() {\n    return super.describe() + " (" + this.mb + " mb)"\n  }\n}`;
const LIB3 = `${LIB2}\nclass Library {\n  constructor() {\n    this.books = []\n  }\n  add(book) {\n    this.books.push(book)\n    return this\n  }\n  get available() {\n    return this.books.filter((b) => !b.out).length\n  }\n}`;
const LIB4 = `${LIB2}\nclass Library {\n  constructor() {\n    this.books = []\n  }\n  add(book) {\n    this.books.push(book)\n    return this\n  }\n  checkout(title) {\n    let book = this.books.find((b) => b.title === title)\n    if (!book) {\n      throw new Error("no such book")\n    }\n    if (book.out) {\n      throw new Error("already out")\n    }\n    book.out = true\n    return book\n  }\n  get available() {\n    return this.books.filter((b) => !b.out).length\n  }\n}`;
const LIB_SETUP = `let lib = new Library()\nlib.add(new Book("Dune", "Herbert")).add(new EBook("Emma", "Austen", 3))`;

export const final9 = lesson(
  'u9l13',
  'Final test: library',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a small library out of classes that extend each other and work together.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return "I am " + this.name\n  }\n}\nlet a = new Dog("Rex")\nlet b = new Dog("Mia")\nconsole.log(b.who())`, `I am Mia`, `b is the object left of the dot, so this is b.`, OUT),
    predict(`class A {\n  hi() {\n    return "a"\n  }\n}\nclass B extends A {\n  hi() {\n    return super.hi() + "b"\n  }\n}\nconsole.log(new B().hi())`, `ab`, `B asks A first, then adds its own letter.`, OUT),
    mc(`~class Dog extends Animal~. what does ~super(name)~ inside Dog's constructor do?`, `runs the parent's constructor`, [`makes the dog bigger`, `copies the object`, `deletes the parent`], `the parent gets to set up its part first.`),
    mc(`~app.js~ says ~import { Book } from "./book.js"~ but it fails. what is the most likely cause?`, `book.js never exported Book`, [`the class has no methods`, `the file is too short`, `app.js needs a constructor`], `a file only shares what it exports.`),
    bug(`this should run but crashes. which line is wrong?`, [`class Animal {`, `  constructor(name) { this.name = name }`, `}`, `class Cat extends Animal {`, `  constructor(name) {`, `    this.mood = "calm"`, `    super(name)`, `  }`, `}`], 5, `super(name) must run before anything touches this.`),
    fix(`it should show ~12~ but crashes. fix it`, `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area())`, {
      expect: [`12`],
      solution: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area)`,
      hints: [`a getter is read without brackets.`],
    }),
    say([`warm up done. now build a library. a Book, an EBook that extends it, and a Library that holds them and lends them out.`], { mood: 'think' }),
    term(`write a class ~Book~ with a ~title~, an ~author~ and ~out~ set to ~false~. add ~describe()~ returning ~title + " by " + author~. show ~new Book("Dune", "Herbert").describe()~`, {
      expect: [`Dune by Herbert`],
      rules: [{ test: /class\s+Book\s*\{/, msg: `start with: class Book {` }, { test: /describe\s*\(\s*\)\s*\{/, msg: `add a method: describe() {` }, { test: /this\.out\s*=\s*false/, msg: `start every book with this.out = false` }],
      solution: `${LIB1}\nconsole.log(new Book("Dune", "Herbert").describe())`,
      hints: [`the constructor stores title, author and out. describe() joins title and author with " by ".`],
      lines: 14,
    }),
    term(`add ~EBook extends Book~ with an extra ~mb~. its ~describe()~ keeps the parent's text and adds ~" (3 mb)"~ style on the end, like ~Dune by Herbert (3 mb)~. show ~new EBook("Dune", "Herbert", 3).describe()~`, {
      starter: `${LIB1}\n`,
      expect: [`Dune by Herbert (3 mb)`],
      rules: [{ test: /class\s+EBook\s+extends\s+Book/, msg: `add: class EBook extends Book {` }, { test: /super\(\s*title\s*,\s*author\s*\)/, msg: `call super(title, author) first.` }, { test: /super\.describe\(\s*\)/, msg: `reuse the parent text with super.describe()` }],
      solution: `${LIB2}\nconsole.log(new EBook("Dune", "Herbert", 3).describe())`,
      hints: [`constructor(title, author, mb) { super(title, author); this.mb = mb } and describe() returns super.describe() + " (" + this.mb + " mb)".`],
      lines: 28,
    }),
    term(`add a class ~Library~ with a ~books~ list, a method ~add(book)~ that pushes the book and returns ~this~, and a getter ~available~ counting the books that are not out. add two books by chaining and show ~available~`, {
      starter: `${LIB2}\n`,
      expect: [`2`],
      rules: [{ test: /class\s+Library\s*\{/, msg: `add: class Library {` }, { test: /add\s*\(\s*book\s*\)\s*\{/, msg: `add a method: add(book) {` }, { test: /get\s+available\s*\(\s*\)/, msg: `add a getter: get available() {` }],
      solution: `${LIB3}\n${LIB_SETUP}\nconsole.log(lib.available)`,
      hints: [`filter the books on !b.out and count them with .length.`],
      lines: 40,
    }),
    term(`add ~checkout(title)~ to ~Library~. it finds the book by title. if there is none throw ~new Error("no such book")~. if it is already out throw ~new Error("already out")~. otherwise set it out and return it. checkout ~"Dune"~ and show ~available~. then try ~"Dune"~ again and ~"Zed"~, showing each error message`, {
      starter: `${LIB3}\n${LIB_SETUP}\n`,
      expect: [`1`, `already out`, `no such book`],
      rules: [{ test: /checkout\s*\(\s*title\s*\)\s*\{/, msg: `add a method: checkout(title) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw an Error for the two bad cases.` }],
      solution: `${LIB4}\n${LIB_SETUP}\nlib.checkout("Dune")\nconsole.log(lib.available)\ntry {\n  lib.checkout("Dune")\n} catch (e) {\n  console.log(e.message)\n}\ntry {\n  lib.checkout("Zed")\n} catch (e) {\n  console.log(e.message)\n}`,
      hints: [`let book = this.books.find((b) => b.title === title), then check !book, then book.out.`],
      lines: 50,
    }),
    say([`library done. a class for the thing, a child class for a special version, and a class that manages them all with errors for the bad cases. that's unit 9 end to end.`], { mood: 'excited' }),
  ],
  TEST
);

// ---------------------------------------------------------------------------------------------
// UNIT 10: a team directory that talks to the (pretend) server
const API_URL = `https://api.jslingo.dev`;
const T1 = `const API = "${API_URL}"\nasync function getJson(url) {\n  let res = await fetch(url)\n  if (!res.ok) {\n    throw new Error("request failed: " + res.status)\n  }\n  return res.json()\n}`;
const T2 = `${T1}\nasync function names(base) {\n  let users = await getJson(base + "/users")\n  return users.map((u) => u.name).join(", ")\n}`;
const T3 = `${T2}\nasync function addUser(name, age) {\n  let res = await fetch(API + "/users", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ name: name, age: age })\n  })\n  if (!res.ok) {\n    throw new Error("could not add: " + res.status)\n  }\n  return res.json()\n}`;
const T4 = `${T3}\nasync function summary(base) {\n  let results = await Promise.all([getJson(base + "/weather"), names(base)])\n  return results[0].city + " " + results[0].temp + " | " + results[1]\n}`;
const T5 = `${T4}\nasync function safeSummary(base) {\n  try {\n    return await summary(base)\n  } catch (e) {\n    return "offline"\n  }\n}`;

export const final10 = lesson(
  'u10l13',
  'Final test: team directory',
  '10 minutes, build the whole thing',
  [
    say([`final test. 10 minutes on the clock. a quick round first, then you build a small team directory that loads, adds and summarises people from the server, and survives a dead connection.`, `no step by step. read the goal and write it yourself.`], { mood: 'excited' }),
    predict(`setTimeout(() => console.log("late"), 300)\nsetTimeout(() => console.log("early"), 100)\nconsole.log("now")`, [`now`, `early`, `late`], `now first, then the timers in order of time.`, LINES),
    predict(`Promise.resolve(2)\n  .then((n) => n + 3)\n  .then((n) => n * 2)\n  .then((n) => console.log(n))`, `10`, `2 plus 3 is 5, doubled is 10.`, OUT),
    predict(`async function main() {\n  console.log("a")\n  await Promise.resolve()\n  console.log("b")\n}\nmain()\nconsole.log("c")`, [`a`, `c`, `b`], `main pauses at the await, so c prints before b.`, LINES),
    mc(`~fetch~ gets a 500 back. what happens?`, `no error is thrown, res.ok is false`, [`fetch throws at once`, `the program stops`, `it retries by itself`], `any answer counts as an answer. you check res.ok yourself.`),
    bug(`the name shows as undefined. which line is the cause?`, [`async function main() {`, `  let res = await fetch("${API_URL}/users/1")`, `  let user = res.json()`, `  console.log(user.name)`, `}`], 2, `res.json() is a promise and needs an await.`),
    fix(`it should show ~7~ but shows ~undefined~. fix it`, `Promise.resolve(3)\n  .then((n) => {\n    n + 4\n  })\n  .then((n) => console.log(n))`, {
      expect: [`7`],
      solution: `Promise.resolve(3)\n  .then((n) => {\n    return n + 4\n  })\n  .then((n) => console.log(n))`,
      hints: [`a function with curly brackets needs an explicit return.`],
    }),
    say([`warm up done. now build the directory, one function at a time. the server address is saved in ~API~.`], { mood: 'think' }),
    term(`write ~getJson(url)~. it fetches the url, throws ~new Error("request failed: " + res.status)~ when ~res.ok~ is false, and otherwise returns the json. show the ~name~ of ~API + "/users/2"~`, {
      starter: `const API = "${API_URL}"\n`,
      expect: [`Bo`],
      rules: [{ test: /async\s+function\s+getJson\s*\(\s*url\s*\)/, msg: `add: async function getJson(url) {` }, { test: /res\.ok/, msg: `check res.ok` }],
      solution: `${T1}\nlet u = await getJson(API + "/users/2")\nconsole.log(u.name)`,
      hints: [`fetch it, check res.ok and throw, then return res.json().`],
      lines: 14,
    }),
    term(`add ~names(base)~: it loads ~base + "/users"~ with ~getJson~ and returns every name joined with ~", "~. show ~await names(API)~`, {
      starter: `${T1}\n`,
      expect: [`Ann, Bo, Cy`],
      rules: [{ test: /async\s+function\s+names\s*\(\s*base\s*\)/, msg: `add: async function names(base) {` }, { test: /\.join\(/, msg: `join the names with join(", ")` }],
      solution: `${T2}\nconsole.log(await names(API))`,
      hints: [`users.map((u) => u.name).join(", ")`],
      lines: 20,
    }),
    term(`add ~addUser(name, age)~: it posts the new user as json to ~API + "/users"~, throws ~new Error("could not add: " + res.status)~ if it fails, and returns the user from the server. show ~user.name~ and ~user.id~ for ~addUser("Dee", 22)~ as ~Dee #4~`, {
      starter: `${T2}\n`,
      expect: [`Dee #4`],
      rules: [{ test: /async\s+function\s+addUser\s*\(\s*name\s*,\s*age\s*\)/, msg: `add: async function addUser(name, age) {` }, { test: /method\s*:\s*["']POST["']/, msg: `set method: "POST"` }, { test: /JSON\.stringify\(/, msg: `turn the body into text with JSON.stringify(...)` }],
      solution: `${T3}\nlet user = await addUser("Dee", 22)\nconsole.log(user.name + " #" + user.id)`,
      hints: [`fetch(API + "/users", { method: "POST", headers: ..., body: JSON.stringify({ name: name, age: age }) })`],
      lines: 30,
    }),
    term(`add ~summary(base)~. load ~base + "/weather"~ and ~names(base)~ together with ~Promise.all~, and return text like ~Rome 21 | Ann, Bo, Cy~. show ~await summary(API)~`, {
      starter: `${T3}\n`,
      expect: [`Rome 21 | Ann, Bo, Cy`],
      rules: [{ test: /async\s+function\s+summary\s*\(\s*base\s*\)/, msg: `add: async function summary(base) {` }, { test: /Promise\.all\(/, msg: `load both together with Promise.all([...])` }],
      solution: `${T4}\nconsole.log(await summary(API))`,
      hints: [`let results = await Promise.all([...]), then results[0].city, results[0].temp and results[1].`],
      lines: 40,
    }),
    term(`add ~safeSummary(base)~ that returns ~await summary(base)~, but returns ~"offline"~ if anything fails. show ~await safeSummary(API)~ and then ~await safeSummary("https://nowhere.example")~`, {
      starter: `${T4}\n`,
      expect: [`Rome 21 | Ann, Bo, Cy`, `offline`],
      rules: [{ test: /async\s+function\s+safeSummary\s*\(\s*base\s*\)/, msg: `add: async function safeSummary(base) {` }, { test: /try\s*\{/, msg: `use try and catch.` }],
      solution: `${T5}\nconsole.log(await safeSummary(API))\nconsole.log(await safeSummary("https://nowhere.example"))`,
      hints: [`try { return await summary(base) } catch (e) { return "offline" }`],
      lines: 46,
    }),
    say([`directory done. a helper that checks every answer, small functions that each do one job, work started together, and a fallback for when the network dies. that's unit 10 end to end.`], { mood: 'excited' }),
  ],
  TEST
);
