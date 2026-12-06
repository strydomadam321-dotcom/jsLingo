import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 5: Functions.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const l1 = lesson('u5l1', 'Functions', 'name a block of code', [
  say([`so far your code runs once, top to bottom. a function packs some code into a named block you can run whenever you want.`, `think of a recipe. you write it once, then cook it as many times as you like.`], { mood: 'idle' }),
  say([`you define it with the word ~function~, a name, round brackets, then the code in curly brackets.`], { mood: 'think', code: `function sayHi() {\n  console.log("hi")\n}` }),
  say([`defining a function does not run it. to run it you call it: its name and round brackets.`], { mood: 'happy', demo: { code: `function sayHi() {\n  console.log("hi")\n}\nsayHi()`, out: [`hi`] } }),
  mc(`what does ~function~ do at the start of a line?`, `starts the definition of a named block of code`, [`runs the code under it`, `shows text on the screen`, `deletes the code under it`], `function says "here comes a recipe". nothing gets cooked yet.`),
  mc(`this defines a function but never calls it. what shows?`, `nothing`, [`hi`, `an error`, `sayHi`], `a definition is just the recipe. it only runs when you call it with ~sayHi()~.`, { code: `function sayHi() {\n  console.log("hi")\n}`, mono: true }),
  predict(`function bark() {\n  console.log("woof")\n}\nbark()\nbark()`, [`woof`, `woof`], `each call runs the function once. two calls, two woofs.`, LINES),
  blocks(`build a function ~wave~ that shows ~hello~, then call it`, [`function wave() {`, `  console.log("hello")`, `}`, `wave()`], { join: '\n', decoys: [`function wave {`, `wave`], explain: `define it first, then call it with round brackets.` }),
  term(`write a function ~sayHi~ that shows ~hi~, then call it`, {
    expect: [`hi`],
    rules: [
      { test: /function\s+sayHi\s*\(\s*\)\s*\{/, msg: `start with: function sayHi() {` },
      { test: /console\.log\(\s*["']hi["']\s*\)/, msg: `show hi with console.log("hi") inside the curly brackets.` },
    ],
    solution: `function sayHi() {\n  console.log("hi")\n}\nsayHi()`,
    hints: [`function sayHi() { ... } and then sayHi() on its own line.`],
    lines: 6,
  }),
  bug(`this function is not written right. which line is wrong?`, [`function cheer {`, `  console.log("yay")`, `}`, `cheer()`], 0, `a function name always has round brackets after it, even when they are empty: ~function cheer() {~.`),
  fix(`nothing shows. fix it so it prints ~boom~`, `function boom() {\n  console.log("boom")\n}`, {
    expect: [`boom`],
    solution: `function boom() {\n  console.log("boom")\n}\nboom()`,
    hints: [`you made the recipe but never cooked it. call it.`],
  }),
  term(`write a function ~hello~ that shows ~hello~, then call it three times`, {
    expect: [`hello`, `hello`, `hello`],
    rules: [{ test: /function\s+hello\s*\(\s*\)/, msg: `start with: function hello() {` }],
    solution: `function hello() {\n  console.log("hello")\n}\nhello()\nhello()\nhello()`,
    hints: [`call it by writing hello() on three lines.`],
    lines: 9,
  }),
  mc(`why use a function instead of copying the same code again and again?`, `fix it once and every call is fixed`, [`it makes the code run faster`, `the computer needs it`, `it uses fewer letters`], `one place to change means one place to get wrong. that's the whole point of reusing code.`),
]);

const l2 = lesson('u5l2', 'Parameters', 'hand a function something', [
  say([`right now a function does the exact same thing every call. parameters let you hand it something different each time.`], { mood: 'idle' }),
  say([`a parameter is a name inside the round brackets. it works like a variable that only exists inside the function.`], { mood: 'think', code: `function greet(name) {\n  console.log("hi " + name)\n}` }),
  say([`when you call it, the value you put in the brackets fills the parameter. that value is called an argument.`], { mood: 'happy', demo: { code: `function greet(name) {\n  console.log("hi " + name)\n}\ngreet("Mia")\ngreet("Leo")`, out: [`hi Mia`, `hi Leo`] } }),
  predict(`function shout(word) {\n  console.log(word + "!")\n}\nshout("go")`, `go!`, `word holds "go", so it shows go and then an exclamation mark.`, OUT),
  mc(`in ~function greet(name)~, what is ~name~?`, `a parameter`, [`the function name`, `an argument`, `a comment`], `it's the name inside the round brackets of the definition. the parameter is the empty seat.`, { mono: true }),
  mc(`in ~greet("Mia")~, what is ~"Mia"~?`, `an argument`, [`a parameter`, `the function name`, `a comment`], `the value you hand over in a call is the argument. it sits in the parameter's seat.`, { mono: true }),
  predict(`function double(n) {\n  console.log(n * 2)\n}\ndouble(7)`, `14`, `n holds 7, and 7 times 2 is 14.`, OUT),
  term(`write a function ~say~ with one parameter ~word~ that shows the word. call it with ~"yes"~`, {
    expect: [`yes`],
    rules: [{ test: /function\s+say\s*\(\s*word\s*\)/, msg: `start with: function say(word) {` }],
    solution: `function say(word) {\n  console.log(word)\n}\nsay("yes")`,
    hints: [`console.log(word) inside, then say("yes") to call it.`],
    lines: 6,
  }),
  say([`a function can take more than one parameter. separate them with commas, and give the arguments in the same order.`], { mood: 'excited', demo: { code: `function add(a, b) {\n  console.log(a + b)\n}\nadd(2, 3)`, out: [`5`] } }),
  predict(`function intro(name, age) {\n  console.log(name + " is " + age)\n}\nintro("Zed", 12)`, `Zed is 12`, `the first argument fills name, the second fills age.`, OUT),
  blocks(`build a function ~square~ that shows n times n, then call it with 5`, [`function square(n) {`, `  console.log(n * n)`, `}`, `square(5)`], { join: '\n', decoys: [`function square() {`], explain: `the parameter n goes in the round brackets of the definition.` }),
  term(`write a function ~add~ with parameters ~a~ and ~b~ that shows their sum. call it with ~4~ and ~6~`, {
    expect: [`10`],
    rules: [{ test: /function\s+add\s*\(\s*a\s*,\s*b\s*\)/, msg: `start with: function add(a, b) {` }],
    solution: `function add(a, b) {\n  console.log(a + b)\n}\nadd(4, 6)`,
    hints: [`console.log(a + b) inside, add(4, 6) to call it.`],
    lines: 6,
  }),
  bug(`one line is wrong. which one?`, [`function hi(name) {`, `  console.log("hi " + nam)`, `}`, `hi("Ava")`], 1, `the parameter is called name, but this line wrote nam. the names must match exactly.`),
  fix(`it prints the wrong person. fix it so it shows ~hi Kai~`, `function hi(name) {\n  console.log("hi " + name)\n}\nhi("Max")`, {
    expect: [`hi Kai`],
    solution: `function hi(name) {\n  console.log("hi " + name)\n}\nhi("Kai")`,
    hints: [`change the argument in the call.`],
  }),
]);

const l3 = lesson('u5l3', 'Return', 'get a value back', [
  say([`so far functions print things. often you want the function to hand a value back, so you can use it somewhere else. that is ~return~.`], { mood: 'idle' }),
  say([`~return~ sends a value out of the function. the call itself then turns into that value.`], { mood: 'think', code: `function add(a, b) {\n  return a + b\n}` }),
  say([`so you can show it, store it in a variable, or use it in math.`], { mood: 'happy', demo: { code: `function add(a, b) {\n  return a + b\n}\nconsole.log(add(2, 3))\nlet total = add(10, 5)\nconsole.log(total)`, out: [`5`, `15`] } }),
  mc(`what is the difference between ~return~ and ~console.log~ inside a function?`, `return hands a value back, console.log only shows it`, [`they do the same thing`, `return shows it on the screen`, `console.log hands a value back`], `console.log is for your eyes. return is for your code.`),
  predict(`function triple(n) {\n  return n * 3\n}\nconsole.log(triple(4))`, `12`, `triple(4) becomes 12, and console.log shows it.`, OUT),
  mc(`this calls ~triple(4)~ but never shows it or stores it. what appears on the screen?`, `nothing`, [`12`, `4`, `an error`], `the function returns 12, but nobody uses it. it just vanishes.`, { code: `function triple(n) {\n  return n * 3\n}\ntriple(4)`, mono: true }),
  term(`write a function ~half~ that returns its input divided by 2. show ~half(10)~`, {
    expect: [`5`],
    rules: [
      { test: /function\s+half\s*\(\s*\w+\s*\)/, msg: `start with: function half(n) {` },
      { test: /return/, msg: `use return to hand the value back.` },
    ],
    solution: `function half(n) {\n  return n / 2\n}\nconsole.log(half(10))`,
    hints: [`return n / 2, then console.log(half(10)).`],
    lines: 6,
  }),
  predict(`function f() {\n  return "a"\n  console.log("b")\n}\nconsole.log(f())`, `a`, `return ends the function right there. the line after it never runs.`, OUT),
  predict(`function add(a, b) {\n  a + b\n}\nconsole.log(add(1, 2))`, `undefined`, `there is no return, so the function hands back nothing. nothing shows as undefined.`, OUT),
  fix(`it shows ~undefined~. fix it so it shows ~7~`, `function add(a, b) {\n  a + b\n}\nconsole.log(add(3, 4))`, {
    expect: [`7`],
    solution: `function add(a, b) {\n  return a + b\n}\nconsole.log(add(3, 4))`,
    hints: [`the function never hands the answer back. add one word.`],
  }),
  term(`write a function ~isAdult~ that takes ~age~ and returns whether it is ~18~ or more. show ~isAdult(20)~`, {
    expect: [`true`],
    rules: [{ test: /function\s+isAdult\s*\(\s*age\s*\)/, msg: `start with: function isAdult(age) {` }],
    solution: `function isAdult(age) {\n  return age >= 18\n}\nconsole.log(isAdult(20))`,
    hints: [`return age >= 18`],
    lines: 6,
  }),
  blocks(`build a function ~plusOne~ that returns n plus 1, then show plusOne(9)`, [`function plusOne(n) {`, `  return n + 1`, `}`, `console.log(plusOne(9))`], { join: '\n', decoys: [`  console.log(n + 1)`], explain: `return hands the value back. console.log(plusOne(9)) then shows it.` }),
]);

const l4 = lesson('u5l4', 'Using results', 'put a call anywhere a value goes', [
  say([`a call that returns something behaves like the value itself. so you can put it anywhere a value fits.`], { mood: 'idle' }),
  predict(`function add(a, b) {\n  return a + b\n}\nconsole.log(add(1, 2) * 10)`, `30`, `add(1, 2) becomes 3, and 3 times 10 is 30.`, OUT),
  predict(`function twice(n) {\n  return n * 2\n}\nlet x = twice(3)\nlet y = twice(x)\nconsole.log(y)`, `12`, `x is 6. then twice(6) is 12.`, OUT),
  say([`you can even call a function inside the brackets of another call. the inside one runs first.`], { mood: 'think', demo: { code: `function twice(n) {\n  return n * 2\n}\nconsole.log(twice(twice(3)))`, out: [`12`] } }),
  mc(`which line stores the result of ~add(2, 3)~ in a variable?`, `let total = add(2, 3)`, [`let total = add`, `add(2, 3) = total`, `let total() = add(2, 3)`], `a call returns a value, and a variable can hold a value.`, { mono: true }),
  term(`write a function ~triple~ that returns n times 3. show ~triple(triple(2))~`, {
    expect: [`18`],
    rules: [{ test: /function\s+triple\s*\(\s*\w+\s*\)/, msg: `start with: function triple(n) {` }],
    solution: `function triple(n) {\n  return n * 3\n}\nconsole.log(triple(triple(2)))`,
    hints: [`triple(2) is 6, and triple(6) is 18.`],
    lines: 6,
  }),
  say([`functions can return text too. a handy trick: build a sentence from the parameter.`], { mood: 'happy', demo: { code: `function welcome(name) {\n  return "welcome, " + name\n}\nconsole.log(welcome("Jo"))`, out: [`welcome, Jo`] } }),
  term(`write a function ~shout~ that takes ~word~ and returns it with ~!~ on the end. show ~shout("hey")~`, {
    expect: [`hey!`],
    rules: [{ test: /function\s+shout\s*\(\s*word\s*\)/, msg: `start with: function shout(word) {` }],
    solution: `function shout(word) {\n  return word + "!"\n}\nconsole.log(shout("hey"))`,
    hints: [`return word + "!"`],
    lines: 6,
  }),
  predict(`function area(w, h) {\n  return w * h\n}\nlet room = area(3, 4)\nconsole.log("room: " + room)`, `room: 12`, `area(3, 4) is 12, so the text becomes room: 12.`, OUT),
  term(`write ~area~ with ~w~ and ~h~ that returns w times h. store ~area(5, 2)~ in ~size~ and show it`, {
    expect: [`10`],
    rules: [
      { test: /function\s+area\s*\(\s*w\s*,\s*h\s*\)/, msg: `start with: function area(w, h) {` },
      { test: /let\s+size\s*=\s*area\(\s*5\s*,\s*2\s*\)/, msg: `store it with: let size = area(5, 2)` },
    ],
    solution: `function area(w, h) {\n  return w * h\n}\nlet size = area(5, 2)\nconsole.log(size)`,
    hints: [`let size = area(5, 2), then console.log(size)`],
    lines: 8,
  }),
  fix(`it should show ~20~ but shows ~NaN~. fix it`, `function mul(a, b) {\n  return a * b\n}\nconsole.log(mul(4))`, {
    expect: [`20`],
    solution: `function mul(a, b) {\n  return a * b\n}\nconsole.log(mul(4, 5))`,
    hints: [`mul wants two arguments. the second one is missing, so b is undefined.`],
  }),
]);

const l5 = lesson('u5l5', 'Arrow functions', 'a shorter way to write them', [
  say([`there is a shorter way to write a function, called an arrow function. you will see it all over real code.`], { mood: 'idle' }),
  say([`you store it in a variable. the parameters come first, then an arrow ~=>~, then what to return.`], { mood: 'think', code: `const double = (n) => n * 2` }),
  say([`when the body is a single expression, the arrow returns it automatically. no ~return~ needed.`], { mood: 'happy', demo: { code: `const double = (n) => n * 2\nconsole.log(double(8))`, out: [`16`] } }),
  predict(`const add = (a, b) => a + b\nconsole.log(add(3, 4))`, `7`, `a is 3, b is 4, and the arrow returns a + b.`, OUT),
  mc(`what does the ~=>~ do in an arrow function?`, `separates the parameters from what it returns`, [`compares two values`, `stores a value`, `ends the function`], `parameters on the left, the result on the right.`),
  term(`write an arrow function ~square~ that returns n times n. show ~square(7)~`, {
    expect: [`49`],
    rules: [{ test: /square\s*=\s*\(?\s*\w+\s*\)?\s*=>/, msg: `write it as: const square = (n) => n * n` }],
    solution: `const square = (n) => n * n\nconsole.log(square(7))`,
    hints: [`const square = (n) => n * n`],
    lines: 5,
  }),
  say([`if the body needs more than one line, use curly brackets and write ~return~ yourself.`], { mood: 'idle', code: `const greet = (name) => {\n  let text = "hi " + name\n  return text\n}` }),
  predict(`const greet = (name) => {\n  let text = "hi " + name\n  return text\n}\nconsole.log(greet("Bo"))`, `hi Bo`, `with curly brackets you must write return yourself.`, OUT),
  blocks(`build an arrow function ~inc~ that returns n plus 1, then show inc(4)`, [`const inc = (n) => n + 1`, `console.log(inc(4))`], { join: '\n', decoys: [`const inc = n + 1 =>`, `function inc => n + 1`], explain: `const name = (parameters) => result.` }),
  term(`write an arrow function ~isEven~ that returns whether n is even. show ~isEven(10)~`, {
    expect: [`true`],
    rules: [{ test: /isEven\s*=\s*\(?\s*\w+\s*\)?\s*=>/, msg: `write it as: const isEven = (n) => ...` }],
    solution: `const isEven = (n) => n % 2 === 0\nconsole.log(isEven(10))`,
    hints: [`n % 2 === 0 is true when n is even.`],
    lines: 5,
  }),
  bug(`one of these lines is wrong. which one?`, [`const add = (a, b) => a + b`, `const mul = (a, b) -> a * b`, `console.log(add(2, 3))`], 1, `the arrow is an equals sign and a bigger-than sign: ~=>~, not a dash.`),
  fix(`it should show ~15~ but it crashes. fix it`, `const triple = (n) => {\n  n * 3\n}\nconsole.log(triple(5))`, {
    expect: [`15`],
    solution: `const triple = (n) => {\n  return n * 3\n}\nconsole.log(triple(5))`,
    hints: [`with curly brackets nothing is returned unless you write return.`],
  }),
]);

const l6 = lesson('u5l6', 'Scope', 'where a variable lives', [
  say([`a variable made inside a function only exists inside that function. when the function ends, it is gone. that's called scope.`], { mood: 'idle' }),
  mc(`what happens on the last line?`, `an error, secret does not exist out here`, [`it shows 5`, `it shows undefined`, `it shows secret`], `secret was made inside the function, so it only lives in there.`, { code: `function hide() {\n  let secret = 5\n}\nhide()\nconsole.log(secret)`, mono: true }),
  say([`the other direction works. a function can read variables made outside it.`], { mood: 'think', demo: { code: `let bonus = 10\nfunction add(n) {\n  return n + bonus\n}\nconsole.log(add(5))`, out: [`15`] } }),
  predict(`let base = 100\nfunction price(extra) {\n  return base + extra\n}\nconsole.log(price(25))`, `125`, `the function reads base from outside. 100 plus 25 is 125.`, OUT),
  say([`if a variable inside has the same name as one outside, the inside one wins, but only inside. the outer one is untouched.`], { mood: 'excited' }),
  predict(`let x = 1\nfunction f() {\n  let x = 2\n  return x\n}\nconsole.log(f())\nconsole.log(x)`, [`2`, `1`], `f has its own x that is 2. the outside x is still 1.`, LINES),
  mc(`parameters are variables too. where can you use them?`, `only inside their function`, [`anywhere`, `only outside the function`, `only in the first line`], `a parameter lives inside the function, like any variable made there.`),
  term(`write a function ~area~ that makes a variable ~result~ holding w times h and returns it. show ~area(3, 4)~`, {
    expect: [`12`],
    rules: [
      { test: /function\s+area\s*\(\s*w\s*,\s*h\s*\)/, msg: `start with: function area(w, h) {` },
      { test: /let\s+result\s*=/, msg: `make a variable with: let result = w * h` },
    ],
    solution: `function area(w, h) {\n  let result = w * h\n  return result\n}\nconsole.log(area(3, 4))`,
    hints: [`let result = w * h, then return result.`],
    lines: 7,
  }),
  fix(`it crashes because ~n~ only exists inside. fix it so it shows ~5~`, `function make() {\n  let n = 5\n  return n\n}\nmake()\nconsole.log(n)`, {
    expect: [`5`],
    solution: `function make() {\n  let n = 5\n  return n\n}\nlet n = make()\nconsole.log(n)`,
    hints: [`catch the returned value in a variable outside: let n = make()`],
  }),
  predict(`let count = 0\nfunction bump() {\n  count = count + 1\n}\nbump()\nbump()\nconsole.log(count)`, `2`, `the function changes the outside variable, so count goes 0, 1, 2.`, OUT),
  bug(`this should show ~10~. which line is wrong?`, [`function ten() {`, `  let value = 10`, `}`, `console.log(value)`], 3, `value only exists inside ten(). out here the computer has never heard of it.`),
]);

const l7 = lesson('u5l7', 'Smart functions', 'decisions inside a function', [
  say([`a function can make decisions too. put an ~if~ inside it and ~return~ different things.`], { mood: 'idle' }),
  predict(`function sign(n) {\n  if (n > 0) {\n    return "plus"\n  }\n  return "zero or minus"\n}\nconsole.log(sign(5))`, `plus`, `5 is bigger than 0, so it returns plus and stops.`, OUT),
  predict(`function sign(n) {\n  if (n > 0) {\n    return "plus"\n  }\n  return "zero or minus"\n}\nconsole.log(sign(-2))`, `zero or minus`, `the if is false, so the function skips it and reaches the last return.`, OUT),
  say([`remember: ~return~ stops the function. that means you often don't need an ~else~. if the if happens, the function is already over.`], { mood: 'think' }),
  term(`write a function ~grade~ that takes ~score~. return ~pass~ if it is ~50~ or more, otherwise ~fail~. show ~grade(70)~`, {
    expect: [`pass`],
    rules: [
      { test: /function\s+grade\s*\(\s*score\s*\)/, msg: `start with: function grade(score) {` },
      { test: /if\s*\(\s*score\s*>=\s*50\s*\)/, msg: `check with: if (score >= 50) {` },
    ],
    solution: `function grade(score) {\n  if (score >= 50) {\n    return "pass"\n  }\n  return "fail"\n}\nconsole.log(grade(70))`,
    hints: [`if (score >= 50) { return "pass" } then return "fail" after it.`],
    lines: 10,
  }),
  predict(`function bigger(a, b) {\n  if (a > b) {\n    return a\n  }\n  return b\n}\nconsole.log(bigger(3, 8))`, `8`, `3 is not bigger than 8, so it returns b.`, OUT),
  term(`write a function ~bigger~ that takes ~a~ and ~b~ and returns the larger one. show ~bigger(12, 7)~`, {
    expect: [`12`],
    rules: [{ test: /function\s+bigger\s*\(\s*a\s*,\s*b\s*\)/, msg: `start with: function bigger(a, b) {` }],
    solution: `function bigger(a, b) {\n  if (a > b) {\n    return a\n  }\n  return b\n}\nconsole.log(bigger(12, 7))`,
    hints: [`if a is bigger return a, otherwise return b.`],
    lines: 10,
  }),
  mc(`a function ~isEven(n)~ should answer yes or no. which return fits best?`, `return n % 2 === 0`, [`return n % 2`, `return "even"`, `return n / 2`], `a yes or no question returns a boolean, and n % 2 === 0 is exactly that.`, { mono: true }),
  fix(`~sign(-3)~ should show ~minus~ but shows ~plus~. fix the function`, `function sign(n) {\n  if (n > 0) {\n    return "plus"\n  }\n  return "plus"\n}\nconsole.log(sign(-3))`, {
    expect: [`minus`],
    solution: `function sign(n) {\n  if (n > 0) {\n    return "plus"\n  }\n  return "minus"\n}\nconsole.log(sign(-3))`,
    hints: [`the last return runs when the if is false. what should a negative number give?`],
  }),
  bug(`this should return the bigger number. which line has the mistake?`, [`function bigger(a, b) {`, `  if (a > b) {`, `    return b`, `  }`, `  return b`, `}`], 2, `when a is bigger it should return a. this line returns b.`),
  term(`write a function ~label~ that takes ~age~. return ~kid~ under ~13~, ~teen~ under ~20~, otherwise ~adult~. show ~label(15)~`, {
    expect: [`teen`],
    rules: [{ test: /function\s+label\s*\(\s*age\s*\)/, msg: `start with: function label(age) {` }],
    solution: `function label(age) {\n  if (age < 13) {\n    return "kid"\n  }\n  if (age < 20) {\n    return "teen"\n  }\n  return "adult"\n}\nconsole.log(label(15))`,
    hints: [`two ifs with a return each, then a last return for everyone else.`],
    lines: 13,
  }),
]);

const l8 = lesson('u5l8', 'Small helpers', 'functions that use functions', [
  say([`the best functions do one small job. then you build bigger things by combining them. a function is allowed to call another one.`], { mood: 'idle' }),
  say([`~sumSquares~ uses ~square~ twice. each function stays tiny and easy to check.`], { mood: 'think', demo: { code: `function square(n) {\n  return n * n\n}\nfunction sumSquares(a, b) {\n  return square(a) + square(b)\n}\nconsole.log(sumSquares(3, 4))`, out: [`25`] } }),
  predict(`function double(n) {\n  return n * 2\n}\nfunction quad(n) {\n  return double(double(n))\n}\nconsole.log(quad(3))`, `12`, `double(3) is 6, then double(6) is 12.`, OUT),
  term(`write ~double~ (returns n times 2) and ~addDouble~, which takes ~a~ and ~b~ and returns double(a) plus b. show ~addDouble(4, 1)~`, {
    expect: [`9`],
    rules: [
      { test: /function\s+double\s*\(/, msg: `first write function double(n) {` },
      { test: /function\s+addDouble\s*\(\s*a\s*,\s*b\s*\)/, msg: `then function addDouble(a, b) {` },
      { test: /double\(\s*a\s*\)/, msg: `call your helper inside: double(a)` },
    ],
    solution: `function double(n) {\n  return n * 2\n}\nfunction addDouble(a, b) {\n  return double(a) + b\n}\nconsole.log(addDouble(4, 1))`,
    hints: [`double(4) is 8, plus 1 is 9.`],
    lines: 11,
  }),
  mc(`why split a big job into several small functions?`, `each one is easy to read, test and reuse`, [`the computer needs it`, `it runs faster`, `you can't use return otherwise`], `small functions are easier to get right and easier to fix.`),
  predict(`function exclaim(text) {\n  return text + "!"\n}\nfunction loud(text) {\n  return exclaim(exclaim(text))\n}\nconsole.log(loud("hey"))`, `hey!!`, `exclaim adds one mark. twice adds two.`, OUT),
  term(`write ~isAdult(age)~ returning age >= 18, then ~canEnter(age, hasTicket)~ returning true only when isAdult(age) and hasTicket are both true. show ~canEnter(20, true)~`, {
    expect: [`true`],
    rules: [
      { test: /function\s+isAdult\s*\(\s*age\s*\)/, msg: `first: function isAdult(age) {` },
      { test: /function\s+canEnter\s*\(\s*age\s*,\s*hasTicket\s*\)/, msg: `then: function canEnter(age, hasTicket) {` },
      { test: /isAdult\(\s*age\s*\)\s*&&|&&\s*isAdult\(\s*age\s*\)/, msg: `use your helper with &&: isAdult(age) && hasTicket` },
    ],
    solution: `function isAdult(age) {\n  return age >= 18\n}\nfunction canEnter(age, hasTicket) {\n  return isAdult(age) && hasTicket\n}\nconsole.log(canEnter(20, true))`,
    hints: [`return isAdult(age) && hasTicket`],
    lines: 11,
  }),
  bug(`one line has a problem. which one?`, [`function inc(n) {`, `  return n + 1`, `}`, `function inc2(n) {`, `  return inc(inc(m))`, `}`], 4, `the parameter is n, but this line used m. the computer has no m.`),
  fix(`~full("Jo", "Lee")~ should show ~Jo Lee~ but shows ~JoLee~. fix ~full~`, `function full(first, last) {\n  return first + last\n}\nconsole.log(full("Jo", "Lee"))`, {
    expect: [`Jo Lee`],
    solution: `function full(first, last) {\n  return first + " " + last\n}\nconsole.log(full("Jo", "Lee"))`,
    hints: [`you need a space between the two names.`],
  }),
]);

const l9 = lesson('u5l9', 'AI wrote a function', 'read it before you trust it', [
  say([`an ai can write functions in a second. but it can write a function that looks perfect and quietly does the wrong thing.`, `your job: read it, trace it with a real value, then decide.`], { mood: 'think' }),
  predict(`function discount(price) {\n  return price - 10\n}\nconsole.log(discount(50))`, `40`, `50 minus 10 is 40. note it takes 10 off, it does not take 10 percent off.`, AI_OUT),
  mc(`the ai was asked for "take 10% off". this is its code. is it right?`, `no, it takes 10 off, not 10 percent`, [`yes, it is correct`, `no, it crashes`, `yes, but only for small prices`], `price - 10 subtracts a flat 10. ten percent of 50 would be 5. always check the idea, not just that it runs.`, { code: `function discount(price) {\n  return price - 10\n}`, mono: true, title: `ai-wrote-this.js` }),
  fix(`the ai's ~discount~ should take 10 percent off. fix it so ~discount(50)~ shows ~45~`, `function discount(price) {\n  return price - 10\n}\nconsole.log(discount(50))`, {
    title: `ai-wrote-this.js`,
    expect: [`45`],
    solution: `function discount(price) {\n  return price - price * 0.1\n}\nconsole.log(discount(50))`,
    hints: [`ten percent of price is price * 0.1. subtract that.`],
  }),
  predict(`function findBig(a, b) {\n  if (a > b) {\n    return a\n  }\n  return a\n}\nconsole.log(findBig(2, 9))`, `2`, `the last line returns a instead of b. so it only ever returns the first number when the if fails.`, AI_OUT),
  fix(`~findBig(2, 9)~ should show ~9~. fix the ai's function`, `function findBig(a, b) {\n  if (a > b) {\n    return a\n  }\n  return a\n}\nconsole.log(findBig(2, 9))`, {
    title: `ai-wrote-this.js`,
    expect: [`9`],
    solution: `function findBig(a, b) {\n  if (a > b) {\n    return a\n  }\n  return b\n}\nconsole.log(findBig(2, 9))`,
    hints: [`the last return should give back the other number.`],
  }),
  bug(`the ai says this function checks for even numbers. which line is the bug?`, [`function isEven(n) {`, `  return n % 2 === 1`, `}`, `console.log(isEven(4))`], 1, `n % 2 is 1 for odd numbers. even numbers leave 0.`),
  mc(`the quickest way to check a function an ai wrote is...`, `call it with a few values and compare to what you expect`, [`trust it because it looks neat`, `count the lines`, `rename the function`], `real inputs find real mistakes. try a normal value, a zero, and an edge case.`),
  predict(`function add(a, b) {\n  return a + b\n}\nconsole.log(add("2", 3))`, `23`, `one value is text, so + glues instead of adding. 2 and 3 become 23. ai code can hide this kind of surprise.`, AI_OUT),
  term(`write your own safe version: a function ~addNums~ that returns ~Number(a) + Number(b)~. show ~addNums("2", 3)~`, {
    expect: [`5`],
    rules: [{ test: /Number\(\s*a\s*\)/, msg: `wrap each value: Number(a) + Number(b)` }],
    solution: `function addNums(a, b) {\n  return Number(a) + Number(b)\n}\nconsole.log(addNums("2", 3))`,
    hints: [`Number("2") turns text into a number.`],
    lines: 6,
  }),
]);

const l10 = lesson('u5l10', 'Mini project: price tag', 'three small functions, one tag', [
  say([`mini project. you'll build a tiny price tag maker out of small functions. each task builds on the last.`], { mood: 'excited' }),
  term(`write a function ~withTax~ that takes ~price~ and returns it plus ~20~ percent. show ~withTax(100)~`, {
    expect: [`120`],
    rules: [{ test: /function\s+withTax\s*\(\s*price\s*\)/, msg: `start with: function withTax(price) {` }],
    solution: `function withTax(price) {\n  return price + price * 0.2\n}\nconsole.log(withTax(100))`,
    hints: [`price + price * 0.2`],
    lines: 6,
  }),
  term(`add a function ~label~ that takes ~name~ and ~price~ and returns the text ~name: price~. show ~label("cap", withTax(50))~ (it should show ~cap: 60~)`, {
    starter: `function withTax(price) {\n  return price + price * 0.2\n}\n`,
    expect: [`cap: 60`],
    rules: [{ test: /function\s+label\s*\(\s*name\s*,\s*price\s*\)/, msg: `add: function label(name, price) {` }],
    solution: `function withTax(price) {\n  return price + price * 0.2\n}\nfunction label(name, price) {\n  return name + ": " + price\n}\nconsole.log(label("cap", withTax(50)))`,
    hints: [`return name + ": " + price`],
    lines: 11,
  }),
  term(`add a function ~sale~ that takes a ~price~ and returns half of it. then show the tag for a ~cap~ at ~sale(80)~ with tax (~cap: 48~)`, {
    starter: `function withTax(price) {\n  return price + price * 0.2\n}\nfunction label(name, price) {\n  return name + ": " + price\n}\n`,
    expect: [`cap: 48`],
    rules: [{ test: /function\s+sale\s*\(\s*price\s*\)/, msg: `add: function sale(price) {` }],
    solution: `function withTax(price) {\n  return price + price * 0.2\n}\nfunction label(name, price) {\n  return name + ": " + price\n}\nfunction sale(price) {\n  return price / 2\n}\nconsole.log(label("cap", withTax(sale(80))))`,
    hints: [`sale(80) is 40, withTax(40) is 48.`],
    lines: 15,
  }),
  predict(`function sale(price) {\n  return price / 2\n}\nfunction label(name, price) {\n  return name + ": " + price\n}\nconsole.log(label("hat", sale(30)))`, `hat: 15`, `sale(30) is 15, so the label reads hat: 15.`, OUT),
  say([`nice. three tiny functions, each easy to check, working together. that is how real programs are put together.`], { mood: 'happy' }),
]);

const l11 = lesson('u5l11', 'Checkpoint', 'functions', [
  say([`last stretch of the unit. a mix of everything about functions.`], { mood: 'excited' }),
  predict(`function f(n) {\n  return n + 1\n}\nconsole.log(f(f(1)))`, `3`, `f(1) is 2, then f(2) is 3.`, OUT),
  mc(`which one defines a function that hands back n times 2?`, `function twice(n) { return n * 2 }`, [`function twice(n) { n * 2 }`, `twice(n) = return n * 2`, `function twice { return n * 2 }`], `you need the brackets for the parameter and a return to hand the value back.`, { mono: true }),
  predict(`const sq = (n) => n * n\nconsole.log(sq(6))`, `36`, `an arrow with one expression returns it automatically.`, OUT),
  predict(`function g() {\n  let secret = 1\n  return secret\n}\nconsole.log(g() + 1)`, `2`, `g() returns 1, and 1 plus 1 is 2.`, OUT),
  mc(`what is the value of ~f()~ when f has no return?`, `undefined`, [`0`, `an empty string`, `null`], `a function with no return hands back undefined.`, { mono: true }),
  term(`write a function ~avg~ that returns the average of ~a~ and ~b~. show ~avg(4, 10)~`, {
    expect: [`7`],
    rules: [{ test: /function\s+avg\s*\(\s*a\s*,\s*b\s*\)/, msg: `start with: function avg(a, b) {` }],
    solution: `function avg(a, b) {\n  return (a + b) / 2\n}\nconsole.log(avg(4, 10))`,
    hints: [`add them, then divide by 2. brackets matter.`],
    lines: 6,
  }),
  fix(`~isTeen(15)~ should be ~true~ but it crashes. fix it`, `function isTeen(age) {\n  return age >= 13 && age < 20\n}\nconsole.log(isTeen(15)`, {
    expect: [`true`],
    solution: `function isTeen(age) {\n  return age >= 13 && age < 20\n}\nconsole.log(isTeen(15))`,
    hints: [`count the round brackets on the last line.`],
  }),
  predict(`function pick(a, b) {\n  if (a > b) {\n    return "first"\n  }\n  return "second"\n}\nconsole.log(pick(4, 4))`, `second`, `4 is not bigger than 4, so the if is false.`, OUT),
  say([`that's unit 5. you can write, reuse and combine functions now.`, `next up: arrays and loops, where you handle lots of things at once.`], { mood: 'excited' }),
]);

export const unit5 = {
  id: 'u5',
  title: 'Unit 5',
  subtitle: 'Functions',
  color: '#ff9f5a',
  dark: '#d97a33',
  icon: 'gear',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11],
};
