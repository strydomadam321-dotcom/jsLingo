import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 4: Decisions, and reading code an AI wrote.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${

const OUT = { prompt: `type what shows up in the output` };
// steps shown as if an AI wrote the code, so the learner practices reading it before trusting it
const AI = { title: `ai-wrote-this.js` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const l1 = lesson('u4l1', 'True or false', 'the yes or no values', [
  say([`so far your code does the exact same thing every time. now it learns to choose.`, `choosing starts with a yes or no question. in code the answer is a boolean: ~true~ or ~false~.`], { mood: 'idle' }),
  say([`just those two. no quotes, all lowercase.`], { mood: 'think', demo: { code: `console.log(true)\nconsole.log(false)`, out: [`true`, `false`] } }),
  mc(`how many values can a boolean have?`, `two`, [`one`, `ten`, `as many as you want`], `a boolean is either true or false. nothing else.`),
  mc(`which one is a real boolean?`, `true`, [`"true"`, `True`, `yes`], `no quotes and all lowercase. "true" in quotes is just text.`, { mono: true }),
  predict(`console.log(false)`, `false`, `it prints the boolean as it is.`, OUT),
  term(`show the boolean ~true~`, {
    expect: [`true`],
    rules: [{ test: /console\.log\(\s*true\s*\)/, msg: `write console.log(true) with no quotes.` }],
    solution: `console.log(true)`,
    hints: [`console.log(true), no quotes.`],
  }),
  say([`booleans live in variables like anything else. people usually start the name with ~is~ or ~has~, so it reads like a question.`], { mood: 'happy', boxes: [{ name: 'isRaining', value: 'true' }] }),
  predict(`let isRaining = true\nconsole.log(isRaining)`, `true`, `the box holds true, so true shows.`, OUT),
  term(`make a variable ~isHungry~ that holds ~true~, then show it`, {
    expect: [`true`],
    rules: [
      { test: /let\s+isHungry\s*=\s*true/, msg: `make it with: let isHungry = true` },
      { test: /console\.log\(\s*isHungry\s*\)/, msg: `show it with console.log(isHungry).` },
    ],
    solution: `let isHungry = true\nconsole.log(isHungry)`,
    hints: [`let isHungry = true`, `then console.log(isHungry)`],
  }),
  bug(`one of these lines has a typo. which one?`, [`let a = true`, `let b = flase`, `console.log(a)`], 1, `~flase~ is not a word the computer knows. it must be ~false~.`),
  mc(`a variable is called ~isDone~ and holds ~false~. what does that most likely mean?`, `the thing is not finished yet`, [`the program crashed`, `the variable is empty`, `it holds the word done`], `is... names read like a question. isDone is false, so no, not done.`),
]);

const l2 = lesson('u4l2', 'Comparing', 'questions with true or false answers', [
  say([`the computer can compare things. you ask a question, it answers true or false.`, `the first one: ~===~ asks "are these exactly equal?".`], { mood: 'idle', demo: { code: `console.log(5 === 5)\nconsole.log(5 === 6)`, out: [`true`, `false`] } }),
  say([`careful. one ~=~ puts a value in a variable. three ~===~ compares two values. totally different jobs.`], { mood: 'oops' }),
  predict(`console.log(3 === 4)`, `false`, `3 is not exactly equal to 4.`, OUT),
  predict(`console.log("cat" === "cat")`, `true`, `same text on both sides, so true.`, OUT),
  mc(`which line asks if ~x~ is equal to 5?`, `x === 5`, [`x = 5`, `x equals 5`, `x := 5`], `three equals signs compare. one equals sign stores.`, { mono: true }),
  say([`~!==~ is the opposite: "is not equal to".`], { mood: 'think', demo: { code: `console.log(2 !== 3)`, out: [`true`] } }),
  say([`for sizes: ~>~ bigger, ~<~ smaller, ~>=~ bigger or equal, ~<=~ smaller or equal.`], { mood: 'happy' }),
  predict(`console.log(10 > 2)`, `true`, `10 is bigger than 2.`, OUT),
  predict(`console.log(5 >= 5)`, `true`, `>= means bigger or equal, and 5 equals 5.`, OUT),
  predict(`console.log(5 > 5)`, `false`, `> means strictly bigger. 5 is not bigger than itself.`, OUT),
  term(`show whether ~8~ is bigger than ~3~`, {
    expect: [`true`],
    rules: [{ test: /8\s*>\s*3/, msg: `compare with >: 8 > 3` }],
    solution: `console.log(8 > 3)`,
    hints: [`console.log(8 > 3)`],
  }),
  term(`make ~age~ hold ~15~. show whether it is at least ~13~`, {
    expect: [`true`],
    rules: [
      { test: /let\s+age\s*=\s*15/, msg: `start with let age = 15` },
      { test: /age\s*>=\s*13/, msg: `at least means bigger or equal: age >= 13` },
    ],
    solution: `let age = 15\nconsole.log(age >= 13)`,
    hints: [`console.log(age >= 13)`],
  }),
  say([`one more thing that trips everyone up. the type matters. the number ~5~ and the text ~"5"~ are not the same.`], { mood: 'think', demo: { code: `console.log(5 === "5")`, out: [`false`] } }),
  predict(`console.log("7" === 7)`, `false`, `one is text and one is a number, so they are not exactly equal.`, OUT),
  term(`show whether ~"cat"~ is equal to ~"dog"~`, {
    expect: [`false`],
    rules: [{ test: /["']cat["']\s*===\s*["']dog["']/, msg: `compare the two words with ===.` }],
    solution: `console.log("cat" === "dog")`,
    hints: [`console.log("cat" === "dog")`],
  }),
]);

const l3 = lesson('u4l3', 'if', 'run code only sometimes', [
  say([`here's where it gets fun. an ~if~ runs some code only when its question comes out true.`], { mood: 'excited' }),
  say([`~if~, then the question in round brackets, then the code to run inside curly brackets.`], { mood: 'think', code: `if (age >= 13) {\n  console.log("welcome")\n}` }),
  say([`if age is 15, the question is true, so the code inside runs.`], { mood: 'idle', demo: { code: `let age = 15\nif (age >= 13) {\n  console.log("welcome")\n}`, out: [`welcome`] } }),
  blocks(`build an if that shows ok when 5 is bigger than 2`, [`if (`, `5 > 2`, `) { `, `console.log("ok")`, ` }`], { decoys: [`5 = 2`, `else `], explain: `if, the question in round brackets, then the code in curly brackets.` }),
  predict(`let n = 5\nif (n > 3) {\n  console.log("big")\n}`, `big`, `5 is bigger than 3, so the code inside runs.`, OUT),
  predict(`let n = 1\nif (n > 3) {\n  console.log("big")\n}\nconsole.log("done")`, `done`, `1 is not bigger than 3, so the inside is skipped. the last line is outside the curly brackets, so it always runs.`, OUT),
  mc(`when does the code inside the curly brackets run?`, `only when the question is true`, [`always`, `only when the question is false`, `never`], `the if is a gate. true opens it, false keeps it shut.`),
  term(`~score~ is ~90~. show ~pass~, but only if score is bigger than ~50~`, {
    starter: `let score = 90\n`,
    lines: 5,
    expect: [`pass`],
    rules: [
      { test: /if\s*\(\s*score\s*>\s*50\s*\)/, msg: `start the check with: if (score > 50) {` },
      { test: /console\.log\(\s*["']pass["']\s*\)/, msg: `show it with console.log("pass") inside the curly brackets.` },
    ],
    solution: `let score = 90\nif (score > 50) {\n  console.log("pass")\n}`,
    hints: [`if (score > 50) {`, `put console.log("pass") inside, then close it with }`],
  }),
  bug(`this program crashes. which line is wrong?`, [`let x = 4`, `if x > 2 {`, `  console.log("yes")`, `}`], 1, `the question has to sit inside round brackets: ~if (x > 2) {~.`),
  predict(`let color = "red"\nif (color === "red") {\n  console.log("stop")\n}`, `stop`, `color holds "red", so the question is true.`, OUT),
  fix(`this should print ~pass~ but it doesn't. fix it`, `let score = 20\nif (score > 50) {\n  console.log("pass")\n}\nconsole.log("end")`, {
    expect: [`pass`, `end`],
    solution: `let score = 80\nif (score > 50) {\n  console.log("pass")\n}\nconsole.log("end")`,
    hints: [`score is 20, so the question is false. what number would make it true?`],
  }),
  term(`~temp~ is ~32~. show ~hot~ if temp is bigger than ~30~`, {
    starter: `let temp = 32\n`,
    lines: 5,
    expect: [`hot`],
    rules: [
      { test: /if\s*\(\s*temp\s*>\s*30\s*\)/, msg: `start the check with: if (temp > 30) {` },
      { test: /console\.log\(\s*["']hot["']\s*\)/, msg: `show it with console.log("hot") inside the curly brackets.` },
    ],
    solution: `let temp = 32\nif (temp > 30) {\n  console.log("hot")\n}`,
    hints: [`if (temp > 30) {`, `console.log("hot") goes inside`],
  }),
]);

const l4 = lesson('u4l4', 'else', 'what to do otherwise', [
  say([`an ~if~ only does something when the question is true. what about when it's false? that's ~else~.`], { mood: 'idle', code: `if (age >= 13) {\n  console.log("teen")\n} else {\n  console.log("kid")\n}` }),
  say([`exactly one of the two blocks runs. never both, never neither.`], { mood: 'think', demo: { code: `let age = 10\nif (age >= 13) {\n  console.log("teen")\n} else {\n  console.log("kid")\n}`, out: [`kid`] } }),
  predict(`let n = 9\nif (n > 5) {\n  console.log("big")\n} else {\n  console.log("small")\n}`, `big`, `9 is bigger than 5, so the if block runs.`, OUT),
  predict(`let n = 2\nif (n > 5) {\n  console.log("big")\n} else {\n  console.log("small")\n}`, `small`, `2 is not bigger than 5, so the else block runs.`, OUT),
  mc(`how many of the two blocks run in an if / else?`, `exactly one`, [`both`, `none`, `always the first one`], `the question decides. true means if, false means else.`),
  mc(`does ~else~ get its own question in round brackets?`, `no, it covers everything the if did not`, [`yes, always`, `only for numbers`, `only for text`], `else is the leftover. it has no question, just curly brackets.`),
  term(`~hour~ is ~20~. show ~morning~ if hour is under ~12~, otherwise show ~later~`, {
    starter: `let hour = 20\n`,
    lines: 7,
    expect: [`later`],
    rules: [
      { test: /if\s*\(\s*hour\s*<\s*12\s*\)/, msg: `start with: if (hour < 12) {` },
      { test: /else/, msg: `add an else block for the other case.` },
      { test: /["']morning["']/, msg: `show "morning" in the if block.` },
      { test: /["']later["']/, msg: `show "later" in the else block.` },
    ],
    solution: `let hour = 20\nif (hour < 12) {\n  console.log("morning")\n} else {\n  console.log("later")\n}`,
    hints: [`if (hour < 12) { ... } else { ... }`],
  }),
  bug(`one of these lines is wrong. which one?`, [`let ok = false`, `if (ok) {`, `  console.log("yes")`, `} else (`, `  console.log("no")`, `}`], 3, `else is followed by curly brackets, not round ones: ~} else {~.`),
  fix(`it crashes. fix it so it prints ~small~`, `let n = 7\nif (n > 10) {\n  console.log("big")\n} else {\n  console.log("small")\n`, {
    expect: [`small`],
    solution: `let n = 7\nif (n > 10) {\n  console.log("big")\n} else {\n  console.log("small")\n}`,
    hints: [`every { needs a } to close it. count them.`],
  }),
  predict(`let n = 9\nif (n % 2 === 0) {\n  console.log("even")\n} else {\n  console.log("odd")\n}`, `odd`, `9 % 2 leaves a remainder of 1, not 0, so it's odd.`, OUT),
  term(`~n~ is ~8~. show ~even~ if n is even, otherwise show ~odd~ (the ~%~ remainder trick from unit 2 helps)`, {
    starter: `let n = 8\n`,
    lines: 7,
    expect: [`even`],
    rules: [
      { test: /n\s*%\s*2\s*===\s*0/, msg: `an even number has no remainder when divided by 2: n % 2 === 0` },
      { test: /else/, msg: `add an else block for odd.` },
    ],
    solution: `let n = 8\nif (n % 2 === 0) {\n  console.log("even")\n} else {\n  console.log("odd")\n}`,
    hints: [`if (n % 2 === 0) { ... } else { ... }`],
  }),
]);

const l5 = lesson('u4l5', 'else if', 'more than two choices', [
  say([`two choices is not always enough. ~else if~ adds extra questions in the middle.`], { mood: 'idle', code: `if (score >= 90) {\n  console.log("A")\n} else if (score >= 70) {\n  console.log("B")\n} else {\n  console.log("C")\n}` }),
  say([`the computer goes top to bottom and stops at the first true question. the rest get skipped.`], { mood: 'think' }),
  predict(`let score = 75\nif (score >= 90) {\n  console.log("A")\n} else if (score >= 70) {\n  console.log("B")\n} else {\n  console.log("C")\n}`, `B`, `75 is not 90 or more, but it is 70 or more, so B.`, OUT),
  predict(`let score = 40\nif (score >= 90) {\n  console.log("A")\n} else if (score >= 70) {\n  console.log("B")\n} else {\n  console.log("C")\n}`, `C`, `no question was true, so the else catches it.`, OUT),
  mc(`how many blocks run in an if / else if / else chain?`, `exactly one`, [`all of them`, `as many as are true`, `none`], `the first true question wins and the rest are skipped.`),
  say([`so the order matters a lot. check the strictest question first.`], { mood: 'oops' }),
  predict(`let score = 95\nif (score >= 70) {\n  console.log("B")\n} else if (score >= 90) {\n  console.log("A")\n}`, `B`, `95 is 70 or more, so B runs first and A never gets a chance. strictest check goes first.`, OUT),
  fix(`this gives a 95 a B. it should print ~A~. fix the order`, `let score = 95\nif (score >= 70) {\n  console.log("B")\n} else if (score >= 90) {\n  console.log("A")\n} else {\n  console.log("C")\n}`, {
    expect: [`A`],
    solution: `let score = 95\nif (score >= 90) {\n  console.log("A")\n} else if (score >= 70) {\n  console.log("B")\n} else {\n  console.log("C")\n}`,
    hints: [`the 90 check has to come before the 70 check.`],
  }),
  term(`~light~ is ~"red"~. show ~go~ for green, ~slow~ for yellow, and ~stop~ for anything else`, {
    starter: `let light = "red"\n`,
    lines: 9,
    expect: [`stop`],
    rules: [
      { test: /if\s*\(\s*light\s*===\s*["']green["']\s*\)/, msg: `start with: if (light === "green") {` },
      { test: /else\s+if\s*\(\s*light\s*===\s*["']yellow["']\s*\)/, msg: `add: else if (light === "yellow") {` },
      { test: /else\s*\{[^}]*stop/, msg: `the last else should show "stop".` },
    ],
    solution: `let light = "red"\nif (light === "green") {\n  console.log("go")\n} else if (light === "yellow") {\n  console.log("slow")\n} else {\n  console.log("stop")\n}`,
    hints: [`if (light === "green") { ... } else if (light === "yellow") { ... } else { ... }`],
  }),
  term(`~age~ is ~70~. show ~child~ if under 13, ~adult~ if under 65, otherwise ~senior~`, {
    starter: `let age = 70\n`,
    lines: 9,
    expect: [`senior`],
    rules: [
      { test: /if\s*\(\s*age\s*<\s*13\s*\)/, msg: `start with: if (age < 13) {` },
      { test: /else\s+if\s*\(\s*age\s*<\s*65\s*\)/, msg: `add: else if (age < 65) {` },
    ],
    solution: `let age = 70\nif (age < 13) {\n  console.log("child")\n} else if (age < 65) {\n  console.log("adult")\n} else {\n  console.log("senior")\n}`,
    hints: [`three outcomes: if, else if, else.`],
  }),
]);

const l6 = lesson('u4l6', 'And, or, not', 'mixing questions together', [
  say([`sometimes one question isn't enough. ~&&~ means "and": both sides have to be true.`], { mood: 'idle', demo: { code: `console.log(true && true)\nconsole.log(true && false)`, out: [`true`, `false`] } }),
  say([`~||~ means "or": at least one side has to be true. two vertical bars, usually near the enter key.`], { mood: 'think', demo: { code: `console.log(true || false)\nconsole.log(false || false)`, out: [`true`, `false`] } }),
  say([`~!~ means "not". it flips true to false and false to true.`], { mood: 'happy', demo: { code: `console.log(!true)\nconsole.log(!false)`, out: [`false`, `true`] } }),
  predict(`console.log(5 > 3 && 2 > 4)`, `false`, `5 > 3 is true but 2 > 4 is false. and needs both.`, OUT),
  predict(`console.log(1 > 2 || 3 > 2)`, `true`, `the left is false but the right is true. or needs just one.`, OUT),
  predict(`console.log(!(4 > 1))`, `false`, `4 > 1 is true, and ! flips it to false.`, OUT),
  mc(`which one means "either one is enough"?`, `||`, [`&&`, `!`, `===`], `|| is or. one true side is enough.`, { mono: true }),
  predict(`let age = 20\nlet hasId = true\nif (age >= 18 && hasId) {\n  console.log("enter")\n} else {\n  console.log("no")\n}`, `enter`, `both are true: 20 is 18 or more, and hasId is true.`, OUT),
  predict(`let age = 20\nlet hasId = false\nif (age >= 18 && hasId) {\n  console.log("enter")\n} else {\n  console.log("no")\n}`, `no`, `hasId is false, and && needs both sides true.`, OUT),
  term(`~age~ is ~15~. show whether it is between ~13~ and ~19~ using ~&&~`, {
    starter: `let age = 15\n`,
    expect: [`true`],
    rules: [
      { test: /age\s*>=?\s*1[23]\s*&&\s*age\s*<=?\s*(19|20)/, msg: `two questions joined with &&: age >= 13 && age <= 19` },
    ],
    solution: `let age = 15\nconsole.log(age >= 13 && age <= 19)`,
    hints: [`console.log(age >= 13 && age <= 19)`],
  }),
  term(`~raining~ is ~false~. use ~!~ to show the opposite`, {
    starter: `let raining = false\n`,
    expect: [`true`],
    rules: [{ test: /!\s*raining/, msg: `put ! right before raining.` }],
    solution: `let raining = false\nconsole.log(!raining)`,
    hints: [`console.log(!raining)`],
  }),
  bug(`this crashes. which line is wrong?`, [`let a = 5`, `if (a > 1 && < 9) {`, `  console.log("in range")`, `}`], 1, `each side of && needs a full question of its own: ~a > 1 && a < 9~.`),
]);

const l7 = lesson('u4l7', 'AI wrote this', 'read it before you trust it', [
  say([`real talk: soon an ai will write code for you, and it will sound totally sure of itself.`, `your job is to read it before you run it. you can already read more than you think.`], { mood: 'idle' }),
  say([`here's code an ai wrote. no tricks, just read it top to bottom like the computer would.`], { mood: 'think', code: `let temp = 31\nif (temp > 30) {\n  console.log("too hot")\n} else if (temp > 18) {\n  console.log("nice")\n} else {\n  console.log("cold")\n}` }),
  predict(`let temp = 31\nif (temp > 30) {\n  console.log("too hot")\n} else if (temp > 18) {\n  console.log("nice")\n} else {\n  console.log("cold")\n}`, `too hot`, `31 is bigger than 30, so the first block runs and the rest are skipped.`, AI_OUT),
  mc(`what does this code depend on?`, `the value of temp`, [`the time of day`, `the console`, `nothing, it always prints the same thing`], `the only input is the temp variable. change it and the output can change.`, { code: `let temp = 31\nif (temp > 30) {\n  console.log("too hot")\n} else if (temp > 18) {\n  console.log("nice")\n} else {\n  console.log("cold")\n}`, ...AI }),
  say([`good readers ask: what happens at the edges? the exact number where one branch turns into the next.`], { mood: 'oops' }),
  mc(`what prints when ~temp~ is exactly ~30~?`, `nice`, [`too hot`, `cold`, `nothing`], `30 > 30 is false, so it moves on. 30 > 18 is true, so nice.`, { code: `let temp = 30\nif (temp > 30) {\n  console.log("too hot")\n} else if (temp > 18) {\n  console.log("nice")\n} else {\n  console.log("cold")\n}`, ...AI }),
  predict(`let age = 13\nlet price = 10\nif (age < 13) {\n  price = 5\n} else if (age > 65) {\n  price = 7\n}\nconsole.log(price)`, `10`, `13 is not under 13 and not over 65, so nothing changes. price stays 10.`, { prompt: `an ai wrote this. what price does a 13 year old pay?`, title: `ai-wrote-this.js` }),
  mc(`the ai says "65 year olds and over get the senior price". what does this code give a 65 year old?`, `10`, [`7`, `5`, `nothing`], `65 > 65 is false, so they pay the normal 10. the check should be >=. the ai got it wrong and sounded sure.`, { code: `let age = 65\nlet price = 10\nif (age < 13) {\n  price = 5\n} else if (age > 65) {\n  price = 7\n}\nconsole.log(price)`, ...AI }),
  bug(`the ai says "prints adult for anyone 18 or older". which line breaks that?`, [`let age = 18`, `if (age > 18) {`, `  console.log("adult")`, `} else {`, `  console.log("minor")`, `}`], 1, `age > 18 leaves out 18 itself. it should be age >= 18.`),
  mc(`what is the best way to test code like this?`, `try values right at the edges, like 12, 13, 65 and 66`, [`run it once with a normal value`, `trust it, an ai wrote it`, `read only the first line`], `bugs hide at the edges. one normal test misses them.`),
]);

const l8 = lesson('u4l8', 'Fix the AI code', 'find it, fix it, test it', [
  say([`ai code breaks all the time, in two ways: loudly (an error) or quietly (wrong answer, no error). the quiet ones are worse.`, `let's practice fixing both.`], { mood: 'idle' }),
  mc(`ai code throws an error. what do you read first?`, `the error message and its line number`, [`nothing, ask the ai again`, `the last line of the code`, `the whole thing twice`], `the message says what broke and the line number says where. start there.`),
  fix(`the ai forgot something. fix it so it prints ~hello~`, `let msg = hello\nconsole.log(msg)`, {
    expect: [`hello`],
    solution: `let msg = "hello"\nconsole.log(msg)`,
    hints: [`the error says hello is not defined. it's text, so it needs quotes.`],
  }),
  fix(`another crash. fix it so it prints ~pass~`, `let score = 80\nif score > 50 {\n  console.log("pass")\n}`, {
    expect: [`pass`],
    rules: [{ test: /if\s*\(\s*score\s*>\s*50\s*\)/, msg: `the question needs round brackets: if (score > 50) {` }],
    solution: `let score = 80\nif (score > 50) {\n  console.log("pass")\n}`,
    hints: [`look at the if line. what's missing around the question?`],
  }),
  say([`now a quiet one. no error at all, but the answer is wrong. these only show up if you check the output.`], { mood: 'oops' }),
  fix(`a 17 year old should print ~minor~. the ai's code prints something else. fix it`, `let age = 17\nif (age = 18) {\n  console.log("adult")\n} else {\n  console.log("minor")\n}`, {
    expect: [`minor`],
    rules: [{ test: /age\s*(===|>=)\s*18/, msg: `to compare you need three equals signs: age === 18, or use >=. one = stores a value.` }],
    solution: `let age = 17\nif (age >= 18) {\n  console.log("adult")\n} else {\n  console.log("minor")\n}`,
    hints: [`one = puts 18 into age, it doesn't ask a question. what should it be?`],
  }),
  fix(`you need to be 18 or older and have a ticket. right now everyone gets in. fix it`, `let age = 20\nlet hasTicket = false\nif (age >= 18 || hasTicket) {\n  console.log("enter")\n} else {\n  console.log("no entry")\n}`, {
    expect: [`no entry`],
    rules: [{ test: /&&/, msg: `both things must be true, so use && instead of ||.` }],
    solution: `let age = 20\nlet hasTicket = false\nif (age >= 18 && hasTicket) {\n  console.log("enter")\n} else {\n  console.log("no entry")\n}`,
    hints: [`|| lets either one through. which one means both?`],
  }),
  fix(`an 18 year old should print ~adult~. fix the edge`, `let age = 18\nif (age > 18) {\n  console.log("adult")\n} else {\n  console.log("minor")\n}`, {
    expect: [`adult`],
    rules: [{ test: /age\s*>=\s*18/, msg: `18 counts as an adult. use >= instead of >.` }],
    solution: `let age = 18\nif (age >= 18) {\n  console.log("adult")\n} else {\n  console.log("minor")\n}`,
    hints: [`> leaves out 18 itself. which sign includes it?`],
  }),
  fix(`the answer is ~yes~ and it should print ~correct~. fix it`, `let answer = "yes"\nif (answer === "Yes") {\n  console.log("correct")\n} else {\n  console.log("wrong")\n}`, {
    expect: [`correct`],
    solution: `let answer = "yes"\nif (answer === "yes") {\n  console.log("correct")\n} else {\n  console.log("wrong")\n}`,
    hints: [`capital letters matter. "yes" and "Yes" are different text.`],
  }),
  mc(`you fixed a bug. what's the smart next step?`, `run it again with values near the edge`, [`assume it works now`, `delete the code`, `change every number`], `fixing one thing can break another. test the edges again.`),
]);

const l9 = lesson('u4l9', 'Mini project: ticket check', 'a gate that decides who gets in', [
  say([`time to build something. a ticket checker that decides who gets in.`, `we'll build it up in small steps.`], { mood: 'excited' }),
  term(`make ~age~ hold ~20~ and ~hasTicket~ hold ~true~. then show the text ~age: 20~ using a template string`, {
    expect: [`age: 20`],
    rules: [
      { test: /let\s+age\s*=\s*20/, msg: `make age with: let age = 20` },
      { test: /let\s+hasTicket\s*=\s*true/, msg: `make hasTicket with: let hasTicket = true` },
      { test: /`age: \$\{\s*age\s*\}`/, msg: `use backticks and \${age}: \`age: \${age}\`` },
    ],
    solution: `let age = 20\nlet hasTicket = true\nconsole.log(\`age: \${age}\`)`,
    hints: [`console.log(\`age: \${age}\`)`],
  }),
  term(`add an if / else. when age is 18 or more and hasTicket is true, show ~welcome~, otherwise ~sorry~`, {
    starter: `let age = 20\nlet hasTicket = true\nconsole.log(\`age: \${age}\`)\n`,
    lines: 10,
    expect: [`age: 20`, `welcome`],
    rules: [
      { test: /if\s*\(\s*age\s*>=\s*18\s*&&\s*hasTicket\s*\)/, msg: `the question: if (age >= 18 && hasTicket) {` },
      { test: /else/, msg: `add an else that shows "sorry".` },
    ],
    solution: `let age = 20\nlet hasTicket = true\nconsole.log(\`age: \${age}\`)\nif (age >= 18 && hasTicket) {\n  console.log("welcome")\n} else {\n  console.log("sorry")\n}`,
    hints: [`if (age >= 18 && hasTicket) { ... } else { ... }`],
  }),
  predict(`let age = 20\nlet hasTicket = false\nif (age >= 18 && hasTicket) {\n  console.log("welcome")\n} else {\n  console.log("sorry")\n}`, `sorry`, `hasTicket is false, so the and fails and else runs.`, OUT),
  mc(`age is exactly ~18~ and hasTicket is ~true~. do they get in?`, `yes`, [`no`, `it crashes`, `it depends on the weather`], `age >= 18 includes 18 itself.`),
  say([`now make it smarter. different messages for different problems.`], { mood: 'think' }),
  term(`~age~ is ~16~, ~hasTicket~ is ~true~. show ~too young~ if age is under 18, else if there is no ticket show ~need a ticket~, otherwise show ~welcome~`, {
    starter: `let age = 16\nlet hasTicket = true\n`,
    lines: 11,
    expect: [`too young`],
    rules: [
      { test: /if\s*\(\s*age\s*<\s*18\s*\)/, msg: `start with: if (age < 18) {` },
      { test: /else\s+if\s*\(\s*!\s*hasTicket\s*\)/, msg: `then: else if (!hasTicket) {` },
    ],
    solution: `let age = 16\nlet hasTicket = true\nif (age < 18) {\n  console.log("too young")\n} else if (!hasTicket) {\n  console.log("need a ticket")\n} else {\n  console.log("welcome")\n}`,
    hints: [`three outcomes: if, else if, else.`],
  }),
  predict(`let age = 30\nlet hasTicket = false\nif (age < 18) {\n  console.log("too young")\n} else if (!hasTicket) {\n  console.log("need a ticket")\n} else {\n  console.log("welcome")\n}`, `need a ticket`, `30 is not under 18. then !hasTicket is !false, which is true, so need a ticket.`, OUT),
  fix(`change the values so this prints ~welcome~`, `let age = 16\nlet hasTicket = false\nif (age < 18) {\n  console.log("too young")\n} else if (!hasTicket) {\n  console.log("need a ticket")\n} else {\n  console.log("welcome")\n}`, {
    expect: [`welcome`],
    solution: `let age = 25\nlet hasTicket = true\nif (age < 18) {\n  console.log("too young")\n} else if (!hasTicket) {\n  console.log("need a ticket")\n} else {\n  console.log("welcome")\n}`,
    hints: [`you need to be 18 or older and have a ticket. change both values.`],
  }),
  say([`you just built a real decision tree. that's the same shape as login checks, shipping rules and game logic.`], { mood: 'happy' }),
], { parts: 2 });

const l10 = lesson('u4l10', 'Checkpoint', 'decisions and ai code', [
  say([`last stretch of the unit. a mix of everything: booleans, comparing, if / else, and reading ai code.`], { mood: 'excited' }),
  predict(`console.log(7 >= 7)`, `true`, `>= includes equal.`, OUT),
  predict(`console.log("a" !== "a")`, `false`, `they are equal, so "not equal" is false.`, OUT),
  mc(`which one compares instead of storing?`, `score === 10`, [`score = 10`, `let score = 10`, `score += 10`], `three equals signs ask a question.`, { mono: true }),
  predict(`let n = 4\nif (n > 10) {\n  console.log("a")\n} else if (n > 3) {\n  console.log("b")\n} else {\n  console.log("c")\n}`, `b`, `4 is not over 10, but it is over 3, so b.`, OUT),
  predict(`console.log(true && !false)`, `true`, `!false is true, and true && true is true.`, OUT),
  term(`~coins~ is ~5~. show ~rich~ if coins is bigger than ~3~, otherwise ~broke~`, {
    starter: `let coins = 5\n`,
    lines: 7,
    expect: [`rich`],
    rules: [
      { test: /if\s*\(\s*coins\s*>\s*3\s*\)/, msg: `start with: if (coins > 3) {` },
      { test: /else/, msg: `add an else for broke.` },
    ],
    solution: `let coins = 5\nif (coins > 3) {\n  console.log("rich")\n} else {\n  console.log("broke")\n}`,
    hints: [`if (coins > 3) { ... } else { ... }`],
  }),
  predict(`let size = "large"\nlet price = 5\nif (size === "large") {\n  price = price + 2\n}\nconsole.log(price)`, `7`, `size is large, so the if block adds 2. 5 + 2 is 7.`, AI_OUT),
  bug(`the ai says "shows free for kids under 12". which line is wrong?`, [`let age = 12`, `if (age <= 12) {`, `  console.log("free")`, `}`], 1, `under 12 means age < 12. <= lets 12 year olds in too.`),
  fix(`it should print ~ok~ only for a score of 50 or more. fix it`, `let score = 50\nif (score > 50) {\n  console.log("ok")\n} else {\n  console.log("no")\n}`, {
    expect: [`ok`],
    rules: [{ test: /score\s*>=\s*50/, msg: `50 should count. use >=.` }],
    solution: `let score = 50\nif (score >= 50) {\n  console.log("ok")\n} else {\n  console.log("no")\n}`,
    hints: [`what happens at exactly 50?`],
  }),
  mc(`an ai gives you code and says "this works for every input". what do you do?`, `test it with edge values yourself`, [`believe it`, `run it once and stop`, `ask it to say it again`], `it can sound sure and still be wrong. you check.`),
  term(`~a~ is ~6~. show ~yes~ if a is bigger than ~5~ and smaller than ~10~, otherwise ~no~`, {
    starter: `let a = 6\n`,
    lines: 7,
    expect: [`yes`],
    rules: [
      { test: /a\s*>\s*5\s*&&\s*a\s*<\s*10/, msg: `join the two questions with &&: a > 5 && a < 10` },
      { test: /else/, msg: `add an else for no.` },
    ],
    solution: `let a = 6\nif (a > 5 && a < 10) {\n  console.log("yes")\n} else {\n  console.log("no")\n}`,
    hints: [`if (a > 5 && a < 10) { ... } else { ... }`],
  }),
  say([`unit 4 done. your code can choose now, and you can read what an ai writes before you trust it.`, `next up: functions, where you package code to reuse it.`], { mood: 'excited' }),
]);

export const unit4 = {
  id: 'u4',
  title: 'Unit 4',
  subtitle: 'Decisions',
  color: '#4cc9f0',
  dark: '#2a9bc2',
  icon: 'bulb',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10],
};
