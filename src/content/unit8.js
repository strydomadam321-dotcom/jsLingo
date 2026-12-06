import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 8: Errors and debugging.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${
// The phone and the browser word built in error messages differently. So lessons print e.name or messages we wrote
// ourselves (throw new Error("...")), never the message of an error the engine made.

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const ERROR_KINDS = {
  kind: 'cards',
  items: [
    { title: 'SyntaxError', text: 'the code is written wrong. a missing quote, bracket or comma.', code: 'console.log("hi)', tone: 'red' },
    { title: 'ReferenceError', text: 'a name the computer has never heard of. a typo, or not made yet.', code: 'console.log(scor)', tone: 'red' },
    { title: 'TypeError', text: 'the right idea on the wrong kind of value, like reading from undefined.', code: 'let a = undefined\na.name', tone: 'red' },
    { title: 'RangeError', text: 'a number that is not allowed here.', code: 'new Array(-1)', tone: 'red' },
  ],
};

const l1 = lesson('u8l1', 'Reading errors', 'what the red text really says', [
  say([`errors are not the computer being rude. they are the computer telling you exactly what it could not do.`, `every error has a name, a message and a place. read those three and you already know most of the fix.`], { mood: 'idle' }),
  say([`there are only a few names you will meet again and again.`], { mood: 'think', visual: ERROR_KINDS }),
  say([`a SyntaxError means the computer could not even read your code. nothing runs at all.`], { mood: 'happy', demo: { code: `console.log("hi)`, out: [], error: { title: 'SyntaxError: the code is written wrong' } } }),
  say([`a ReferenceError means you used a name that does not exist. the usual cause is a typo.`], { mood: 'think', demo: { code: `let score = 5\nconsole.log(scor)`, out: [], error: { title: 'ReferenceError: scor is not defined' } } }),
  say([`a TypeError means the value is the wrong kind for what you tried. reading a property from undefined is the classic one.`], { mood: 'excited', demo: { code: `let user = undefined\nconsole.log(user.name)`, out: [], error: { title: "TypeError: Cannot read properties of undefined (reading 'name')" } } }),
  mc(`what does ~ReferenceError: scor is not defined~ mean?`, `the computer has never heard of scor`, [`scor is the wrong type`, `a bracket is missing`, `scor is too big`], `not defined means there is no variable with that name. look for a typo.`),
  mc(`which error does this cause?`, `SyntaxError`, [`ReferenceError`, `TypeError`, `RangeError`], `the quote is never closed, so the computer cannot read the line at all.`, { code: `console.log("hi)`, mono: true }),
  mc(`which error does this cause?`, `TypeError`, [`SyntaxError`, `ReferenceError`, `RangeError`], `a is null, and you cannot read length from null. right idea, wrong kind of value.`, { code: `let a = null\nconsole.log(a.length)`, mono: true }),
  mc(`which error does this cause?`, `ReferenceError`, [`SyntaxError`, `TypeError`, `RangeError`], `consol is not a name the computer knows. it is a typo of console.`, { code: `consol.log("hi")`, mono: true }),
  bug(`this crashes with a ReferenceError. which line?`, [`let name = "Ada"`, `console.log(nmae)`, `console.log("done")`], 1, `nmae is a typo of name. the computer has no variable called nmae.`),
  fix(`it crashes with a ReferenceError. fix it so it shows ~10~`, `let price = 5\nconsole.log(pirce * 2)`, {
    expect: [`10`],
    solution: `let price = 5\nconsole.log(price * 2)`,
    hints: [`compare the two spellings of price.`],
  }),
  fix(`it crashes with a SyntaxError. fix it so it shows ~3~`, `let items = [1, 2, 3\nconsole.log(items.length)`, {
    expect: [`3`],
    solution: `let items = [1, 2, 3]\nconsole.log(items.length)`,
    hints: [`the square bracket was opened but never closed.`],
  }),
  fix(`it crashes with a TypeError. make ~text~ an empty text so it shows ~0~`, `let text = null\nconsole.log(text.length)`, {
    expect: [`0`],
    solution: `let text = ""\nconsole.log(text.length)`,
    hints: [`null has no length. an empty piece of text does.`],
  }),
]);

const l2 = lesson('u8l2', 'Where it broke', 'the chain of calls', [
  say([`functions call other functions. when something crashes deep inside, the error report lists the whole chain, newest first. it is called the call stack.`], { mood: 'idle' }),
  say([`here ~main~ called ~calc~, which called ~add~. the crash happened in add. the top of the pile is where it broke. the ones below are how you got there.`], {
    mood: 'think',
    visual: {
      kind: 'stack',
      frames: [
        { title: 'add()', sub: 'crashed here', tone: 'red' },
        { title: 'calc()', sub: 'called add' },
        { title: 'main()', sub: 'called calc' },
      ],
    },
  }),
  mc(`which function was running when it crashed?`, `add`, [`main`, `calc`, `all of them equally`], `the top of the stack is the newest call, and that is where the crash happened.`, {
    visual: {
      kind: 'stack',
      frames: [
        { title: 'add()', sub: 'crashed here', tone: 'red' },
        { title: 'calc()', sub: 'called add' },
        { title: 'main()', sub: 'called calc' },
      ],
    },
  }),
  mc(`this report lists ~save~ above ~submit~. which one called the other?`, `submit called save`, [`save called submit`, `they were called at the same time`, `neither`], `the pile grows upward. what is below called what is above it.`, {
    visual: { kind: 'stack', frames: [{ title: 'save()', sub: 'crashed here', tone: 'red' }, { title: 'submit()', sub: 'called save' }, { title: 'main()', sub: 'called submit' }] },
  }),
  say([`one more thing. the line in the report is where the computer noticed the problem. the real mistake can be earlier.`], { mood: 'happy' }),
  mc(`this crashes on the last line. which line really caused it?`, `line 2, the key is spelled wrong`, [`line 1`, `line 3, the one that crashed`, `none of them`], `user.nme is undefined, and line 3 only noticed when it tried to use it. the cause is on line 2.`, {
    code: `let user = { name: "Ann" }\nlet n = user.nme\nconsole.log(n.toUpperCase())`,
    mono: true,
  }),
  bug(`the crash is reported on the last line. which line is the real mistake?`, [`let list = [1, 2, 3]`, `let first = list[3]`, `console.log(first + 1)`], 1, `list has indexes 0, 1 and 2. list[3] is undefined, and the next line then does maths with it.`),
  predict(`let list = [1, 2, 3]\nlet first = list[3]\nconsole.log(first + 1)`, `NaN`, `this one does not even crash. undefined plus 1 is NaN. a wrong value can travel a long way before anything breaks.`, OUT),
  fix(`the report points at the last line, but the cause is above. fix it so it shows ~ANN~`, `let user = { name: "Ann" }\nlet n = user.nme\nconsole.log(n.toUpperCase())`, {
    expect: [`ANN`],
    solution: `let user = { name: "Ann" }\nlet n = user.name\nconsole.log(n.toUpperCase())`,
    hints: [`read the property name again, letter by letter.`],
  }),
  fix(`~calc~ crashes. fix it so the program shows ~7~`, `function add(a, b) {\n  return a + b\n}\nfunction calc() {\n  return ad(3, 4)\n}\nconsole.log(calc())`, {
    expect: [`7`],
    solution: `function add(a, b) {\n  return a + b\n}\nfunction calc() {\n  return add(3, 4)\n}\nconsole.log(calc())`,
    hints: [`one function name is misspelled inside calc.`],
  }),
  mc(`an error report says ~at line 12~. where do you look first?`, `line 12, then the lines just before it`, [`only line 1`, `the last line of the file`, `nowhere, the number does not matter`], `that line is where it was noticed. the cause is on it or just above it.`),
]);

const l3 = lesson('u8l3', 'Debug with logs', 'a flashlight for your code', [
  say([`when the result is wrong but there is no error, you need to see inside the code. the easiest tool you already know: console.log.`], { mood: 'idle' }),
  say([`put a label in front, so you know which log is which. console.log takes as many things as you like, separated by commas.`], { mood: 'think', demo: { code: `let price = 20\nlet qty = 3\nconsole.log("price:", price)\nconsole.log("qty:", qty)\nconsole.log("total:", price * qty)`, out: [`price: 20`, `qty: 3`, `total: 60`] } }),
  predict(`let a = 4\nlet b = 5\nconsole.log("a:", a, "b:", b)`, `a: 4 b: 5`, `every value is shown with a space between them.`, OUT),
  say([`in a loop, log inside it to watch a value change round by round.`], { mood: 'happy', demo: { code: `let sum = 0\nfor (let i = 1; i <= 3; i++) {\n  sum = sum + i\n  console.log("i:", i, "sum:", sum)\n}`, out: [`i: 1 sum: 1`, `i: 2 sum: 3`, `i: 3 sum: 6`] } }),
  predict(`let n = 1\nfor (let i = 0; i < 3; i++) {\n  n = n * 2\n  console.log("n:", n)\n}`, [`n: 2`, `n: 4`, `n: 8`], `n doubles each round, and the log shows it every time.`, LINES),
  say([`a log can also show the kind of value. a number in quotes looks the same as a number, until you check its type.`], { mood: 'excited', demo: { code: `let x = "10"\nconsole.log(x)\nconsole.log("type:", typeof x)`, out: [`10`, `type: string`] } }),
  predict(`let x = "5"\nconsole.log(typeof x)\nconsole.log(typeof (x * 1))`, [`string`, `number`], `x is text. multiplying by 1 turns it into a number.`, LINES),
  say([`the debug loop: say what you expect, log what is really there, find the first place they differ, fix that, run again.`], {
    mood: 'think',
    visual: { kind: 'steps', items: [`say what you expect to see`, `log what is really there`, `find the first place they differ`, `fix that one thing`, `run it again`] },
  }),
  term(`watch the loop. add ~console.log("n:", n)~ as the first line inside it, so every round shows ~n~ before the total at the end`, {
    starter: `let total = 0\nfor (let n = 1; n <= 4; n++) {\n  total = total + n\n}\nconsole.log("total:", total)`,
    expect: [`n: 1`, `n: 2`, `n: 3`, `n: 4`, `total: 10`],
    rules: [{ test: /console\.log\(\s*["']n:["']\s*,\s*n\s*\)/, msg: `add a log inside the loop: console.log("n:", n)` }],
    solution: `let total = 0\nfor (let n = 1; n <= 4; n++) {\n  console.log("n:", n)\n  total = total + n\n}\nconsole.log("total:", total)`,
    hints: [`put the log line between the { of the loop and the total = line.`],
    lines: 8,
  }),
  mc(`the logs show ~price: "10"~ with quote marks. what is likely wrong?`, `price is text, not a number`, [`price is too big`, `price is missing`, `the log is broken`], `quote marks in a log mean it is a string. maths with strings goes wrong.`),
  fix(`it should show ~15~ but shows ~105~ because price is text. fix it`, `let price = "10"\nconsole.log(price + 5)`, {
    expect: [`15`],
    solution: `let price = "10"\nconsole.log(Number(price) + 5)`,
    hints: [`turn price into a number first with Number(price).`],
  }),
  mc(`when you are done fixing the bug, what should you do with your extra logs?`, `remove them`, [`leave them in forever`, `add more`, `make them bigger`], `logs are scaffolding. they help while you build, then they get taken down.`),
]);

const l4 = lesson('u8l4', 'Hunting a bug', 'a plan instead of guessing', [
  say([`most beginners guess: change something, run, change something else, run. it works sometimes, and wastes a lot of time. a plan is faster.`], { mood: 'idle' }),
  say([`four moves that work on almost every bug.`], {
    mood: 'think',
    visual: { kind: 'steps', items: [`make it happen every time`, `shrink the code until only the bug is left`, `cut the problem in half again and again`, `explain it out loud, line by line`] },
  }),
  mc(`what should you do first when you meet a bug?`, `make it happen the same way every time`, [`rewrite everything`, `ask someone to fix it`, `change random things`], `a bug you cannot repeat is a bug you cannot test a fix for.`),
  say([`shrinking: copy the problem into a tiny file and delete everything that does not matter. if the bug stays, you are close.`], { mood: 'happy' }),
  say([`cutting in half: if 20 lines misbehave, the bug is in the first half or the second half. check the middle with a log. then repeat on the half that is wrong.`], {
    mood: 'excited',
    visual: {
      kind: 'flow',
      nodes: [
        { title: '20 lines', sub: 'something is wrong', tone: 'red' },
        { title: 'log at line 10', sub: 'is it right here?', tone: 'yellow' },
        [
          { title: 'yes', sub: 'bug is in the lower half', tone: 'mint' },
          { title: 'no', sub: 'bug is in the upper half', tone: 'cyan' },
        ],
        { title: '10 lines left', sub: 'do it again', tone: 'mint' },
      ],
      labels: ['add a log', 'check it', 'keep that half'],
    },
  }),
  mc(`the program has 8 steps and the final answer is wrong. where do you log first?`, `after step 4, the middle`, [`after step 1`, `after step 8`, `at the very top`], `the middle splits the problem in half. one log tells you which half to keep looking in.`),
  say([`the last move sounds silly and works: explain the code out loud, line by line, to a rubber duck or to nobody. you often hear the mistake while you talk.`], { mood: 'think' }),
  fix(`this should show the total ~9~. cut the problem down: the bug is in just one line`, `let prices = [2, 3, 4]\nlet total = 0\nfor (let i = 0; i <= prices.length; i++) {\n  total = total + prices[i]\n}\nconsole.log(total)`, {
    expect: [`9`],
    solution: `let prices = [2, 3, 4]\nlet total = 0\nfor (let i = 0; i < prices.length; i++) {\n  total = total + prices[i]\n}\nconsole.log(total)`,
    hints: [`the loop reads one spot past the end of the array. that adds undefined.`],
  }),
  predict(`let prices = [2, 3, 4]\nlet total = 0\nfor (let i = 0; i <= prices.length; i++) {\n  total = total + prices[i]\n}\nconsole.log(total)`, `NaN`, `the last round adds undefined, and 9 plus undefined is NaN. a NaN is a hint that something missing got into the maths.`, OUT),
  bug(`this should show the biggest number. which line is wrong?`, [`let nums = [4, 9, 2]`, `let big = 0`, `for (const n of nums) {`, `  if (n < big) {`, `    big = n`, `  }`, `}`, `console.log(big)`], 3, `the test is the wrong way round. it should only update big when n is bigger: n > big.`),
  fix(`~big~ should be ~9~. fix the one wrong line`, `let nums = [4, 9, 2]\nlet big = 0\nfor (const n of nums) {\n  if (n < big) {\n    big = n\n  }\n}\nconsole.log(big)`, {
    expect: [`9`],
    solution: `let nums = [4, 9, 2]\nlet big = 0\nfor (const n of nums) {\n  if (n > big) {\n    big = n\n  }\n}\nconsole.log(big)`,
    hints: [`flip the comparison.`],
  }),
  mc(`a bug only happens with some inputs. what is the best next step?`, `find one input that always breaks it, and test with that`, [`give up`, `hope it goes away`, `rewrite the whole file`], `a reliable failing input turns a mystery into a test.`),
]);

const l5 = lesson('u8l5', 'try and catch', 'handle a crash instead of dying', [
  say([`normally an error stops the whole program. but some errors are not your fault: bad text from a user, a file that is missing. you cannot always prevent them, so you handle them.`], { mood: 'idle' }),
  say([`put risky code in ~try~. if it crashes, the computer jumps to ~catch~ instead of dying. then the program carries on.`], {
    mood: 'think',
    visual: {
      kind: 'flow',
      nodes: [
        { title: 'try { ... }', sub: 'run the risky code', tone: 'cyan' },
        [
          { title: 'no error', sub: 'skip catch', tone: 'mint' },
          { title: 'error!', sub: 'jump to catch', tone: 'red' },
        ],
        { title: 'finally { ... }', sub: 'runs either way', tone: 'yellow' },
        { title: 'the program goes on', tone: 'gray' },
      ],
      labels: ['', '', ''],
    },
  }),
  say([`the ~e~ in ~catch (e)~ holds the error. ~e.name~ is its kind.`], {
    mood: 'happy',
    demo: { code: `try {\n  JSON.parse("{oops")\n  console.log("fine")\n} catch (e) {\n  console.log("caught", e.name)\n}\nconsole.log("still running")`, out: [`caught SyntaxError`, `still running`] },
  }),
  predict(`try {\n  console.log("a")\n} catch (e) {\n  console.log("b")\n}\nconsole.log("c")`, [`a`, `c`], `nothing went wrong, so catch is skipped.`, LINES),
  predict(`try {\n  console.log("a")\n  JSON.parse("nope")\n  console.log("b")\n} catch (e) {\n  console.log("c")\n}`, [`a`, `c`], `the crash jumps straight to catch. the b line never runs.`, LINES),
  say([`~finally~ is for cleanup. it runs whether or not something crashed.`], { mood: 'excited' }),
  predict(`try {\n  console.log("work")\n} catch (e) {\n  console.log("oops")\n} finally {\n  console.log("done")\n}`, [`work`, `done`], `no error, so no catch. finally runs anyway.`, LINES),
  predict(`try {\n  JSON.parse("{")\n} catch (e) {\n  console.log("oops")\n} finally {\n  console.log("done")\n}`, [`oops`, `done`], `the crash went to catch, then finally ran.`, LINES),
  mc(`does the code after a try/catch run when the try crashed?`, `yes, the program carries on`, [`no, it stops`, `only if you ask`, `only the catch part runs`], `that is the whole point. the crash is handled, so the program keeps going.`),
  term(`this crashes because ~user~ is null. wrap the risky line in ~try~ and ~catch~, and show ~oops~ when it fails`, {
    starter: `let user = null\nconsole.log(user.name)\n`,
    expect: [`oops`],
    rules: [{ test: /try\s*\{/, msg: `start with: try {` }, { test: /catch\s*(\(\s*\w*\s*\))?\s*\{/, msg: `then add: catch (e) {` }],
    solution: `let user = null\ntry {\n  console.log(user.name)\n} catch (e) {\n  console.log("oops")\n}`,
    hints: [`try { console.log(user.name) } catch (e) { console.log("oops") }`],
    lines: 8,
  }),
  term(`parse the text with ~JSON.parse~. if it works show ~ok~, if it crashes show ~bad json~. then always show ~done~`, {
    starter: `let text = "{broken"\n`,
    expect: [`bad json`, `done`],
    rules: [{ test: /try\s*\{/, msg: `start with try {` }, { test: /finally\s*\{/, msg: `end with finally { ... }` }],
    solution: `let text = "{broken"\ntry {\n  JSON.parse(text)\n  console.log("ok")\n} catch (e) {\n  console.log("bad json")\n} finally {\n  console.log("done")\n}`,
    hints: [`try { JSON.parse(text) ... } catch (e) { ... } finally { ... }`],
    lines: 12,
  }),
  blocks(`build a try and catch that shows ~fail~ when it crashes`, [`try {`, `  JSON.parse("{")`, `} catch (e) {`, `  console.log("fail")`, `}`], { join: '\n', decoys: [`} catch {{`, `try catch {`], explain: `try { ... } catch (e) { ... } is the shape.` }),
  fix(`it crashes with a SyntaxError. fix it so it shows ~caught~`, `try {\n  JSON.parse("{")\n}\nconsole.log("caught")`, {
    expect: [`caught`],
    solution: `try {\n  JSON.parse("{")\n} catch (e) {\n  console.log("caught")\n}`,
    hints: [`a try needs a catch (or a finally) right after it.`],
  }),
]);

const l6 = lesson('u8l6', 'Throwing errors', 'raise your own', [
  say([`catching is half of it. sometimes your own function should refuse bad input. for that you throw an error yourself.`], { mood: 'idle' }),
  say([`~throw new Error("message")~ stops the function right there, like a return that means "this cannot work".`], { mood: 'think', demo: { code: `function setAge(age) {\n  if (age < 0) {\n    throw new Error("age cannot be negative")\n  }\n  return age\n}\nconsole.log(setAge(5))\nconsole.log(setAge(-1))`, out: [`5`], error: { title: 'Error: age cannot be negative' } } }),
  say([`whoever calls the function can catch it. ~e.message~ is the text you wrote.`], { mood: 'happy', demo: { code: `function setAge(age) {\n  if (age < 0) {\n    throw new Error("age cannot be negative")\n  }\n  return age\n}\ntry {\n  setAge(-1)\n} catch (e) {\n  console.log("problem: " + e.message)\n}`, out: [`problem: age cannot be negative`] } }),
  predict(`function f(n) {\n  if (n === 0) {\n    throw new Error("zero")\n  }\n  return 10 / n\n}\ntry {\n  console.log(f(2))\n  console.log(f(0))\n  console.log(f(5))\n} catch (e) {\n  console.log("error: " + e.message)\n}`, [`5`, `error: zero`], `f(2) works. f(0) throws, so f(5) never runs.`, LINES),
  predict(`function check(x) {\n  if (x > 10) {\n    throw new Error("too big")\n  }\n  console.log("ok")\n}\ntry {\n  check(3)\n  check(30)\n} catch (e) {\n  console.log(e.message)\n}`, [`ok`, `too big`], `the first call is fine. the second throws before it can print ok.`, LINES),
  say([`a few built in kinds exist, and the kind is in e.name. TypeError is for the wrong kind of value, RangeError for a number out of range.`], { mood: 'excited', demo: { code: `try {\n  throw new TypeError("need a number")\n} catch (e) {\n  console.log(e.name)\n  console.log(e.message)\n}`, out: [`TypeError`, `need a number`] } }),
  predict(`try {\n  throw new RangeError("too far")\n} catch (e) {\n  console.log(e.name + ": " + e.message)\n}`, `RangeError: too far`, `name is the kind, message is the text.`, OUT),
  term(`write a function ~divide~ with ~a~ and ~b~. if ~b~ is ~0~ throw ~new Error("cannot divide by zero")~. otherwise return a divided by b. then call ~divide(8, 0)~ inside a try and show the error message`, {
    expect: [`cannot divide by zero`],
    rules: [{ test: /function\s+divide\s*\(\s*a\s*,\s*b\s*\)/, msg: `start with: function divide(a, b) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw it with: throw new Error("...")` }],
    solution: `function divide(a, b) {\n  if (b === 0) {\n    throw new Error("cannot divide by zero")\n  }\n  return a / b\n}\ntry {\n  divide(8, 0)\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`if (b === 0) { throw new Error("cannot divide by zero") } return a / b`],
    lines: 12,
  }),
  mc(`when is it right to throw an error?`, `when the caller gave something that cannot work`, [`whenever a function ends`, `to make code run faster`, `to print something`], `throwing says "I cannot do this with what you gave me".`),
  predict(`try {\n  throw "oops"\n} catch (e) {\n  console.log(e.message)\n}`, `undefined`, `a plain text has no message. always throw a real Error, so it carries a message.`, OUT),
  fix(`it shows ~undefined~. fix it so it shows ~nope~`, `try {\n  throw "nope"\n} catch (e) {\n  console.log(e.message)\n}`, {
    expect: [`nope`],
    solution: `try {\n  throw new Error("nope")\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`throw an Error object, not just a text.`],
  }),
  bug(`this is meant to throw a proper error. which line is wrong?`, [`function need(x) {`, `  if (x === undefined) {`, `    throw "missing value"`, `  }`, `  return x`, `}`], 2, `throw a real Error so it has a message and a name: throw new Error("missing value").`),
]);

const l7 = lesson('u8l7', 'Checking input', 'stop bad values at the door', [
  say([`most crashes come from a value you did not expect. so check what comes in before you use it. these checks are called guards.`], { mood: 'idle' }),
  say([`put guards at the top and return or throw early. the rest of the function then only handles good input.`], { mood: 'think', demo: { code: `function double(n) {\n  if (typeof n !== "number") {\n    return "need a number"\n  }\n  return n * 2\n}\nconsole.log(double(4))\nconsole.log(double("x"))`, out: [`8`, `need a number`] } }),
  predict(`function half(n) {\n  if (n === 0) {\n    return "zero"\n  }\n  return n / 2\n}\nconsole.log(half(0))\nconsole.log(half(8))`, [`zero`, `4`], `the guard catches 0 first. 8 gets past it.`, LINES),
  say([`turning text into a number: ~Number("12")~ gives 12, but ~Number("abc")~ gives NaN. and NaN is not equal to anything, even itself, so use ~Number.isNaN~ to check.`], { mood: 'happy', demo: { code: `console.log(Number("12"))\nconsole.log(Number("abc"))\nconsole.log(Number.isNaN(Number("abc")))\nconsole.log(Number(""))`, out: [`12`, `NaN`, `true`, `0`] } }),
  predict(`console.log(Number.isNaN(Number("7")))`, `false`, `7 is a real number, so it is not NaN.`, OUT),
  predict(`console.log(Number(""))`, `0`, `an empty text turns into 0, which is a sneaky one. an empty text is not really a number.`, OUT),
  say([`defaults fill in a missing value. ~??~ uses the right side only when the left is null or undefined. ~||~ uses it for anything falsy, including 0 and empty text.`], { mood: 'think', demo: { code: `let a = null ?? "default"\nlet b = 0 ?? 5\nlet c = 0 || 5\nconsole.log(a)\nconsole.log(b)\nconsole.log(c)`, out: [`default`, `0`, `5`] } }),
  predict(`let score = 0\nconsole.log(score ?? 10)\nconsole.log(score || 10)`, [`0`, `10`], `0 is a real value, so ?? keeps it. || treats 0 as empty and replaces it.`, LINES),
  say([`a function parameter can have a default too: ~function greet(name = "friend")~. it is used when nothing is passed.`], { mood: 'excited', demo: { code: `function greet(name = "friend") {\n  console.log("hi " + name)\n}\ngreet("Ana")\ngreet()`, out: [`hi Ana`, `hi friend`] } }),
  term(`write a function ~parseAge~ that takes ~text~. turn it into a number. if it is not a number throw ~new Error("not a number")~, otherwise return it. show ~parseAge("12")~, then try ~parseAge("abc")~ and show the error message`, {
    expect: [`12`, `not a number`],
    rules: [{ test: /function\s+parseAge\s*\(\s*text\s*\)/, msg: `start with: function parseAge(text) {` }, { test: /Number\.isNaN|isNaN/, msg: `check the result with Number.isNaN(...)` }],
    solution: `function parseAge(text) {\n  let n = Number(text)\n  if (Number.isNaN(n)) {\n    throw new Error("not a number")\n  }\n  return n\n}\nconsole.log(parseAge("12"))\ntry {\n  parseAge("abc")\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`let n = Number(text), then if (Number.isNaN(n)) throw.`],
    lines: 15,
  }),
  term(`write ~welcome~ with a ~name~ parameter that defaults to ~"guest"~ and shows ~welcome, name~. call it with nothing, then with ~"Mia"~`, {
    expect: [`welcome, guest`, `welcome, Mia`],
    rules: [{ test: /function\s+welcome\s*\(\s*name\s*=\s*["']guest["']\s*\)/, msg: `give the parameter a default: function welcome(name = "guest") {` }],
    solution: `function welcome(name = "guest") {\n  console.log("welcome, " + name)\n}\nwelcome()\nwelcome("Mia")`,
    hints: [`function welcome(name = "guest")`],
    lines: 7,
  }),
  fix(`~count~ is ~0~ on purpose, but it shows ~5~. fix it with ~??~`, `let count = 0\nconsole.log(count || 5)`, {
    expect: [`0`],
    solution: `let count = 0\nconsole.log(count ?? 5)`,
    hints: [`|| replaces 0. ?? only replaces missing values.`],
  }),
  mc(`why does ~Number("")~ being ~0~ matter?`, `an empty input would pass a check for a number`, [`it crashes the program`, `it is faster`, `it does not matter`], `check for empty text on its own before you trust a conversion.`),
]);

const BUGS = {
  kind: 'cards',
  items: [
    { title: 'off by one', text: 'a loop runs one round too many or too few.', code: 'i <= list.length', tone: 'red' },
    { title: 'wrong type', text: 'text where a number was meant.', code: '"5" + 1  // "51"', tone: 'red' },
    { title: 'one = by mistake', text: 'a single = puts a value in. === compares.', code: 'if (x = 5)', tone: 'red' },
  ],
};
const BUGS2 = {
  kind: 'cards',
  items: [
    { title: 'missing value', text: 'a key or index that is not there gives undefined.', code: 'user.nme', tone: 'red' },
    { title: 'shared object', text: 'two names, one object. change one, change both.', code: 'let b = a', tone: 'red' },
    { title: 'forgot return', text: 'a function with no return gives back undefined.', code: 'a + b', tone: 'red' },
  ],
};

const l8 = lesson('u8l8', 'Common bug families', 'the same six mistakes, again and again', [
  say([`bugs repeat. almost every bug you will ever meet belongs to one of a few families. know the family and you know where to look.`], { mood: 'idle' }),
  say([`first three.`], { mood: 'think', visual: BUGS }),
  predict(`console.log("5" + 1)\nconsole.log("5" - 1)`, [`51`, `4`], `+ glues text together. - only works on numbers, so it turns "5" into 5.`, LINES),
  predict(`let list = [10, 20, 30]\nlet n = 0\nfor (let i = 0; i <= list.length; i++) {\n  n = n + 1\n}\nconsole.log(n)`, `4`, `<= runs one round more than there are items. three items, four rounds.`, OUT),
  predict(`let x = 1\nif (x = 5) {\n  console.log("five")\n}\nconsole.log(x)`, [`five`, `5`], `a single = changes x to 5, and 5 counts as true. the check was never a check.`, LINES),
  fix(`it should only say ~five~ when x is five, but x is ~1~ and it still does. fix it so nothing prints`, `let x = 1\nif (x = 5) {\n  console.log("five")\n}`, {
    expect: [],
    solution: `let x = 1\nif (x === 5) {\n  console.log("five")\n}`,
    hints: [`compare with three equals signs.`],
    rules: [{ test: /x\s*===\s*5/, msg: `compare with: x === 5` }],
  }),
  say([`next three.`], { mood: 'happy', visual: BUGS2 }),
  predict(`let a = { n: 1 }\nlet b = a\nb.n = 2\nconsole.log(a.n)`, `2`, `b is not a copy. it is the same object under a second name.`, OUT),
  predict(`function add(a, b) {\n  a + b\n}\nconsole.log(add(1, 2))`, `undefined`, `there is no return, so nothing comes back.`, OUT),
  mc(`~console.log(user.nme)~ shows ~undefined~ and no error. which family is that?`, `missing value`, [`off by one`, `wrong type`, `forgot return`], `the key nme does not exist, so you get undefined instead of an error.`, { mono: true }),
  mc(`a loop reads ~list[list.length]~. which family is that?`, `off by one`, [`wrong type`, `forgot return`, `shared object`], `the last item is at length - 1. length itself is one past the end.`, { mono: true }),
  fix(`it should show ~8~. which family is it, and fix it`, `let total = "3"\nlet extra = 5\nconsole.log(total + extra)`, {
    expect: [`8`],
    solution: `let total = 3\nlet extra = 5\nconsole.log(total + extra)`,
    hints: [`one of them is text. make it a number.`],
  }),
  bug(`one line is the shared object problem. which one?`, [`let defaults = { size: 1 }`, `let mine = defaults`, `mine.size = 9`, `console.log(defaults.size)`], 1, `mine = defaults gives a second name, not a copy. use { ...defaults } to copy.`),
]);

const l9 = lesson('u8l9', 'Writing tests', 'let the computer check', [
  say([`you have been running code and looking at the result to see if it is right. a test does that looking for you. it is a call and the answer you expect.`], { mood: 'idle' }),
  say([`a tiny test helper: compare what you got to what you expected, and print pass or fail.`], {
    mood: 'think',
    demo: { code: `function check(name, got, want) {\n  console.log(name + ": " + (got === want ? "pass" : "fail"))\n}\nfunction double(n) {\n  return n * 2\n}\ncheck("double 2", double(2), 4)\ncheck("double 0", double(0), 0)\ncheck("double 5", double(5), 11)`, out: [`double 2: pass`, `double 0: pass`, `double 5: fail`] },
  }),
  predict(`function check(name, got, want) {\n  console.log(name + ": " + (got === want ? "pass" : "fail"))\n}\ncheck("sum", 2 + 2, 4)\ncheck("text", "a" + "b", "ba")`, [`sum: pass`, `text: fail`], `4 equals 4. "ab" is not "ba".`, LINES),
  say([`good tests do not only try the normal case. try the edges, because that is where bugs live.`], {
    mood: 'happy',
    visual: {
      kind: 'cards',
      items: [
        { title: 'normal', text: 'what you expect most of the time', code: 'max([3, 9, 4])', tone: 'mint' },
        { title: 'empty or zero', text: 'nothing to work with', code: 'max([])', tone: 'yellow' },
        { title: 'one item', text: 'the smallest real input', code: 'max([7])', tone: 'yellow' },
        { title: 'negative or huge', text: 'values that break assumptions', code: 'max([-5, -2])', tone: 'yellow' },
      ],
    },
  }),
  term(`write the ~check~ helper (name, got, want), then run ~check("add", add(2, 3), 5)~ and ~check("add zero", add(0, 0), 0)~. ~add~ is given`, {
    starter: `function add(a, b) {\n  return a + b\n}\n`,
    expect: [`add: pass`, `add zero: pass`],
    rules: [{ test: /function\s+check\s*\(\s*name\s*,\s*got\s*,\s*want\s*\)/, msg: `write: function check(name, got, want) {` }],
    solution: `function add(a, b) {\n  return a + b\n}\nfunction check(name, got, want) {\n  console.log(name + ": " + (got === want ? "pass" : "fail"))\n}\ncheck("add", add(2, 3), 5)\ncheck("add zero", add(0, 0), 0)`,
    hints: [`console.log(name + ": " + (got === want ? "pass" : "fail"))`],
    lines: 10,
  }),
  predict(`function max(list) {\n  let best = 0\n  for (const n of list) {\n    if (n > best) {\n      best = n\n    }\n  }\n  return best\n}\nconsole.log(max([3, 9, 4]))\nconsole.log(max([-5, -2]))`, [`9`, `0`], `the normal case works. with only negatives, best stays 0, which is wrong. an edge case found the bug.`, LINES),
  fix(`the second test fails: ~max([-5, -2])~ should be ~-2~. fix ~max~ so both tests pass`, `function max(list) {\n  let best = 0\n  for (const n of list) {\n    if (n > best) {\n      best = n\n    }\n  }\n  return best\n}\nconsole.log(max([3, 9, 4]))\nconsole.log(max([-5, -2]))`, {
    expect: [`9`, `-2`],
    solution: `function max(list) {\n  let best = list[0]\n  for (const n of list) {\n    if (n > best) {\n      best = n\n    }\n  }\n  return best\n}\nconsole.log(max([3, 9, 4]))\nconsole.log(max([-5, -2]))`,
    hints: [`start from the first item, not from 0.`],
  }),
  mc(`which test is the best one to add for ~max(list)~?`, `an empty list`, [`another normal list`, `a longer list`, `the same list again`], `an empty list is an edge case. it shows what max does when there is nothing to compare.`),
  term(`write ~isEven(n)~ returning true for even numbers. then show ~isEven(0)~, ~isEven(7)~ and ~isEven(-4)~ (three lines)`, {
    expect: [`true`, `false`, `true`],
    rules: [{ test: /function\s+isEven\s*\(\s*n\s*\)|isEven\s*=\s*\(?\s*n\s*\)?\s*=>/, msg: `start with: function isEven(n) {` }],
    solution: `function isEven(n) {\n  return n % 2 === 0\n}\nconsole.log(isEven(0))\nconsole.log(isEven(7))\nconsole.log(isEven(-4))`,
    hints: [`n % 2 === 0, and test zero and a negative number too.`],
    lines: 9,
  }),
  bug(`this test claims to check ~isOdd~ but it can never fail. which line?`, [`function isOdd(n) {`, `  return n % 2 === 1`, `}`, `console.log(isOdd(3) === isOdd(3))`], 3, `it compares the answer with itself. it has to compare with the answer you expect: isOdd(3) === true.`),
  mc(`why write the test before fixing a bug?`, `to prove the fix worked, and that it stays fixed`, [`it is required`, `it makes the code shorter`, `tests fix bugs on their own`], `a test that fails, then passes, is proof. and it keeps watching afterwards.`),
]);

const REPORT = {
  kind: 'steps',
  items: [`what you ran: the code, or the smallest part that shows it`, `what you expected to happen`, `what really happened, with the exact error text`, `what you already tried`],
};

const l10 = lesson('u8l10', 'Debugging with an ai', 'ask well, check the answer', [
  say([`an ai can be a great debugging helper. but it can only work with what you tell it, and it can be confidently wrong.`, `so two skills: ask a good question, then check the answer yourself.`], { mood: 'think' }),
  say([`a good bug report has four parts. it is the same thing a human helper would want.`], { mood: 'idle', visual: REPORT }),
  mc(`which message gives an ai the best chance to help?`, `here is my code, I expected 6 but got NaN, and this is the error text`, [`it doesn't work`, `fix my code`, `why am I so bad at this`], `the code, the expectation and the real result give it everything to work with.`),
  say([`say you paste a bug and the ai gives back a fix. do not just paste it in. run the failing case and check it passes, and run a normal case too.`], { mood: 'happy' }),
  predict(`let prices = [4, 6]\nlet total = 0\nfor (let i = 0; i <= prices.length; i++) {\n  total = total + prices[i]\n}\nconsole.log(total)`, `NaN`, `the user got NaN here. this is the bug they would report.`, AI_OUT),
  fix(`the ai suggested a fix for the ~NaN~ above, but its version is wrong. fix it so it shows ~10~`, `let prices = [4, 6]\nlet total = 0\nfor (let i = 0; i <= prices.length; i++) {\n  total = total + (prices[i] || 0)\n}\nconsole.log(total)`, {
    title: `ai-wrote-this.js`,
    expect: [`10`],
    rules: [{ test: /i\s*<\s*prices\.length/, msg: `the real fix is the loop: i < prices.length` }],
    solution: `let prices = [4, 6]\nlet total = 0\nfor (let i = 0; i < prices.length; i++) {\n  total = total + prices[i]\n}\nconsole.log(total)`,
    hints: [`the || 0 hides the problem. fix the loop so it never reads past the end.`],
  }),
  mc(`the ai's fix hides the symptom (the NaN) but not the cause (the extra round). what should you do?`, `fix the loop itself`, [`keep the fix, it works`, `ignore it`, `ask for a longer answer`], `a patch that hides a symptom leaves the real bug in the code.`),
  predict(`function average(list) {\n  let sum = 0\n  for (const n of list) {\n    sum = sum + n\n  }\n  return sum / list.length\n}\nconsole.log(average([2, 4, 6]))\nconsole.log(average([]))`, [`4`, `NaN`], `the normal case is fine. an empty list divides 0 by 0.`, { ...AI_OUT, prompt: `an ai wrote this. what does it print on its two lines?` }),
  fix(`make ~average~ return ~0~ for an empty list, keep the other result`, `function average(list) {\n  let sum = 0\n  for (const n of list) {\n    sum = sum + n\n  }\n  return sum / list.length\n}\nconsole.log(average([2, 4, 6]))\nconsole.log(average([]))`, {
    title: `ai-wrote-this.js`,
    expect: [`4`, `0`],
    solution: `function average(list) {\n  if (list.length === 0) {\n    return 0\n  }\n  let sum = 0\n  for (const n of list) {\n    sum = sum + n\n  }\n  return sum / list.length\n}\nconsole.log(average([2, 4, 6]))\nconsole.log(average([]))`,
    hints: [`add a guard at the top for an empty list.`],
  }),
  bug(`the ai says this checks if a number is in range. which line has the bug?`, [`function inRange(n) {`, `  return n >= 1 || n <= 10`, `}`, `console.log(inRange(50))`], 1, `|| means either side is enough, so almost everything passes. it needs && so both must be true.`),
  mc(`the safest habit with ai code is...`, `run it with a normal case and a nasty case before trusting it`, [`trust it if it looks tidy`, `only read the explanation`, `never use it`], `you are still the one who is responsible for what the code does.`),
]);

const CALC1 = `function parseNum(text) {\n  let n = Number(text)\n  if (text === "" || Number.isNaN(n)) {\n    throw new Error("not a number")\n  }\n  return n\n}`;
const CALC2 = `${CALC1}\nfunction divide(a, b) {\n  if (b === 0) {\n    throw new Error("cannot divide by zero")\n  }\n  return a / b\n}`;
const CALC3 = `${CALC2}\nfunction calc(text) {\n  let parts = text.split(" ")\n  let a = parseNum(parts[0])\n  let b = parseNum(parts[2])\n  if (parts[1] === "+") {\n    return a + b\n  }\n  if (parts[1] === "/") {\n    return divide(a, b)\n  }\n  throw new Error("unknown operator")\n}`;
const CALC4 = `${CALC3}\nfunction safeCalc(text) {\n  try {\n    return calc(text)\n  } catch (e) {\n    return "error: " + e.message\n  }\n}`;

const l11 = lesson('u8l11', 'Mini project: safe calculator', 'a calculator that never crashes', [
  say([`mini project. a tiny calculator that reads text like ~6 / 3~ and never crashes, however bad the input is.`, `a new tool first: ~split~ cuts text into an array at every space.`], { mood: 'excited', demo: { code: `let parts = "6 / 3".split(" ")\nconsole.log(parts)\nconsole.log(parts[1])`, out: [`[ '6', '/', '3' ]`, `/`] } }),
  term(`write ~parseNum(text)~. turn text into a number. if the text is empty or not a number, throw ~new Error("not a number")~. show ~parseNum("12")~`, {
    expect: [`12`],
    rules: [{ test: /function\s+parseNum\s*\(\s*text\s*\)/, msg: `start with: function parseNum(text) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw for bad input.` }],
    solution: `${CALC1}\nconsole.log(parseNum("12"))`,
    hints: [`let n = Number(text), then throw if Number.isNaN(n) or the text is empty.`],
    lines: 10,
  }),
  term(`add ~divide(a, b)~ that throws ~new Error("cannot divide by zero")~ when b is 0, else returns a / b. show ~divide(9, 3)~`, {
    starter: `${CALC1}\n`,
    expect: [`3`],
    rules: [{ test: /function\s+divide\s*\(\s*a\s*,\s*b\s*\)/, msg: `add: function divide(a, b) {` }],
    solution: `${CALC2}\nconsole.log(divide(9, 3))`,
    hints: [`if (b === 0) throw new Error("cannot divide by zero")`],
    lines: 16,
  }),
  term(`add ~calc(text)~. split the text on spaces, parse the first and third parts, and for ~"+"~ return the sum, for ~"/"~ return the division, else throw ~new Error("unknown operator")~. show ~calc("6 / 3")~`, {
    starter: `${CALC2}\n`,
    expect: [`2`],
    rules: [{ test: /function\s+calc\s*\(\s*text\s*\)/, msg: `add: function calc(text) {` }, { test: /\.split\(/, msg: `cut the text up with split(" ")` }],
    solution: `${CALC3}\nconsole.log(calc("6 / 3"))`,
    hints: [`let parts = text.split(" "), then parts[0], parts[1] and parts[2].`],
    lines: 26,
  }),
  term(`add ~safeCalc(text)~ that returns ~calc(text)~, but if anything throws, returns ~"error: "~ plus the error message. show ~safeCalc("6 / 0")~ and ~safeCalc("x + 1")~`, {
    starter: `${CALC3}\n`,
    expect: [`error: cannot divide by zero`, `error: not a number`],
    rules: [{ test: /function\s+safeCalc\s*\(\s*text\s*\)/, msg: `add: function safeCalc(text) {` }, { test: /try\s*\{/, msg: `use try and catch.` }],
    solution: `${CALC4}\nconsole.log(safeCalc("6 / 0"))\nconsole.log(safeCalc("x + 1"))`,
    hints: [`try { return calc(text) } catch (e) { return "error: " + e.message }`],
    lines: 32,
  }),
  predict(`${CALC4}\nconsole.log(safeCalc("2 + 2"))\nconsole.log(safeCalc("2 * 2"))`, [`4`, `error: unknown operator`], `plus works. times is not handled, so calc throws and safeCalc catches it.`, LINES),
  say([`done. every kind of bad input turns into a clear message instead of a crash. that is what handling errors well looks like.`], { mood: 'happy' }),
]);

const l12 = lesson('u8l12', 'Checkpoint', 'errors and debugging', [
  say([`last stretch of the unit. a mix of everything about errors and debugging.`], { mood: 'excited' }),
  mc(`~TypeError: Cannot read properties of undefined~. what happened?`, `you tried to read something from undefined`, [`a bracket is missing`, `a name was misspelled`, `a number is too big`], `something before the dot was undefined.`),
  predict(`try {\n  console.log("a")\n  throw new Error("x")\n  console.log("b")\n} catch (e) {\n  console.log("c")\n} finally {\n  console.log("d")\n}`, [`a`, `c`, `d`], `a runs, then the throw jumps to catch (c), then finally (d) always runs.`, LINES),
  predict(`console.log("2" + 3)\nconsole.log("2" * 3)`, [`23`, `6`], `+ glues text. * turns the text into a number.`, LINES),
  mc(`which one belongs in the try block?`, `the risky line that might crash`, [`all of the program`, `only comments`, `the catch block`], `keep try small, around just the part that can fail.`),
  term(`write ~safeParse(text)~ that returns ~JSON.parse(text)~, or ~null~ if the text is not valid JSON. show ~safeParse('{"a":1}').a~ and then ~safeParse("{bad")~`, {
    expect: [`1`, `null`],
    rules: [{ test: /function\s+safeParse\s*\(\s*text\s*\)/, msg: `start with: function safeParse(text) {` }, { test: /try\s*\{/, msg: `use try and catch.` }],
    solution: `function safeParse(text) {\n  try {\n    return JSON.parse(text)\n  } catch (e) {\n    return null\n  }\n}\nconsole.log(safeParse('{"a":1}').a)\nconsole.log(safeParse("{bad"))`,
    hints: [`try { return JSON.parse(text) } catch (e) { return null }`],
    lines: 11,
  }),
  fix(`it should show ~2~ and then ~no~. fix it`, `function pick(list, i) {\n  if (i > list.length) {\n    throw new Error("no")\n  }\n  return list[i]\n}\nconsole.log(pick([1, 2], 1))\ntry {\n  pick([1, 2], 2)\n} catch (e) {\n  console.log(e.message)\n}`, {
    expect: [`2`, `no`],
    solution: `function pick(list, i) {\n  if (i >= list.length) {\n    throw new Error("no")\n  }\n  return list[i]\n}\nconsole.log(pick([1, 2], 1))\ntry {\n  pick([1, 2], 2)\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`index 2 is already out of range for a list of 2 items.`],
  }),
  bug(`this should show ~ok~ even when parsing fails. which line is wrong?`, [`try {`, `  JSON.parse("{")`, `} catch (e) {`, `  console.log(e.nmae)`, `}`], 3, `the property is name, not nmae. a typo inside a catch hides the real error.`),
  mc(`when a bug only shows up sometimes, what do you do first?`, `find an input that makes it happen every time`, [`add more features`, `restart the computer`, `wait`], `a reliable failing case is the start of every fix.`),
  say([`that's unit 8. you can read errors, hunt bugs with a plan, catch and throw errors, and test your own code.`, `next up: classes and modules, how bigger programs are organised.`], { mood: 'excited' }),
]);

export const unit8 = {
  id: 'u8',
  title: 'Unit 8',
  subtitle: 'Errors and Debugging',
  color: '#63e6be',
  dark: '#2fb88f',
  icon: 'bolt',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12],
};
