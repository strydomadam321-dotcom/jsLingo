import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 6: Arrays and loops.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${
// console.log shows an array like [ 1, 2, 3 ] and text inside an array with single quotes, like [ 'a', 'b' ].

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const l1 = lesson('u6l1', 'Arrays', 'a list in one variable', [
  say([`so far a variable holds one thing. but a lot of things come in lists: a playlist, a shopping list, a row of scores.`, `an array is one variable that holds a whole list, in order.`], { mood: 'idle' }),
  say([`you write it with square brackets, and commas between the items. picture it as a row of boxes, one item in each.`], {
    mood: 'think',
    code: `let colors = ["red", "green", "blue"]`,
    visual: { kind: 'slots', name: 'colors', items: ['"red"', '"green"', '"blue"'] },
  }),
  say([`console.log shows the whole array. numbers stay plain, text gets single quotes so you can tell it apart.`], { mood: 'happy', demo: { code: `let nums = [1, 2, 3]\nlet names = ["Mia", "Leo"]\nconsole.log(nums)\nconsole.log(names)`, out: [`[ 1, 2, 3 ]`, `[ 'Mia', 'Leo' ]`] } }),
  mc(`which one is an array?`, `[1, 2, 3]`, [`(1, 2, 3)`, `{1, 2, 3}`, `"1, 2, 3"`], `an array always uses square brackets.`, { mono: true }),
  mc(`what goes between the items of an array?`, `commas`, [`dots`, `semicolons`, `nothing`], `each item is separated from the next one with a comma.`),
  predict(`let nums = [4, 8, 15]\nconsole.log(nums)`, `[ 4, 8, 15 ]`, `console.log shows the whole list in square brackets, with a space inside the brackets.`, { ...OUT, wrongs: [`4 8 15`, `[ 4, 8 ]`, `[ 15, 8, 4 ]`] }),
  say([`an array can hold any kind of value, and even mix them. text, numbers and booleans can sit in the same list.`], { mood: 'excited', demo: { code: `let mix = ["Mia", 14, true]\nconsole.log(mix)`, out: [`[ 'Mia', 14, true ]`] } }),
  term(`make an array ~fruits~ holding ~"apple"~, ~"pear"~ and ~"plum"~. show it`, {
    expect: [`[ 'apple', 'pear', 'plum' ]`],
    rules: [{ test: /(let|const)\s+fruits\s*=\s*\[/, msg: `start with: let fruits = [` }],
    solution: `let fruits = ["apple", "pear", "plum"]\nconsole.log(fruits)`,
    hints: [`let fruits = ["apple", "pear", "plum"] then console.log(fruits)`],
    lines: 4,
  }),
  blocks(`build an array ~nums~ with 1, 2 and 3`, [`let nums`, `=`, `[1, 2, 3]`], { join: ' ', decoys: [`(1, 2, 3)`, `{1, 2, 3}`], explain: `square brackets make an array.` }),
  bug(`one of these arrays is written wrong. which line?`, [`let a = [1, 2, 3]`, `let b = [4, 5 6]`, `console.log(a)`], 1, `there is no comma between 5 and 6. every item needs a comma after it, except the last.`),
  fix(`it crashes. fix it so it shows ~[ 'cat', 'dog' ]~`, `let pets = ["cat" "dog"]\nconsole.log(pets)`, {
    expect: [`[ 'cat', 'dog' ]`],
    solution: `let pets = ["cat", "dog"]\nconsole.log(pets)`,
    hints: [`two items side by side need a comma between them.`],
  }),
  predict(`let empty = []\nconsole.log(empty)`, `[]`, `an empty pair of square brackets is an empty list. you can add things to it later.`, OUT),
  term(`make an array ~scores~ holding ~10~, ~20~ and ~30~. show it`, {
    expect: [`[ 10, 20, 30 ]`],
    rules: [{ test: /(let|const)\s+scores\s*=\s*\[/, msg: `start with: let scores = [` }],
    solution: `let scores = [10, 20, 30]\nconsole.log(scores)`,
    hints: [`let scores = [10, 20, 30]`],
    lines: 4,
  }),
]);

const l2 = lesson('u6l2', 'Reading items', 'every item has a spot number', [
  say([`every item in an array has a spot number, called its index. and here is the weird part: counting starts at 0, not 1.`], {
    mood: 'idle',
    visual: { kind: 'slots', name: 'colors', items: ['"red"', '"green"', '"blue"'], mark: 1 },
  }),
  say([`so the first item is index 0, the second is index 1, and so on. you read an item with square brackets after the name.`], { mood: 'think', demo: { code: `let colors = ["red", "green", "blue"]\nconsole.log(colors[0])\nconsole.log(colors[2])`, out: [`red`, `blue`] } }),
  mc(`what is the index of the first item in an array?`, `0`, [`1`, `-1`, `it depends`], `counting always starts at zero in code. it feels odd, then it becomes normal.`),
  mc(`~let a = ["x", "y", "z"]~. what is ~a[1]~?`, `"y"`, [`"x"`, `"z"`, `1`], `index 0 is x, index 1 is y. so a[1] is the second item.`, { mono: true }),
  predict(`let a = [5, 6, 7]\nconsole.log(a[2])`, `7`, `index 0 is 5, index 1 is 6, index 2 is 7.`, OUT),
  say([`~length~ tells you how many items there are. because we start at 0, the last item sits at ~length - 1~.`], { mood: 'happy', demo: { code: `let t = [3, 6, 9, 12]\nconsole.log(t.length)\nconsole.log(t[t.length - 1])`, out: [`4`, `12`] } }),
  predict(`let t = [3, 6, 9, 12]\nconsole.log(t.length)`, `4`, `there are four items, so length is 4.`, OUT),
  predict(`let t = [3, 6, 9, 12]\nconsole.log(t[t.length - 1])`, `12`, `length is 4, so the last index is 3. t[3] is 12.`, OUT),
  mc(`an array has 5 items. what is the index of the last one?`, `4`, [`5`, `6`, `0`], `indexes go 0, 1, 2, 3, 4. five items, last index four.`),
  say([`ask for a spot that does not exist and you do not get an error. you get ~undefined~.`], { mood: 'think', demo: { code: `let a = [1, 2]\nconsole.log(a[5])`, out: [`undefined`] } }),
  predict(`let a = ["a", "b", "c"]\nconsole.log(a[3])`, `undefined`, `only indexes 0, 1 and 2 exist. 3 is past the end.`, OUT),
  term(`show the second item of ~names~`, {
    starter: `let names = ["Ann", "Bo", "Cy"]\n`,
    expect: [`Bo`],
    rules: [{ test: /names\s*\[\s*1\s*\]/, msg: `the second item is at index 1: names[1]` }],
    solution: `let names = ["Ann", "Bo", "Cy"]\nconsole.log(names[1])`,
    hints: [`console.log(names[1])`],
    lines: 4,
  }),
  term(`show the last item of ~nums~ by using ~length~, not by counting`, {
    starter: `let nums = [4, 7, 1, 9, 2]\n`,
    expect: [`2`],
    rules: [{ test: /nums\s*\[\s*nums\.length\s*-\s*1\s*\]/, msg: `use the length: nums[nums.length - 1]` }],
    solution: `let nums = [4, 7, 1, 9, 2]\nconsole.log(nums[nums.length - 1])`,
    hints: [`nums[nums.length - 1]`],
    lines: 4,
  }),
  bug(`this should show the last item. which line is wrong?`, [`let a = ["x", "y", "z"]`, `console.log("last item:")`, `console.log(a[3])`], 2, `there are three items, so the last index is 2. a[3] is past the end and gives undefined.`),
  fix(`it should show the first item ~10~ but shows ~20~. fix it`, `let a = [10, 20, 30]\nconsole.log(a[1])`, {
    expect: [`10`],
    solution: `let a = [10, 20, 30]\nconsole.log(a[0])`,
    hints: [`the first item is at index 0.`],
  }),
]);

const l3 = lesson('u6l3', 'Changing arrays', 'swap, add and remove items', [
  say([`an array is not frozen. you can swap an item by writing to its spot.`], { mood: 'idle', demo: { code: `let colors = ["red", "green", "blue"]\ncolors[1] = "pink"\nconsole.log(colors)`, out: [`[ 'red', 'pink', 'blue' ]`] } }),
  say([`~push~ adds an item to the end. ~pop~ takes the last item off. the array grows and shrinks.`], { mood: 'think', demo: { code: `let a = [1, 2]\na.push(3)\nconsole.log(a)\na.pop()\nconsole.log(a)`, out: [`[ 1, 2, 3 ]`, `[ 1, 2 ]`] } }),
  predict(`let a = [1, 2]\na.push(3)\nconsole.log(a)`, `[ 1, 2, 3 ]`, `push puts the 3 on the end.`, { ...OUT, wrongs: [`[ 3, 1, 2 ]`, `[ 1, 2 ]`, `[ 3 ]`] }),
  predict(`let a = [1, 2, 3]\na.pop()\nconsole.log(a.length)`, `2`, `pop removed the last item, so two are left.`, OUT),
  mc(`which one adds an item to the end of an array?`, `push`, [`pop`, `add`, `length`], `push goes onto the end. pop takes one off.`),
  say([`~pop~ also gives the removed item back. so you can catch it in a variable.`], { mood: 'happy', demo: { code: `let a = ["x", "y", "z"]\nlet last = a.pop()\nconsole.log(last)`, out: [`z`] } }),
  say([`~unshift~ adds to the start, and ~shift~ removes from the start. they are push and pop for the front.`], { mood: 'idle' }),
  predict(`let a = [2, 3]\na.unshift(1)\nconsole.log(a)`, `[ 1, 2, 3 ]`, `unshift puts the 1 at the front.`, { ...OUT, wrongs: [`[ 2, 3, 1 ]`, `[ 2, 3 ]`, `[ 1 ]`] }),
  predict(`let a = ["a", "b", "c"]\nlet first = a.shift()\nconsole.log(first)`, `a`, `shift removes the first item and hands it back.`, OUT),
  say([`one more thing: even a ~const~ array can be changed with push, pop and index. const only stops you from putting a brand new array in its place.`], { mood: 'think', demo: { code: `const list = []\nlist.push("a")\nlist.push("b")\nconsole.log(list)`, out: [`[ 'a', 'b' ]`] } }),
  mc(`~const list = []~ and then ~list.push(1)~. what happens?`, `it works, list now holds 1`, [`an error, const cannot change`, `nothing happens`, `list becomes 1`], `push changes what is inside the array. the array itself is the same one, so const is fine.`, { mono: true }),
  term(`start with ~stack~, then push ~3~ onto it and show it`, {
    starter: `let stack = [1, 2]\n`,
    expect: [`[ 1, 2, 3 ]`],
    rules: [{ test: /stack\.push\(\s*3\s*\)/, msg: `add it with: stack.push(3)` }],
    solution: `let stack = [1, 2]\nstack.push(3)\nconsole.log(stack)`,
    hints: [`stack.push(3), then console.log(stack)`],
    lines: 5,
  }),
  term(`change the middle item of ~a~ to ~"q"~, then show it`, {
    starter: `let a = ["x", "y", "z"]\n`,
    expect: [`[ 'x', 'q', 'z' ]`],
    rules: [{ test: /a\s*\[\s*1\s*\]\s*=\s*["']q["']/, msg: `the middle item is at index 1: a[1] = "q"` }],
    solution: `let a = ["x", "y", "z"]\na[1] = "q"\nconsole.log(a)`,
    hints: [`a[1] = "q"`],
    lines: 5,
  }),
  fix(`it should show ~[ 1, 2, 3, 4 ]~ but shows ~[ 1, 2 ]~. fix it`, `let a = [1, 2, 3]\na.pop(4)\nconsole.log(a)`, {
    expect: [`[ 1, 2, 3, 4 ]`],
    solution: `let a = [1, 2, 3]\na.push(4)\nconsole.log(a)`,
    hints: [`pop takes one off. you want the one that adds.`],
  }),
  bug(`one line causes an error. which one?`, [`const a = [1, 2]`, `a.push(3)`, `a = [4, 5]`, `console.log(a)`], 2, `you can change what is inside a const array, but you cannot swap in a whole new array.`),
]);

const l4 = lesson('u6l4', 'Array tools', 'search and join', [
  say([`arrays come with tools built in. a few you will use all the time: ~includes~, ~indexOf~ and ~join~.`], { mood: 'idle' }),
  say([`~includes~ asks "is this in the list?" and answers true or false.`], { mood: 'think', demo: { code: `let pets = ["cat", "dog"]\nconsole.log(pets.includes("dog"))\nconsole.log(pets.includes("fish"))`, out: [`true`, `false`] } }),
  predict(`let a = [1, 2, 3]\nconsole.log(a.includes(2))`, `true`, `2 is in the list, so includes answers true.`, OUT),
  say([`~indexOf~ gives the spot number of an item. if it is not there you get ~-1~.`], { mood: 'happy', demo: { code: `let a = ["x", "y", "z"]\nconsole.log(a.indexOf("z"))\nconsole.log(a.indexOf("q"))`, out: [`2`, `-1`] } }),
  predict(`let a = ["a", "b", "c"]\nconsole.log(a.indexOf("b"))`, `1`, `b sits at index 1.`, OUT),
  mc(`what does ~indexOf~ give back when the item is not in the array?`, `-1`, [`0`, `undefined`, `an error`], `-1 means not found. it can't be a real index, since those start at 0.`),
  say([`~join~ glues all the items into one piece of text, with whatever you put between them.`], { mood: 'excited', demo: { code: `let a = [1, 2, 3]\nconsole.log(a.join("-"))\nconsole.log(a.join(", "))`, out: [`1-2-3`, `1, 2, 3`] } }),
  predict(`let w = ["go", "team"]\nconsole.log(w.join(" "))`, `go team`, `join puts a space between the items and shows one piece of text.`, OUT),
  term(`show whether ~"pear"~ is in ~fruits~`, {
    starter: `let fruits = ["apple", "pear", "plum"]\n`,
    expect: [`true`],
    rules: [{ test: /fruits\.includes\(\s*["']pear["']\s*\)/, msg: `ask with: fruits.includes("pear")` }],
    solution: `let fruits = ["apple", "pear", "plum"]\nconsole.log(fruits.includes("pear"))`,
    hints: [`console.log(fruits.includes("pear"))`],
    lines: 4,
  }),
  term(`show the items of ~w~ in one line, joined with ~" and "~`, {
    starter: `let w = ["tea", "cake", "jam"]\n`,
    expect: [`tea and cake and jam`],
    rules: [{ test: /w\.join\(\s*["']\s+and\s+["']\s*\)/, msg: `use join with the words between: w.join(" and ")` }],
    solution: `let w = ["tea", "cake", "jam"]\nconsole.log(w.join(" and "))`,
    hints: [`w.join(" and ") puts that text between every pair.`],
    lines: 4,
  }),
  say([`~slice~ copies a piece of an array. you give it where to start and where to stop. the stop spot is not included.`], { mood: 'think', demo: { code: `let a = [10, 20, 30, 40]\nconsole.log(a.slice(1, 3))`, out: [`[ 20, 30 ]`] } }),
  predict(`let a = ["a", "b", "c", "d"]\nconsole.log(a.slice(0, 2))`, `[ 'a', 'b' ]`, `from index 0 up to, but not including, index 2.`, { ...OUT, wrongs: [`[ 'a', 'b', 'c' ]`, `[ 'b', 'c' ]`, `[ 'c', 'd' ]`] }),
  blocks(`build a line that shows the list joined with commas`, [`let list = ["a", "b"]`, `console.log(list.join(", "))`], { join: '\n', decoys: [`console.log(list.glue(", "))`, `console.log(join(list, ", "))`], explain: `join is a tool of the array, so it comes after a dot.` }),
  bug(`one line has a typo. which one?`, [`let a = [1, 2, 3]`, `console.log(a.include(2))`], 1, `the tool is called includes, with an s on the end.`),
  fix(`it should show ~2~ but shows ~-1~. fix it`, `let a = ["a", "b", "c"]\nconsole.log(a.indexOf("C"))`, {
    expect: [`2`],
    solution: `let a = ["a", "b", "c"]\nconsole.log(a.indexOf("c"))`,
    hints: [`capital letters matter. "C" and "c" are different.`],
  }),
]);

const l5 = lesson('u6l5', 'For loops', 'repeat code', [
  say([`want to show "hi" five times? you could write five lines. or you can use a loop, which repeats code for you.`], { mood: 'idle' }),
  say([`a for loop has three parts in the round brackets: where to start, how long to keep going, and what to do after each round.`], { mood: 'think', code: `for (let i = 0; i < 3; i++) {\n  console.log("hi")\n}` }),
  say([`~let i = 0~ starts a counter. ~i < 3~ keeps going while that is true. ~i++~ adds 1 after every round. so it runs for i = 0, 1, 2: three times.`], { mood: 'happy', demo: { code: `for (let i = 0; i < 3; i++) {\n  console.log("hi")\n}`, out: [`hi`, `hi`, `hi`] } }),
  mc(`what does ~i++~ do?`, `adds 1 to i`, [`doubles i`, `shows i`, `stops the loop`], `i++ is a shortcut for i = i + 1. it is the step after each round.`, { mono: true }),
  predict(`for (let i = 0; i < 3; i++) {\n  console.log(i)\n}`, [`0`, `1`, `2`], `i starts at 0 and the loop stops before it reaches 3.`, LINES),
  predict(`for (let i = 1; i <= 3; i++) {\n  console.log(i)\n}`, [`1`, `2`, `3`], `it starts at 1 and the <= means 3 is included.`, LINES),
  mc(`how many times does ~for (let i = 0; i < 5; i++)~ run?`, `5`, [`4`, `6`, `forever`], `i is 0, 1, 2, 3, 4. that is five rounds.`, { mono: true }),
  predict(`let total = 0\nfor (let i = 1; i <= 4; i++) {\n  total = total + i\n}\nconsole.log(total)`, `10`, `1 + 2 + 3 + 4 is 10. the total grows a little each round.`, OUT),
  say([`you can count down too. start high, keep going while it is above zero, and use ~i--~ to take 1 off.`], { mood: 'excited', demo: { code: `for (let i = 3; i > 0; i--) {\n  console.log(i)\n}`, out: [`3`, `2`, `1`] } }),
  predict(`for (let i = 5; i > 2; i--) {\n  console.log(i)\n}`, [`5`, `4`, `3`], `it counts down from 5 and stops once i is no longer above 2.`, LINES),
  term(`show ~go~ four times using a for loop`, {
    expect: [`go`, `go`, `go`, `go`],
    rules: [{ test: /for\s*\(/, msg: `use a loop: for (let i = 0; i < 4; i++) {` }],
    solution: `for (let i = 0; i < 4; i++) {\n  console.log("go")\n}`,
    hints: [`for (let i = 0; i < 4; i++) { console.log("go") }`],
    lines: 5,
  }),
  term(`show the numbers ~1~ to ~5~, one per line, with a for loop`, {
    expect: [`1`, `2`, `3`, `4`, `5`],
    rules: [{ test: /for\s*\(/, msg: `use a for loop.` }],
    solution: `for (let i = 1; i <= 5; i++) {\n  console.log(i)\n}`,
    hints: [`start at 1 and keep going while i <= 5`],
    lines: 5,
  }),
  term(`show the even numbers ~0~, ~2~, ~4~, ~6~, ~8~ with a for loop. step with ~i = i + 2~`, {
    expect: [`0`, `2`, `4`, `6`, `8`],
    rules: [{ test: /i\s*(\+=\s*2|=\s*i\s*\+\s*2)/, msg: `step by 2: i = i + 2 (or i += 2) in the third part.` }],
    solution: `for (let i = 0; i < 10; i = i + 2) {\n  console.log(i)\n}`,
    hints: [`for (let i = 0; i < 10; i = i + 2)`],
    lines: 5,
  }),
  blocks(`build a loop that shows 0, 1, 2`, [`for (let i = 0; i < 3; i++) {`, `  console.log(i)`, `}`], { join: '\n', decoys: [`for (let i = 0, i < 3, i++) {`, `  console.log(3)`], explain: `the three parts are separated with semicolons.` }),
  bug(`this loop is written wrong. which line?`, [`for (let i = 0, i < 3, i++) {`, `  console.log(i)`, `}`], 0, `the three parts of a for loop are separated with semicolons, not commas.`),
  fix(`it shows ~0 1 2~ but should show ~1 2 3~. fix it`, `for (let i = 0; i < 3; i++) {\n  console.log(i)\n}`, {
    expect: [`1`, `2`, `3`],
    solution: `for (let i = 1; i <= 3; i++) {\n  console.log(i)\n}`,
    hints: [`start the counter at 1, and let it reach 3.`],
  }),
]);

const l6 = lesson('u6l6', 'Loops and arrays', 'visit every item', [
  say([`loops and arrays are made for each other. a loop can visit every item in a list, one at a time.`], { mood: 'idle' }),
  say([`count from 0 up to the length. in each round, ~i~ is the spot and ~list[i]~ is the item.`], { mood: 'think', demo: { code: `let fruits = ["apple", "pear", "plum"]\nfor (let i = 0; i < fruits.length; i++) {\n  console.log(fruits[i])\n}`, out: [`apple`, `pear`, `plum`] } }),
  predict(`let a = ["x", "y", "z"]\nfor (let i = 0; i < a.length; i++) {\n  console.log(a[i])\n}`, [`x`, `y`, `z`], `one round per item. i is 0, 1, 2.`, LINES),
  say([`there is an easier way when you do not need the spot number. ~for...of~ hands you each item directly.`], { mood: 'happy', demo: { code: `let fruits = ["apple", "pear", "plum"]\nfor (const f of fruits) {\n  console.log(f)\n}`, out: [`apple`, `pear`, `plum`] } }),
  predict(`for (const n of [1, 2, 3]) {\n  console.log(n * 2)\n}`, [`2`, `4`, `6`], `n is each number in turn, and the loop shows it doubled.`, LINES),
  mc(`why do we write ~i < a.length~ and not ~i <= a.length~?`, `the last index is length - 1, so going further runs past the end`, [`it makes the loop faster`, `they do the same thing`, `<= is not allowed`], `with 3 items the indexes are 0, 1, 2. i <= 3 would also try index 3, which does not exist.`),
  predict(`let a = [1, 2]\nfor (let i = 0; i <= a.length; i++) {\n  console.log(a[i])\n}`, [`1`, `2`, `undefined`], `the loop runs one round too many and reads past the end. that gives undefined.`, LINES),
  term(`show every item of ~names~ with a for...of loop`, {
    starter: `let names = ["Ann", "Bo", "Cy"]\n`,
    expect: [`Ann`, `Bo`, `Cy`],
    rules: [{ test: /for\s*\(\s*(const|let)\s+\w+\s+of\s+names\s*\)/, msg: `loop with: for (const name of names) {` }],
    solution: `let names = ["Ann", "Bo", "Cy"]\nfor (const name of names) {\n  console.log(name)\n}`,
    hints: [`for (const name of names) { console.log(name) }`],
    lines: 7,
  }),
  term(`show every score doubled, one per line`, {
    starter: `let scores = [5, 10, 20]\n`,
    expect: [`10`, `20`, `40`],
    rules: [{ test: /for\s*\(/, msg: `use a loop over scores.` }],
    solution: `let scores = [5, 10, 20]\nfor (const s of scores) {\n  console.log(s * 2)\n}`,
    hints: [`for (const s of scores) { console.log(s * 2) }`],
    lines: 7,
  }),
  term(`show each name with its number, like ~1: Ann~. use the spot number ~i~ plus 1`, {
    starter: `let names = ["Ann", "Bo", "Cy"]\n`,
    expect: [`1: Ann`, `2: Bo`, `3: Cy`],
    rules: [{ test: /names\s*\[\s*i\s*\]/, msg: `read each name with names[i]` }],
    solution: `let names = ["Ann", "Bo", "Cy"]\nfor (let i = 0; i < names.length; i++) {\n  console.log((i + 1) + ": " + names[i])\n}`,
    hints: [`console.log((i + 1) + ": " + names[i])`],
    lines: 7,
  }),
  blocks(`build a loop that shows each item of ~list~`, [`for (const item of list) {`, `  console.log(item)`, `}`], { join: '\n', decoys: [`for (const item in list) {`, `for item of list {`], explain: `for (const item of list) { ... } is the shape.` }),
  bug(`this should show every number. which line is wrong?`, [`let nums = [3, 6, 9]`, `for (let i = 0; i <= nums.length; i++) {`, `  console.log(nums[i])`, `}`], 1, `i <= nums.length runs one round too many. use i < nums.length.`),
  fix(`it shows ~0 1~ instead of the colors. fix it so it shows ~red~ and ~blue~`, `let colors = ["red", "blue"]\nfor (let i = 0; i < colors.length; i++) {\n  console.log(i)\n}`, {
    expect: [`red`, `blue`],
    solution: `let colors = ["red", "blue"]\nfor (let i = 0; i < colors.length; i++) {\n  console.log(colors[i])\n}`,
    hints: [`i is the spot number. the item is colors[i].`],
  }),
]);

const l7 = lesson('u6l7', 'While loops', 'repeat until something changes', [
  say([`a for loop is great when you know how many rounds you want. a while loop keeps going as long as a condition is true, even if you don't know how many rounds that will be.`], { mood: 'idle' }),
  say([`you change something inside the loop so the condition can eventually become false.`], { mood: 'think', demo: { code: `let n = 3\nwhile (n > 0) {\n  console.log(n)\n  n = n - 1\n}\nconsole.log("go")`, out: [`3`, `2`, `1`, `go`] } }),
  mc(`what happens if nothing inside a while loop ever makes the condition false?`, `it runs forever`, [`it runs once`, `it skips the loop`, `the computer fixes it`], `that is an infinite loop. always make sure something changes.`),
  predict(`let x = 1\nwhile (x < 20) {\n  x = x * 2\n}\nconsole.log(x)`, `32`, `x goes 1, 2, 4, 8, 16, 32. at 32 the condition is false, so it stops.`, OUT),
  predict(`let money = 100\nlet days = 0\nwhile (money > 30) {\n  money = money - 20\n  days = days + 1\n}\nconsole.log(days)`, `4`, `money goes 100, 80, 60, 40, 20. it stops at 20, after 4 rounds.`, OUT),
  say([`~break~ stops a loop right away, even if the condition is still true.`], { mood: 'happy', demo: { code: `for (let i = 1; i <= 10; i++) {\n  if (i === 3) {\n    break\n  }\n  console.log(i)\n}`, out: [`1`, `2`] } }),
  predict(`for (let i = 1; i <= 10; i++) {\n  if (i === 4) {\n    break\n  }\n  console.log(i)\n}`, [`1`, `2`, `3`], `when i reaches 4, break ends the loop before it prints.`, LINES),
  say([`~continue~ skips the rest of this round and jumps to the next one.`], { mood: 'think' }),
  predict(`for (let i = 1; i <= 5; i++) {\n  if (i === 3) {\n    continue\n  }\n  console.log(i)\n}`, [`1`, `2`, `4`, `5`], `on round 3 it skips the print and moves on.`, LINES),
  mc(`which loop fits "keep asking until the user says stop"?`, `while, you do not know how many rounds`, [`for, because it is shorter`, `neither works`, `for, with a fixed count`], `when the number of rounds is unknown, while is the natural fit.`),
  term(`count down from ~5~ to ~1~ with a while loop, then show ~liftoff~`, {
    expect: [`5`, `4`, `3`, `2`, `1`, `liftoff`],
    rules: [{ test: /while\s*\(/, msg: `use a while loop.` }],
    solution: `let n = 5\nwhile (n > 0) {\n  console.log(n)\n  n = n - 1\n}\nconsole.log("liftoff")`,
    hints: [`start n at 5, keep going while n > 0, take 1 off each round.`],
    lines: 8,
  }),
  term(`start ~x~ at ~1~ and keep doubling it while it is under ~100~. then show ~x~`, {
    expect: [`128`],
    rules: [{ test: /while\s*\(/, msg: `use a while loop.` }],
    solution: `let x = 1\nwhile (x < 100) {\n  x = x * 2\n}\nconsole.log(x)`,
    hints: [`x = x * 2 inside the loop. it stops once x is 100 or more.`],
    lines: 7,
  }),
  bug(`this should count down but never stops. which line is wrong?`, [`let n = 3`, `while (n > 0) {`, `  console.log(n)`, `  n = n + 1`, `}`], 3, `n goes up, so it can never get to 0. it needs to go down.`),
  fix(`it should show ~1 2 3 4 5~ but stops at ~4~. fix it`, `let i = 1\nwhile (i < 5) {\n  console.log(i)\n  i = i + 1\n}`, {
    expect: [`1`, `2`, `3`, `4`, `5`],
    solution: `let i = 1\nwhile (i <= 5) {\n  console.log(i)\n  i = i + 1\n}`,
    hints: [`the loop must also run when i is 5.`],
  }),
]);

const l8 = lesson('u6l8', 'Loops and totals', 'add up, count and find', [
  say([`the most useful loop pattern: make a variable before the loop, then update it inside. at the end it holds the answer.`], { mood: 'idle' }),
  say([`like a sum. start the total at 0, then add each item to it.`], { mood: 'think', demo: { code: `let nums = [2, 4, 6]\nlet sum = 0\nfor (const n of nums) {\n  sum = sum + n\n}\nconsole.log(sum)`, out: [`12`] } }),
  predict(`let prices = [5, 10, 15]\nlet total = 0\nfor (const p of prices) {\n  total = total + p\n}\nconsole.log(total)`, `30`, `0 + 5 + 10 + 15 is 30.`, OUT),
  mc(`why does the sum start at ~let sum = 0~?`, `it is the starting point of the adding`, [`so the loop runs`, `0 is required in every loop`, `it makes the array empty`], `adding items to nothing at all gives a strange result. start from 0.`, { mono: true }),
  predict(`let sum\nfor (const n of [1, 2]) {\n  sum = sum + n\n}\nconsole.log(sum)`, `NaN`, `sum was never given a number, so it is undefined. undefined plus a number is NaN.`, OUT),
  term(`show the sum of ~nums~`, {
    starter: `let nums = [5, 10, 15]\n`,
    expect: [`30`],
    rules: [{ test: /for\s*\(/, msg: `use a loop to add each item.` }, { test: /sum\s*=|total\s*=|\w+\s*\+=/, msg: `keep a running total in a variable.` }],
    solution: `let nums = [5, 10, 15]\nlet sum = 0\nfor (const n of nums) {\n  sum = sum + n\n}\nconsole.log(sum)`,
    hints: [`let sum = 0 before the loop. sum = sum + n inside it.`],
    lines: 9,
  }),
  say([`to find the biggest, start with the first item as the best so far. then replace it whenever you meet a bigger one.`], { mood: 'happy', demo: { code: `let nums = [3, 9, 4]\nlet biggest = nums[0]\nfor (const n of nums) {\n  if (n > biggest) {\n    biggest = n\n  }\n}\nconsole.log(biggest)`, out: [`9`] } }),
  predict(`let nums = [4, 1, 7, 2]\nlet biggest = nums[0]\nfor (const n of nums) {\n  if (n > biggest) {\n    biggest = n\n  }\n}\nconsole.log(biggest)`, `7`, `the best so far goes 4, then 4, then 7, then stays 7.`, OUT),
  term(`show the smallest number in ~nums~`, {
    starter: `let nums = [8, 3, 9, 1, 5]\n`,
    expect: [`1`],
    rules: [{ test: /for\s*\(/, msg: `use a loop.` }, { test: /<\s*\w+/, msg: `you want to replace it when you meet a smaller one: if (n < smallest)` }],
    solution: `let nums = [8, 3, 9, 1, 5]\nlet smallest = nums[0]\nfor (const n of nums) {\n  if (n < smallest) {\n    smallest = n\n  }\n}\nconsole.log(smallest)`,
    hints: [`same idea as the biggest, but flip the comparison.`],
    lines: 12,
  }),
  say([`counting is the same pattern. add 1 to a counter only when the item passes a test.`], { mood: 'think', demo: { code: `let nums = [1, 2, 3, 4, 6]\nlet evens = 0\nfor (const n of nums) {\n  if (n % 2 === 0) {\n    evens = evens + 1\n  }\n}\nconsole.log(evens)`, out: [`3`] } }),
  term(`count how many ~scores~ are ~50~ or more, and show the count`, {
    starter: `let scores = [30, 70, 50, 90, 10]\n`,
    expect: [`3`],
    rules: [{ test: /for\s*\(/, msg: `use a loop.` }, { test: />=\s*50/, msg: `the test is: score >= 50` }],
    solution: `let scores = [30, 70, 50, 90, 10]\nlet count = 0\nfor (const s of scores) {\n  if (s >= 50) {\n    count = count + 1\n  }\n}\nconsole.log(count)`,
    hints: [`let count = 0, and add 1 inside an if.`],
    lines: 12,
  }),
  say([`you can build text the same way. start with an empty piece of text and add to it.`], { mood: 'happy', demo: { code: `let text = ""\nfor (const c of ["a", "b", "c"]) {\n  text = text + c\n}\nconsole.log(text)`, out: [`abc`] } }),
  term(`join the letters into one piece of text and show it. it should show ~js!~`, {
    starter: `let letters = ["j", "s", "!"]\n`,
    expect: [`js!`],
    rules: [{ test: /for\s*\(/, msg: `use a loop.` }],
    solution: `let letters = ["j", "s", "!"]\nlet text = ""\nfor (const l of letters) {\n  text = text + l\n}\nconsole.log(text)`,
    hints: [`let text = "" before the loop. text = text + l inside.`],
    lines: 9,
  }),
  term(`show the average of ~nums~: the sum divided by how many there are`, {
    starter: `let nums = [4, 8, 6]\n`,
    expect: [`6`],
    rules: [{ test: /\.length/, msg: `divide by nums.length` }],
    solution: `let nums = [4, 8, 6]\nlet sum = 0\nfor (const n of nums) {\n  sum = sum + n\n}\nconsole.log(sum / nums.length)`,
    hints: [`sum / nums.length`],
    lines: 9,
  }),
  fix(`it shows ~NaN~. fix it so it shows ~3~`, `let sum\nfor (const n of [1, 2]) {\n  sum = sum + n\n}\nconsole.log(sum)`, {
    expect: [`3`],
    solution: `let sum = 0\nfor (const n of [1, 2]) {\n  sum = sum + n\n}\nconsole.log(sum)`,
    hints: [`give sum a starting number.`],
  }),
  bug(`this should add up the prices. which line is wrong?`, [`const prices = [5, 10]`, `let total = 0`, `for (const p of prices) {`, `  total = p`, `}`], 3, `total = p throws away the old total every round. it should be total = total + p.`),
]);

const l9 = lesson('u6l9', 'Map and filter', 'built in loops', [
  say([`loops work, but arrays also have built in tools that do the common jobs in one line. two big ones: ~map~ and ~filter~.`, `they use a little arrow function, like the ones from the last unit.`], { mood: 'idle' }),
  say([`~map~ builds a new array by changing every item. the function says how to change one item.`], { mood: 'think', demo: { code: `let nums = [1, 2, 3]\nlet doubled = nums.map((n) => n * 2)\nconsole.log(doubled)\nconsole.log(nums)`, out: [`[ 2, 4, 6 ]`, `[ 1, 2, 3 ]`] } }),
  predict(`let a = [1, 2, 3]\nconsole.log(a.map((n) => n + 10))`, `[ 11, 12, 13 ]`, `every item gets 10 added, and you get a new array of the same length.`, { ...OUT, wrongs: [`[ 1, 2, 3 ]`, `[ 11 ]`, `[ 10, 10, 10 ]`] }),
  say([`~filter~ builds a new array with only the items that pass a test. the function answers true or false for one item.`], { mood: 'happy', demo: { code: `let nums = [1, 2, 3, 4, 5, 6]\nconsole.log(nums.filter((n) => n % 2 === 0))`, out: [`[ 2, 4, 6 ]`] } }),
  predict(`let a = [5, 12, 8, 20]\nconsole.log(a.filter((n) => n > 10))`, `[ 12, 20 ]`, `only 12 and 20 are bigger than 10, so only they are kept.`, { ...OUT, wrongs: [`[ 5, 8 ]`, `[ true, true ]`, `[ 12 ]`] }),
  mc(`which one gives back an array with the same number of items, each one changed?`, `map`, [`filter`, `includes`, `pop`], `map changes every item. filter keeps some and drops others.`),
  term(`use ~map~ to triple every number in ~nums~ and show the result`, {
    starter: `let nums = [1, 2, 3]\n`,
    expect: [`[ 3, 6, 9 ]`],
    rules: [{ test: /\.map\(/, msg: `use nums.map(...)` }],
    solution: `let nums = [1, 2, 3]\nconsole.log(nums.map((n) => n * 3))`,
    hints: [`nums.map((n) => n * 3)`],
    lines: 4,
  }),
  term(`use ~filter~ to keep only the words longer than 2 letters, and show them`, {
    starter: `let words = ["Al", "Joanne", "Bo", "Marcus"]\n`,
    expect: [`[ 'Joanne', 'Marcus' ]`],
    rules: [{ test: /\.filter\(/, msg: `use words.filter(...)` }, { test: /\.length/, msg: `test the length of each word.` }],
    solution: `let words = ["Al", "Joanne", "Bo", "Marcus"]\nconsole.log(words.filter((w) => w.length > 2))`,
    hints: [`words.filter((w) => w.length > 2)`],
    lines: 4,
  }),
  say([`~forEach~ just runs a function for every item. it is a loop in one line, and gives nothing back.`], { mood: 'excited', demo: { code: `["a", "b"].forEach((x) => console.log(x))`, out: [`a`, `b`] } }),
  term(`show every item of ~names~ followed by ~!~, with ~forEach~`, {
    starter: `let names = ["Ann", "Bo"]\n`,
    expect: [`Ann!`, `Bo!`],
    rules: [{ test: /\.forEach\(/, msg: `use names.forEach(...)` }],
    solution: `let names = ["Ann", "Bo"]\nnames.forEach((n) => console.log(n + "!"))`,
    hints: [`names.forEach((n) => console.log(n + "!"))`],
    lines: 4,
  }),
  say([`~find~ gives back the first item that passes the test, not a list.`], { mood: 'think', demo: { code: `let nums = [4, 9, 12]\nconsole.log(nums.find((n) => n > 5))`, out: [`9`] } }),
  predict(`let a = [3, 8, 15, 20]\nconsole.log(a.find((n) => n > 10))`, `15`, `15 is the first item above 10. find stops there.`, OUT),
  blocks(`build code that keeps the numbers over 1`, [`let nums = [1, 2, 3]`, `let big = nums.filter((n) => n > 1)`, `console.log(big)`], { join: '\n', decoys: [`let big = nums.filter(n > 1)`], explain: `filter needs a function that returns true or false for one item.` }),
  bug(`this should keep the numbers under 3. which line is wrong?`, [`let a = [1, 2, 3, 4]`, `let small = a.map((n) => n < 3)`, `console.log(small)`], 1, `map changes every item, so you get true and false. to keep some items, use filter.`),
  fix(`it shows ~[ undefined, undefined, undefined ]~. fix it so it shows ~[ 2, 4, 6 ]~`, `let nums = [1, 2, 3]\nlet doubled = nums.map((n) => {\n  n * 2\n})\nconsole.log(doubled)`, {
    expect: [`[ 2, 4, 6 ]`],
    solution: `let nums = [1, 2, 3]\nlet doubled = nums.map((n) => {\n  return n * 2\n})\nconsole.log(doubled)`,
    hints: [`curly brackets on an arrow need an explicit return.`],
  }),
]);

const l10 = lesson('u6l10', 'AI wrote a loop', 'loops are where ai slips', [
  say([`loops are where ai code hides its mistakes. a loop that runs one round too many or too few looks perfectly fine, and still gives the wrong answer.`, `trace it with a small list and check the edges.`], { mood: 'think' }),
  predict(`let sum = 0\nfor (let i = 1; i < 5; i++) {\n  sum = sum + i\n}\nconsole.log(sum)`, `10`, `the ai wanted 1 to 5, but i < 5 stops at 4. 1 + 2 + 3 + 4 is 10.`, AI_OUT),
  mc(`the ai was asked for "add up 1 to 5". the loop uses ~i < 5~. is that right?`, `no, it stops at 4, so it needs <= 5`, [`yes, it adds 1 to 5`, `no, it runs forever`, `yes, 5 is included`], `< leaves the last number out. this is called an off by one mistake.`, { mono: true, title: `ai-wrote-this.js` }),
  fix(`the ai's loop should add ~1 to 5~ and show ~15~. fix it`, `let sum = 0\nfor (let i = 1; i < 5; i++) {\n  sum = sum + i\n}\nconsole.log(sum)`, {
    title: `ai-wrote-this.js`,
    expect: [`15`],
    solution: `let sum = 0\nfor (let i = 1; i <= 5; i++) {\n  sum = sum + i\n}\nconsole.log(sum)`,
    hints: [`let the loop reach 5.`],
  }),
  predict(`let a = [2, 4, 6]\nfor (let i = 0; i < a.length - 1; i++) {\n  console.log(a[i])\n}`, [`2`, `4`], `the - 1 stops the loop one round early, so the last item is skipped.`, { ...AI_OUT, prompt: `an ai wrote this to show every item. what does it print?` }),
  fix(`the ai skips the last item. fix it so it shows ~2 4 6~`, `let a = [2, 4, 6]\nfor (let i = 0; i < a.length - 1; i++) {\n  console.log(a[i])\n}`, {
    title: `ai-wrote-this.js`,
    expect: [`2`, `4`, `6`],
    solution: `let a = [2, 4, 6]\nfor (let i = 0; i < a.length; i++) {\n  console.log(a[i])\n}`,
    hints: [`i < a.length is already the right stop. remove the - 1.`],
  }),
  predict(`let nums = [-5, -2, -9]\nlet biggest = 0\nfor (const n of nums) {\n  if (n > biggest) {\n    biggest = n\n  }\n}\nconsole.log(biggest)`, `0`, `the ai started at 0, which is bigger than every number here. so it never changes. the real answer is -2.`, AI_OUT),
  fix(`the ai's ~biggest~ should show ~-2~. fix the starting value`, `let nums = [-5, -2, -9]\nlet biggest = 0\nfor (const n of nums) {\n  if (n > biggest) {\n    biggest = n\n  }\n}\nconsole.log(biggest)`, {
    title: `ai-wrote-this.js`,
    expect: [`-2`],
    solution: `let nums = [-5, -2, -9]\nlet biggest = nums[0]\nfor (const n of nums) {\n  if (n > biggest) {\n    biggest = n\n  }\n}\nconsole.log(biggest)`,
    hints: [`start from the first item instead of 0.`],
  }),
  mc(`what are good test lists for a loop an ai wrote?`, `an empty list, one item, and weird values like negatives`, [`only a long list`, `only the example it gave you`, `no tests, if it looks right`], `edges break loops. empty, one item and negatives find most mistakes.`),
  predict(`let nums = []\nlet sum = 0\nfor (const n of nums) {\n  sum = sum + n\n}\nconsole.log(sum / nums.length)`, `NaN`, `with no items the sum is 0 and the length is 0. zero divided by zero is NaN.`, AI_OUT),
  term(`write a safe ~avg~ function that takes ~nums~. it returns ~0~ for an empty list, otherwise the average. show ~avg([])~ then ~avg([2, 4])~`, {
    expect: [`0`, `3`],
    rules: [{ test: /function\s+avg\s*\(\s*nums\s*\)|avg\s*=\s*\(?\s*nums\s*\)?\s*=>/, msg: `start with: function avg(nums) {` }],
    solution: `function avg(nums) {\n  if (nums.length === 0) {\n    return 0\n  }\n  let sum = 0\n  for (const n of nums) {\n    sum = sum + n\n  }\n  return sum / nums.length\n}\nconsole.log(avg([]))\nconsole.log(avg([2, 4]))`,
    hints: [`check nums.length === 0 first and return 0.`],
    lines: 14,
  }),
  bug(`the ai says this shows every number. which line has the bug?`, [`let nums = [1, 2, 3]`, `for (let i = 1; i < nums.length; i++) {`, `  console.log(nums[i])`, `}`], 1, `it starts at index 1, so the first item is skipped. arrays start at 0.`),
]);

const CART1 = `function total(items) {\n  let sum = 0\n  for (const p of items) {\n    sum = sum + p\n  }\n  return sum\n}`;
const CART2 = `${CART1}\nfunction expensive(items) {\n  return items.filter((p) => p > 10)\n}`;

const l11 = lesson('u6l11', 'Mini project: shopping cart', 'arrays, loops and functions together', [
  say([`mini project. you'll build a tiny shopping cart. the cart is an array of prices, and small functions work on it.`], { mood: 'excited' }),
  term(`write a function ~total~ that takes ~items~ and returns the sum. show ~total([12, 5, 30])~`, {
    expect: [`47`],
    rules: [
      { test: /function\s+total\s*\(\s*items\s*\)/, msg: `start with: function total(items) {` },
      { test: /for\s*\(/, msg: `use a loop to add the prices.` },
    ],
    solution: `${CART1}\nconsole.log(total([12, 5, 30]))`,
    hints: [`let sum = 0, loop over items, return sum.`],
    lines: 11,
  }),
  term(`add a function ~expensive~ that takes ~items~ and returns only the prices over ~10~. show ~expensive([12, 5, 30])~`, {
    starter: `${CART1}\n`,
    expect: [`[ 12, 30 ]`],
    rules: [{ test: /function\s+expensive\s*\(\s*items\s*\)/, msg: `add: function expensive(items) {` }],
    solution: `${CART2}\nconsole.log(expensive([12, 5, 30]))`,
    hints: [`return items.filter((p) => p > 10)`],
    lines: 16,
  }),
  term(`add a function ~summary~ that takes ~items~ and shows ~items: 3~, ~total: 47~ and ~pricey: 2~ (how many cost over 10). call it with the cart`, {
    starter: `${CART2}\nlet cart = [12, 5, 30]\n`,
    expect: [`items: 3`, `total: 47`, `pricey: 2`],
    rules: [
      { test: /function\s+summary\s*\(\s*items\s*\)/, msg: `add: function summary(items) {` },
      { test: /expensive\(\s*items\s*\)/, msg: `reuse your helper: expensive(items)` },
      { test: /total\(\s*items\s*\)/, msg: `reuse your helper: total(items)` },
    ],
    solution: `${CART2}\nlet cart = [12, 5, 30]\nfunction summary(items) {\n  console.log("items: " + items.length)\n  console.log("total: " + total(items))\n  console.log("pricey: " + expensive(items).length)\n}\nsummary(cart)`,
    hints: [`items.length, total(items) and expensive(items).length`],
    lines: 22,
  }),
  predict(`let cart = [4, 6]\ncart.push(10)\nlet sum = 0\nfor (const p of cart) {\n  sum = sum + p\n}\nconsole.log(sum)`, `20`, `the cart is 4, 6, 10 after the push. they add up to 20.`, OUT),
  say([`nice. an array for the data, a loop to walk it, small functions to give each job a name. that is most of everyday programming.`], { mood: 'happy' }),
]);

const l12 = lesson('u6l12', 'Checkpoint', 'arrays and loops', [
  say([`last stretch of the unit. a mix of everything about arrays and loops.`], { mood: 'excited' }),
  predict(`let a = ["a", "b", "c", "d"]\nconsole.log(a[1])\nconsole.log(a.length)`, [`b`, `4`], `index 1 is the second item. four items means length 4.`, LINES),
  mc(`which one adds an item to the end of ~list~?`, `list.push("x")`, [`list.pop("x")`, `list.add("x")`, `list[end] = "x"`], `push goes onto the end of an array.`, { mono: true }),
  predict(`let t = 0\nfor (let i = 1; i <= 3; i++) {\n  t = t + i\n}\nconsole.log(t)`, `6`, `1 + 2 + 3 is 6.`, OUT),
  predict(`console.log([1, 2, 3, 4].filter((n) => n > 2))`, `[ 3, 4 ]`, `filter keeps the items that pass the test.`, { ...OUT, wrongs: [`[ 1, 2 ]`, `[ true, true ]`, `[ 2, 3, 4 ]`] }),
  mc(`~for (let i = 0; i < 4; i++)~ runs how many times?`, `4`, [`3`, `5`, `forever`], `i is 0, 1, 2, 3.`, { mono: true }),
  term(`show the last item of ~colors~`, {
    starter: `let colors = ["red", "green", "blue", "pink"]\n`,
    expect: [`pink`],
    rules: [{ test: /colors\s*\[\s*colors\.length\s*-\s*1\s*\]|colors\s*\[\s*3\s*\]|\.at\(\s*-1\s*\)/, msg: `the last index is length - 1.` }],
    solution: `let colors = ["red", "green", "blue", "pink"]\nconsole.log(colors[colors.length - 1])`,
    hints: [`colors[colors.length - 1]`],
    lines: 4,
  }),
  term(`show the total of ~nums~ using a loop`, {
    starter: `let nums = [3, 4, 5]\n`,
    expect: [`12`],
    rules: [{ test: /for\s*\(/, msg: `use a loop.` }],
    solution: `let nums = [3, 4, 5]\nlet sum = 0\nfor (const n of nums) {\n  sum = sum + n\n}\nconsole.log(sum)`,
    hints: [`let sum = 0, then add each item.`],
    lines: 9,
  }),
  fix(`it should show ~a b c~ but shows ~a b undefined~. fix it`, `let a = ["a", "b", "c"]\nfor (let i = 0; i <= a.length; i++) {\n  console.log(a[i])\n}`, {
    expect: [`a`, `b`, `c`],
    solution: `let a = ["a", "b", "c"]\nfor (let i = 0; i < a.length; i++) {\n  console.log(a[i])\n}`,
    hints: [`the loop runs one round too many.`],
  }),
  bug(`this should show every item and stop. which line is wrong?`, [`let list = [7, 8, 9]`, `let i = 0`, `while (i < list.length) {`, `  console.log(list[i])`, `  i = i - 1`, `}`], 4, `i goes down, so it can never reach the length. it needs to go up: i = i + 1.`),
  say([`that's unit 6. you can store lists, walk them, and total them up.`, `next up: objects, where you give every item its own labels.`], { mood: 'excited' }),
]);

export const unit6 = {
  id: 'u6',
  title: 'Unit 6',
  subtitle: 'Arrays and Loops',
  color: '#ffd23f',
  dark: '#d4a90f',
  icon: 'book',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12],
};
