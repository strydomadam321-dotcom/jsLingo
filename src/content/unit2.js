import { blocks, bug, lesson, mc, predict, say, term } from './dsl';

// UNIT 2: Numbers and math.

const l1 = lesson('u2l1', 'Numbers', 'numbers do not need quotes', [
  say([`so far we've only shown text. time for numbers.`, `numbers don't need quotes. just write them.`], { mood: 'idle', demo: { code: `console.log(42)`, out: [`42`] } }),
  say([`~42~ is a number. ~"42"~ is text that happens to look like a number. the computer treats them differently, and we'll see why soon.`]),
  term(`show the number ~7~`, { expect: [`7`], solution: `console.log(7)`, hints: [`no quotes this time. console.log(7)`] }),
  mc(`which one is a number, not text?`, `100`, [`"100"`, `'100'`, `"one hundred"`], `a number has no quotes around it.`, { mono: true }),
  say([`decimals work too. use a dot, like ~3.5~.`, `and no commas inside a number: write ~1500~, not ~1,500~.`], { mood: 'think' }),
  predict(`console.log(3.5)`, `3.5`, `decimals use a dot.`, { prompt: `type what shows up in the output` }),
  term(`show the decimal number ~2.5~`, { expect: [`2.5`], solution: `console.log(2.5)`, hints: [`console.log(2.5)`] }),
  say([`negative numbers use a minus sign in front: ~-4~.`]),
  predict(`console.log(-4)`, `-4`, `the minus sign is part of the number.`, { prompt: `type what shows up in the output` }),
  say([`what happens if you put a comma inside the brackets? it separates two different things to show.`], { mood: 'oops' }),
  predict(`console.log(1, 500)`, `1 500`, `the comma split it into two numbers, 1 and 500. console.log shows them side by side with a space.`, { prompt: `what shows up in the output?`, wrongs: [`1500`, `1,500`, `error`] }),
  term(`show the number ~1500~ (one number, no comma)`, { expect: [`1500`], solution: `console.log(1500)`, hints: [`write it as 1500, all together.`] }),
]);

const l2 = lesson('u2l2', 'Add and subtract', 'the + and - signs', [
  say([`the computer is great at math. use ~+~ to add and ~-~ to subtract.`, `watch, it does the math first and then shows you the answer.`], { mood: 'excited', demo: { code: `console.log(2 + 3)`, out: [`5`] } }),
  predict(`console.log(10 + 5)`, `15`, `10 plus 5 is 15.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(10 - 4)`, `6`, `10 minus 4 is 6.`, { prompt: `type what shows up in the output` }),
  mc(`which line shows 3?`, `console.log(1 + 2)`, [`console.log("1 + 2")`, `console.log(1 - 2)`, `console.log(1 2)`], `the first one adds 1 and 2. the second is just text.`, { mono: true }),
  term(`make it show ~9~ by adding two numbers`, {
    expect: [`9`],
    rules: [{ test: /\d+\s*\+\s*\d+/, msg: `add two numbers with a + between them.` }],
    solution: `console.log(4 + 5)`,
    hints: [`any two numbers that add up to 9, like 4 + 5.`],
  }),
  say([`you can chain as many as you want. it goes left to right.`], { code: `console.log(1 + 2 + 3)` }),
  predict(`console.log(1 + 2 + 3)`, `6`, `1 + 2 = 3, then 3 + 3 = 6.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(20 - 5 - 5)`, `10`, `20 - 5 = 15, then 15 - 5 = 10.`, { prompt: `type what shows up in the output` }),
  term(`show the answer to 100 minus 1`, {
    expect: [`99`],
    rules: [{ test: /100\s*-\s*1/, msg: `write the sum as 100 - 1.` }],
    solution: `console.log(100 - 1)`,
    hints: [`console.log(100 - 1)`],
  }),
  mc(`what does ~console.log("2 + 2")~ show?`, `2 + 2`, [`4`, `22`, `error`], `in quotes it's just text. no math happens.`),
  blocks(`build a line that shows the result of 8 plus 2`, [`console.log(`, `8`, ` + `, `2`, `)`], { decoys: [`"8"`, ` - `], explain: `numbers without quotes, joined by +.` }),
  term(`make a line that uses subtraction and shows ~10~`, {
    expect: [`10`],
    rules: [{ test: /\d+\s*-\s*\d+/, msg: `use a minus sign between two numbers.` }],
    solution: `console.log(15 - 5)`,
    hints: [`15 - 5 works, or 12 - 2, or anything that lands on 10.`],
  }),
]);

const l3 = lesson('u2l3', 'Multiply and divide', 'the * and / signs', [
  say([`multiply with a star ~*~. divide with a slash ~/~.`, `not an x, and not the ÷ sign. computers use these two.`], { mood: 'idle', demo: { code: `console.log(4 * 3)`, out: [`12`] } }),
  mc(`which symbol multiplies in JavaScript?`, `*`, [`x`, `#`, `^`], `the star key is the multiply sign.`, { mono: true }),
  predict(`console.log(6 * 7)`, `42`, `6 times 7 is 42.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(20 / 4)`, `5`, `20 divided by 4 is 5.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(7 / 2)`, `3.5`, `JavaScript keeps the decimal part when you divide.`, { prompt: `type what shows up in the output` }),
  term(`show ~24~ using multiplication`, {
    expect: [`24`],
    rules: [{ test: /\d+\s*\*\s*\d+/, msg: `use * between two numbers.` }],
    solution: `console.log(6 * 4)`,
    hints: [`6 * 4, or 8 * 3, or 12 * 2.`],
  }),
  term(`show ~5~ using division`, {
    expect: [`5`],
    rules: [{ test: /\d+\s*\/\s*\d+/, msg: `use / between two numbers.` }],
    solution: `console.log(10 / 2)`,
    hints: [`10 / 2, or 50 / 10, or 15 / 3.`],
  }),
  say([`fun one: what happens if you divide by zero? in maths class that's "undefined". let's see what the computer does.`], { mood: 'think' }),
  predict(`console.log(10 / 0)`, `Infinity`, `JavaScript doesn't crash. it gives you Infinity, a special value meaning "bigger than any number".`, { prompt: `what shows up in the output?`, wrongs: [`0`, `error`, `10`] }),
  predict(`console.log(2 * 3 + 1)`, `7`, `multiply first (2 * 3 = 6), then add 1.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(1 + 2 * 3)`, `7`, `multiplication happens before addition, even when it's on the right. 2 * 3 = 6, then 1 + 6 = 7.`, { prompt: `type what shows up in the output` }),
  term(`show how many minutes are in a day (60 * 24)`, {
    expect: [`1440`],
    rules: [{ test: /60\s*\*\s*24|24\s*\*\s*60/, msg: `use 60 * 24.` }],
    solution: `console.log(60 * 24)`,
    hints: [`60 minutes in an hour, 24 hours in a day.`],
  }),
]);

const l4 = lesson('u2l4', 'Order of operations', 'what goes first', [
  say([`remember from math class: multiply and divide go before add and subtract.`, `brackets go before everything.`], { mood: 'think', demo: { code: `console.log(2 + 3 * 4)`, out: [`14`] } }),
  predict(`console.log(2 + 3 * 4)`, `14`, `3 * 4 = 12 happens first, then 2 + 12.`, { prompt: `type what shows up in the output` }),
  predict(`console.log((2 + 3) * 4)`, `20`, `brackets first: 2 + 3 = 5, then 5 * 4.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(10 - 2 * 3)`, `4`, `2 * 3 = 6 first, then 10 - 6.`, { prompt: `type what shows up in the output` }),
  predict(`console.log((10 - 2) * 3)`, `24`, `brackets first: 10 - 2 = 8, then 8 * 3.`, { prompt: `type what shows up in the output` }),
  mc(`what do brackets do in math?`, `make that part happen first`, [`make it print twice`, `turn numbers into text`, `nothing`], `anything in brackets is worked out before the rest.`),
  term(`use brackets so this shows ~20~ instead of 14`, {
    starter: `console.log(2 + 3 * 4)`,
    expect: [`20`],
    rules: [{ test: /\(\s*2\s*\+\s*3\s*\)/, msg: `put brackets around 2 + 3.` }],
    solution: `console.log((2 + 3) * 4)`,
    hints: [`wrap the part you want first: (2 + 3)`],
  }),
  bug(`one of these has a bracket problem. which?`, [`console.log((2 + 3) * 4)`, `console.log(2 + (3 * 4)`, `console.log(2 + 3 * 4)`], 1, `the second line opens a bracket after the 2 + but never closes it properly. every ( needs its own ).`),
  predict(`console.log(((1 + 1) * 3) + 1)`, `7`, `inside out: 1 + 1 = 2, then 2 * 3 = 6, then 6 + 1 = 7.`, { prompt: `type what shows up in the output` }),
  term(`write one line that shows ~12~ using brackets, a + and a *`, {
    expect: [`12`],
    rules: [
      { test: /\(/, msg: `use brackets.` },
      { test: /\+/, msg: `use a +` },
      { test: /\*/, msg: `use a *` },
    ],
    solution: `console.log((1 + 2) * 4)`,
    hints: [`(1 + 2) * 4 gives 12. or (2 + 4) * 2.`],
  }),
]);

const l5 = lesson('u2l5', 'Remainder', 'what is left over', [
  say([`one more operator: ~%~. it's called remainder. it gives you what's left over after dividing.`, `10 divided by 3: 3 fits into 10 three times (that's 9), and 1 is left over.`], { mood: 'idle', demo: { code: `console.log(10 % 3)`, out: [`1`] } }),
  predict(`console.log(7 % 2)`, `1`, `2 fits into 7 three times (6), leaving 1.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(8 % 2)`, `0`, `2 fits into 8 exactly, so nothing is left.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(9 % 4)`, `1`, `4 fits into 9 twice (8), leaving 1.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(5 % 10)`, `5`, `10 doesn't fit into 5 at all, so all 5 is left over.`, { prompt: `type what shows up in the output` }),
  mc(`what does ~%~ give you?`, `the leftover after dividing`, [`the percent of a number`, `the answer to a division`, `a decimal`], `% is not percent in code. it means remainder.`),
  say([`a classic trick: ~n % 2~ is ~0~ for even numbers and ~1~ for odd numbers.`, `programmers use this all the time.`], { mood: 'happy' }),
  mc(`which number gives ~0~ for ~n % 2~?`, `8`, [`7`, `9`, `5`], `8 is even, so 2 fits in exactly.`),
  term(`show the remainder of 17 divided by 5`, {
    expect: [`2`],
    rules: [{ test: /17\s*%\s*5/, msg: `use 17 % 5` }],
    solution: `console.log(17 % 5)`,
    hints: [`console.log(17 % 5)`],
  }),
  term(`use ~% 2~ to check 14. it should show ~0~ because 14 is even`, {
    expect: [`0`],
    rules: [{ test: /14\s*%\s*2/, msg: `use 14 % 2` }],
    solution: `console.log(14 % 2)`,
    hints: [`console.log(14 % 2)`],
  }),
  predict(`console.log(100 % 10)`, `0`, `10 fits into 100 exactly ten times.`, { prompt: `type what shows up in the output` }),
]);

const l6 = lesson('u2l6', 'Numbers vs text', 'why quotes matter', [
  say([`remember quotes? ~5~ and ~"5"~ look similar but they're different things.`, `watch what + does with each.`], { mood: 'think', demo: { code: `console.log(5 + 5)\nconsole.log("5" + "5")`, out: [`10`, `55`] } }),
  say([`numbers add up. text gets glued together. this is one of the biggest things to get right.`]),
  predict(`console.log("5" + "5")`, `55`, `they're strings, so + glues them together instead of adding.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(5 + 5)`, `10`, `these are real numbers, so + adds them.`, { prompt: `type what shows up in the output` }),
  predict(`console.log("2" + "3" + "4")`, `234`, `three strings glued in a row.`, { prompt: `type what shows up in the output` }),
  say([`mix a number and text? the number turns into text too, and they get glued.`], { code: `console.log("age " + 5)` }),
  predict(`console.log("age " + 5)`, `age 5`, `the 5 became text and got glued on.`, { prompt: `type what shows up in the output` }),
  predict(`console.log("1" + 2)`, `12`, `one side is text, so it glues: "1" and "2" make 12 (as text).`, { prompt: `type what shows up in the output` }),
  mc(`which line shows 8?`, `console.log(4 + 4)`, [`console.log("4" + "4")`, `console.log("4" + 4)`, `console.log(4 + "4")`], `only the first has two real numbers. the others glue text and show 44.`, { mono: true }),
  term(`this should show ~7~ but shows 34. fix it`, {
    starter: `console.log("3" + "4")`,
    expect: [`7`],
    solution: `console.log(3 + 4)`,
    hints: [`numbers shouldn't have quotes around them.`],
  }),
  say([`there's a handy tool to ask "what kind of thing is this?". it's called ~typeof~.`], { mood: 'happy' }),
  predict(`console.log(typeof 5)`, `number`, `typeof tells you the kind. 5 is a number.`, { prompt: `what shows up in the output?`, wrongs: [`text`, `5`, `integer`] }),
  predict(`console.log(typeof "5")`, `string`, `the quotes make it a string, which is the word for text.`, { prompt: `what shows up in the output?`, wrongs: [`number`, `text`, `5`] }),
]);

const l7 = lesson('u2l7', 'Joining text', 'gluing strings together', [
  say([`when ~+~ sits between two strings it glues them. the fancy word for that is concatenation. you can just say joining.`], { mood: 'idle', demo: { code: `console.log("hello " + "world")`, out: [`hello world`] } }),
  mc(`why is there a space inside the first string?`, `because + doesn't add a space for you`, [`it's a typo`, `the computer adds spaces by itself`, `to make the code run faster`], `+ glues exactly what's there. if you want a space, you put it in a string.`),
  predict(`console.log("good" + "bye")`, `goodbye`, `no space was added, so the words touch.`, { prompt: `type what shows up in the output` }),
  predict(`console.log("a" + " " + "b")`, `a b`, `the middle string is just a space.`, { prompt: `type what shows up in the output` }),
  term(`join ~sun~ and ~shine~ with a +`, {
    expect: [`sunshine`],
    rules: [{ test: /\+/, msg: `join them with a + sign.` }],
    solution: `console.log("sun" + "shine")`,
    hints: [`console.log("sun" + "shine")`],
  }),
  term(`join ~hi~ and ~there~ so it shows ~hi there~. watch the space`, {
    expect: [`hi there`],
    rules: [{ test: /\+/, msg: `join them with a + sign.` }],
    solution: `console.log("hi " + "there")`,
    hints: [`put the space inside one of the strings.`],
  }),
  bug(`find the line with a broken string`, [`console.log("a" + "b")`, `console.log("a" + b")`, `console.log("a" + "b")`], 1, `b has a closing quote but no opening quote.`),
  predict(`console.log("score: " + 10)`, `score: 10`, `the number turns into text and gets glued on.`, { prompt: `type what shows up in the output` }),
  term(`show ~I am 12~ by joining the text ~I am ~ and the number 12`, {
    expect: [`I am 12`],
    rules: [{ test: /\+/, msg: `join them with a + sign.` }],
    solution: `console.log("I am " + 12)`,
    hints: [`"I am " has a space at the end, then + 12`],
  }),
  blocks(`build a line that shows ~hey you~ by joining two strings`, [`console.log(`, `"hey "`, ` + `, `"you"`, `)`], { decoys: [` - `, `hey`], explain: `two strings with a + between them, and the space inside the first one.` }),
]);

const l8 = lesson('u2l8', 'Math helpers', 'the Math toolbox', [
  say([`JavaScript comes with a toolbox called ~Math~. you use a tool with a dot, like ~Math.round(4.6)~.`], { mood: 'happy', demo: { code: `console.log(Math.round(4.6))`, out: [`5`] } }),
  predict(`console.log(Math.round(4.4))`, `4`, `round goes to the nearest whole number. 4.4 is closer to 4.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.floor(4.9))`, `4`, `floor always goes down, no matter what.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.ceil(4.1))`, `5`, `ceil always goes up. think of a ceiling above you.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.max(3, 9, 5))`, `9`, `max picks the biggest value you give it.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.min(3, 9, 5))`, `3`, `min picks the smallest.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.sqrt(16))`, `4`, `square root: what number times itself makes 16? 4.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(Math.abs(-7))`, `7`, `abs removes the minus sign. it's the distance from zero.`, { prompt: `type what shows up in the output` }),
  mc(`~Math.floor~ rounds...`, `always down`, [`always up`, `to the nearest`, `to zero decimals only if it ends in .5`], `floor goes down, ceil goes up, round goes to the nearest.`),
  term(`round ~7.8~ to the nearest whole number`, {
    expect: [`8`],
    rules: [{ test: /Math\.round/, msg: `use Math.round(...)` }],
    solution: `console.log(Math.round(7.8))`,
    hints: [`console.log(Math.round(7.8))`],
  }),
  term(`show the biggest of ~4~, ~17~ and ~9~`, {
    expect: [`17`],
    rules: [{ test: /Math\.max/, msg: `use Math.max(...)` }],
    solution: `console.log(Math.max(4, 17, 9))`,
    hints: [`Math.max takes all the numbers inside its brackets, separated by commas.`],
  }),
  term(`show the square root of ~81~`, {
    expect: [`9`],
    rules: [{ test: /Math\.sqrt/, msg: `use Math.sqrt(...)` }],
    solution: `console.log(Math.sqrt(81))`,
    hints: [`console.log(Math.sqrt(81))`],
  }),
  say([`last thing, and it surprises everyone. watch this.`], { mood: 'oops', demo: { code: `console.log(0.1 + 0.2)`, out: [`0.30000000000000004`] } }),
  mc(`why did 0.1 + 0.2 show a weird number?`, `computers store decimals in a way that has tiny rounding errors`, [`your code has a bug`, `JavaScript can't add`, `the computer is broken`], `every programming language does this with decimals. it's normal, and you can round the result if it bugs you.`),
]);

const l9 = lesson('u2l9', 'Checkpoint', 'check what you learned', [
  say([`unit 2 checkpoint. numbers, math and joining text. let's go.`], { mood: 'excited' }),
  predict(`console.log(3 + 4 * 2)`, `11`, `multiply first: 4 * 2 = 8, then 3 + 8.`, { prompt: `type what shows up in the output` }),
  predict(`console.log((3 + 4) * 2)`, `14`, `brackets first: 7 * 2.`, { prompt: `type what shows up in the output` }),
  predict(`console.log(17 % 5)`, `2`, `5 fits into 17 three times (15), leaving 2.`, { prompt: `type what shows up in the output` }),
  mc(`what does ~"3" + "4"~ make?`, `34`, [`7`, `"7"`, `error`], `both are strings, so they get glued.`),
  term(`show ~63~ using multiplication`, {
    expect: [`63`],
    rules: [{ test: /\d+\s*\*\s*\d+/, msg: `use * between two numbers.` }],
    solution: `console.log(7 * 9)`,
    hints: [`7 * 9 is 63.`],
  }),
  term(`fix it so it shows ~10~`, { starter: `console.log("5" + "5")`, expect: [`10`], solution: `console.log(5 + 5)`, hints: [`take the quotes off the numbers.`] }),
  mc(`which tool rounds a number down?`, `Math.floor`, [`Math.ceil`, `Math.max`, `Math.abs`], `floor goes down.`, { mono: true }),
  term(`show ~total: 30~ by joining the text ~total: ~ with the result of 10 * 3`, {
    expect: [`total: 30`],
    rules: [
      { test: /\+/, msg: `join with +.` },
      { test: /10\s*\*\s*3/, msg: `use 10 * 3 for the number.` },
    ],
    solution: `console.log("total: " + 10 * 3)`,
    hints: [`"total: " + 10 * 3 works because * happens before +.`],
  }),
  mc(`what does ~typeof "12"~ say?`, `string`, [`number`, `12`, `text12`], `quotes make it a string.`),
  term(`show the biggest of ~8~, ~21~ and ~13~`, { expect: [`21`], rules: [{ test: /Math\.max/, msg: `use Math.max.` }], solution: `console.log(Math.max(8, 21, 13))`, hints: [`console.log(Math.max(8, 21, 13))`] }),
  say([`unit 2 done. you can now do math and join text. next up: variables, where code starts feeling like real programming.`], { mood: 'excited' }),
]);

export const unit2 = {
  id: 'u2',
  title: 'Unit 2',
  subtitle: 'Numbers and math',
  color: '#4cc9f0',
  dark: '#2a9bc2',
  icon: 'plus',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9],
};
