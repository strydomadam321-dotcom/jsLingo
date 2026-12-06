import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 9: Classes and modules.
// Classes run in the terminal. Modules (import and export) cannot, because a module needs several files, so they are
// taught with pictures (visual: files) and questions that never run code (mc, bug, and predict with static: true).
// Classes use a constructor and this.field = ..., no class fields and no # private names, so they run everywhere.

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };

const DOGS = {
  kind: 'blueprint',
  cls: { name: 'Dog', fields: ['name', 'age'], methods: ['bark()'] },
  items: [
    { name: 'rex', values: ['"Rex"', '3'] },
    { name: 'mia', values: ['"Mia"', '5'] },
  ],
  verb: 'new Dog(...)',
};

const NEW_STEPS = { kind: 'steps', items: [`new makes an empty object`, `the constructor runs, and this points at that new object`, `the finished object is handed back to you`] };

const l1 = lesson('u9l1', 'Why classes', 'a blueprint for objects', [
  say([`in unit 7 you made objects by hand. one dog is easy. but imagine a game with 100 dogs, all with a name, an age and a bark.`, `typing 100 objects is boring, and one typo in a key breaks it. you already know the fix for repeating yourself: a function.`], { mood: 'idle' }),
  say([`a function that builds and returns an object. one blueprint, as many dogs as you want.`], {
    mood: 'think',
    demo: { code: `function makeDog(name, age) {\n  return { name: name, age: age }\n}\nlet rex = makeDog("Rex", 3)\nlet mia = makeDog("Mia", 5)\nconsole.log(rex)\nconsole.log(mia)`, out: [`{ name: 'Rex', age: 3 }`, `{ name: 'Mia', age: 5 }`] },
  }),
  say([`a class is that same idea with extra powers. you write the blueprint once, and then you stamp objects out of it.`, `the class holds the plan. the objects hold the real values.`], { mood: 'happy', visual: DOGS }),
  mc(`what is a class?`, `a blueprint for making objects`, [`a kind of loop`, `a type of number`, `a place to store files`], `the class is the plan. each object you make from it is a real thing built from that plan.`),
  mc(`which one in the picture is the blueprint?`, `Dog`, [`rex`, `mia`, `the number 3`], `Dog is the class. rex and mia are objects made from it.`, { visual: DOGS }),
  mc(`rex and mia come from the same class. what do they share?`, `the same fields and abilities`, [`the same name`, `the same age`, `nothing`], `both have a name, an age and a bark. but each one keeps its own values.`, { visual: DOGS }),
  mc(`how many objects can one class make?`, `as many as you want`, [`only one`, `exactly two`, `ten at most`], `a blueprint can be used again and again. that is the whole point.`),
  predict(`function makeDog(name, age) {\n  return { name: name, age: age }\n}\nlet d = makeDog("Rex", 3)\nconsole.log(d.name)`, `Rex`, `the function builds an object and returns it, so d.name is Rex.`, OUT),
  predict(`function makeDog(name, age) {\n  return { name: name, age: age }\n}\nlet a = makeDog("A", 1)\nlet b = makeDog("B", 2)\nconsole.log(a.age + b.age)`, `3`, `each object has its own age. 1 plus 2 is 3.`, OUT),
  term(`write a function ~makePlayer(name, hp)~ that returns an object with ~name~ and ~hp~. show ~makePlayer("Ada", 100).hp~`, {
    expect: [`100`],
    rules: [{ test: /function\s+makePlayer\s*\(\s*name\s*,\s*hp\s*\)/, msg: `start with: function makePlayer(name, hp) {` }, { test: /return/, msg: `return the new object.` }],
    solution: `function makePlayer(name, hp) {\n  return { name: name, hp: hp }\n}\nconsole.log(makePlayer("Ada", 100).hp)`,
    hints: [`return { name: name, hp: hp }`],
    lines: 6,
  }),
  bug(`this should build a dog object, but ~makeDog("Rex").name~ is undefined... or worse. which line is wrong?`, [`function makeDog(name) {`, `  { name: name }`, `}`], 1, `there is no return, so nothing comes back. it needs: return { name: name }.`),
  say([`next: the real class syntax. it looks a bit different, but it is the same idea.`], { mood: 'excited' }),
]);

const l2 = lesson('u9l2', 'Your first class', 'class, constructor, new', [
  say([`a class is written with the word ~class~ and a name that starts with a capital letter. inside it goes a special function called ~constructor~. it runs once for every new object.`], { mood: 'idle' }),
  say([`~this.name = name~ means: put the name I was given on this new object. then ~new Dog("Rex")~ stamps one out.`], {
    mood: 'think',
    demo: { code: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.name)\nconsole.log(rex)`, out: [`Rex`, `Dog { name: 'Rex' }`] },
  }),
  say([`what ~new~ really does, in three moves.`], { mood: 'happy', visual: NEW_STEPS }),
  predict(`class Cat {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet c = new Cat("Tom")\nconsole.log(c.name)`, `Tom`, `new Cat("Tom") runs the constructor with name set to Tom, so c.name is Tom.`, OUT),
  predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet a = new Dog("A")\nlet b = new Dog("B")\nconsole.log(a.name + b.name)`, `AB`, `two separate objects. each one keeps its own name.`, OUT),
  predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nconsole.log(new Dog("Rex"))`, `Dog { name: 'Rex' }`, `an object made by a class prints with the class name in front.`, { ...OUT, wrongs: [`{ name: 'Rex' }`, `Rex`, `Dog`] }),
  predict(`class Box {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n}\nlet b = new Box(3, 4)\nconsole.log(b.w * b.h)`, `12`, `the constructor stores 3 and 4. then 3 times 4 is 12.`, OUT),
  mc(`which word makes a new object from a class?`, `new`, [`make`, `create`, `class`], `new Dog(...) is how you stamp one out.`),
  mc(`when does the constructor run?`, `once, each time you use new`, [`only once ever`, `when you print the object`, `never by itself`], `every new object gets its own setup.`),
  term(`write a class ~Player~ whose constructor takes ~name~ and ~hp~ and stores both. then show ~new Player("Ada", 100).hp~`, {
    expect: [`100`],
    rules: [{ test: /class\s+Player\s*\{/, msg: `start with: class Player {` }, { test: /constructor\s*\(\s*name\s*,\s*hp\s*\)/, msg: `add: constructor(name, hp) {` }, { test: /this\.hp\s*=/, msg: `store it with: this.hp = hp` }],
    solution: `class Player {\n  constructor(name, hp) {\n    this.name = name\n    this.hp = hp\n  }\n}\nconsole.log(new Player("Ada", 100).hp)`,
    hints: [`inside the constructor: this.name = name and this.hp = hp.`],
    lines: 9,
  }),
  fix(`it crashes. you forgot a word. fix it so it shows ~Rex~`, `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet rex = Dog("Rex")\nconsole.log(rex.name)`, {
    expect: [`Rex`],
    solution: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.name)`,
    hints: [`a class needs the word new in front of it.`],
  }),
  fix(`it shows ~undefined~. fix it so it shows ~Rex~`, `class Dog {\n  constructor(name) {\n    name = name\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.name)`, {
    expect: [`Rex`],
    solution: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.name)`,
    hints: [`name = name only changes the parameter. the object needs this.name.`],
  }),
  bug(`this class never stores the name on the object. which line?`, [`class Dog {`, `  constructor(name) {`, `    let n = name`, `  }`, `}`], 2, `let n creates a variable that disappears. use this.name = name to keep it on the object.`),
  blocks(`build the class`, [`class Dog {`, `  constructor(name) {`, `    this.name = name`, `  }`, `}`], { join: '\n', decoys: [`function Dog {`, `    name = name`], explain: `class, then constructor, then this.name = name inside it.` }),
]);

const THIS_CARDS = {
  kind: 'cards',
  items: [
    { title: 'rex.who()', text: 'left of the dot is rex, so this is rex', code: 'this.name  >  "Rex"', tone: 'mint' },
    { title: 'mia.who()', text: 'left of the dot is mia, so this is mia', code: 'this.name  >  "Mia"', tone: 'cyan' },
  ],
};

const l3 = lesson('u9l3', 'What is this', 'the word that means me', [
  say([`inside a class, ~this~ means the object we are working on right now. think of the word "me": when Ana says it, it means Ana. when Bo says it, it means Bo.`], { mood: 'idle' }),
  say([`the rule: ~this~ is whatever is on the left of the dot when you call the method.`], { mood: 'think', visual: THIS_CARDS }),
  say([`same code, different object, different answer.`], {
    mood: 'happy',
    demo: { code: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    console.log("I am " + this.name)\n  }\n}\nlet a = new Dog("Rex")\nlet b = new Dog("Mia")\na.who()\nb.who()`, out: [`I am Rex`, `I am Mia`] },
  }),
  mc(`inside a method, what does ~this~ mean?`, `the object the method was called on`, [`the class itself`, `the last number used`, `the whole program`], `rex.who() makes this mean rex. mia.who() makes it mean mia.`),
  mc(`~mia.who()~ runs. what is ~this~ inside who?`, `mia`, [`rex`, `Dog`, `undefined`], `the thing left of the dot is the object that gets to be this.`),
  predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return "I am " + this.name\n  }\n}\nlet a = new Dog("Rex")\nlet b = new Dog("Mia")\nconsole.log(b.who())\nconsole.log(a.who())`, [`I am Mia`, `I am Rex`], `b first, so Mia, then a, so Rex.`, LINES),
  predict(`class Counter {\n  constructor() {\n    this.n = 0\n  }\n  up() {\n    this.n = this.n + 1\n  }\n}\nlet a = new Counter()\nlet b = new Counter()\na.up()\na.up()\nb.up()\nconsole.log(a.n)\nconsole.log(b.n)`, [`2`, `1`], `each counter keeps its own n. a went up twice, b once.`, LINES),
  say([`one trap. if you pull a method out of its object, there is nothing left of the dot, so this is lost.`], {
    mood: 'think',
    demo: { code: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return this.name\n  }\n}\nlet rex = new Dog("Rex")\nlet f = rex.who\ntry {\n  f()\n} catch (e) {\n  console.log(e.name)\n}`, out: [`TypeError`] },
  }),
  predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return this.name\n  }\n}\nlet rex = new Dog("Rex")\nlet f = rex.who\ntry {\n  console.log(f())\n} catch (e) {\n  console.log("lost this")\n}`, `lost this`, `f() has no object left of the dot, so this is undefined and reading its name crashes.`, OUT),
  fix(`it crashes. call the method on the object so ~this~ is ~rex~. it should show ~Rex~`, `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return this.name\n  }\n}\nlet rex = new Dog("Rex")\nlet f = rex.who\nconsole.log(f())`, {
    expect: [`Rex`],
    solution: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  who() {\n    return this.name\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.who())`,
    hints: [`skip the f variable and write rex.who() so there is something left of the dot.`],
  }),
  bug(`this method should show the dog's name but shows an error. which line?`, [`class Dog {`, `  constructor(name) {`, `    this.name = name`, `  }`, `  who() {`, `    return name`, `  }`, `}`], 5, `name alone is not defined here. the field lives on the object, so use this.name.`),
  mc(`a method says ~return name~ but means the object's name. what is missing?`, `this.`, [`new`, `a semicolon`, `class`], `the object's own values are always reached through this.`),
]);

const l4 = lesson('u9l4', 'Methods', 'functions that live in a class', [
  say([`a method is just a function that lives inside a class. you write it without the word ~function~. every object made from the class can call it.`], { mood: 'idle' }),
  say([`it can read this, take parameters and return values, like any function.`], {
    mood: 'think',
    demo: { code: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  bark() {\n    return this.name + " says woof"\n  }\n  repeat(times) {\n    let s = ""\n    for (let i = 0; i < times; i++) {\n      s = s + "woof "\n    }\n    return s\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.bark())\nconsole.log(rex.repeat(2))`, out: [`Rex says woof`, `woof woof `] },
  }),
  predict(`class Greeter {\n  constructor(word) {\n    this.word = word\n  }\n  say(name) {\n    return this.word + ", " + name\n  }\n}\nlet g = new Greeter("hello")\nconsole.log(g.say("Ana"))`, `hello, Ana`, `the word is on the object. the name is a parameter of the method.`, OUT),
  say([`methods can call other methods on the same object with ~this~.`], {
    mood: 'happy',
    demo: { code: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  area() {\n    return this.w * this.h\n  }\n  describe() {\n    return "area is " + this.area()\n  }\n}\nconsole.log(new Rect(3, 4).describe())`, out: [`area is 12`] },
  }),
  predict(`class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  area() {\n    return this.w * this.h\n  }\n  double() {\n    return this.area() * 2\n  }\n}\nconsole.log(new Rect(2, 5).double())`, `20`, `area is 10, and double is that times 2.`, OUT),
  mc(`how do you call a method?`, `with the object, a dot and parentheses`, [`with the class name only`, `with the word method`, `with square brackets`], `like rex.bark(). the object before the dot becomes this.`),
  mc(`~rex.bark~ without the brackets gives you...`, `the function itself, it does not run`, [`the dog barking`, `an error`, `the word woof`], `no brackets means no call. the method is just sitting there.`),
  term(`write a class ~Rect~ with ~w~ and ~h~ and a method ~area()~ that returns ~w * h~. show the area of ~new Rect(3, 4)~`, {
    expect: [`12`],
    rules: [{ test: /class\s+Rect\s*\{/, msg: `start with: class Rect {` }, { test: /area\s*\(\s*\)\s*\{/, msg: `add a method: area() {` }, { test: /this\.w/, msg: `use this.w inside the method.` }],
    solution: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area())`,
    hints: [`area() { return this.w * this.h }`],
    lines: 12,
  }),
  term(`write a class ~Circle~ with ~r~ and a method ~perimeter()~ that returns ~2 * 3 * r~. show the perimeter of ~new Circle(5)~`, {
    expect: [`30`],
    rules: [{ test: /class\s+Circle\s*\{/, msg: `start with: class Circle {` }, { test: /perimeter\s*\(\s*\)\s*\{/, msg: `add a method: perimeter() {` }],
    solution: `class Circle {\n  constructor(r) {\n    this.r = r\n  }\n  perimeter() {\n    return 2 * 3 * this.r\n  }\n}\nconsole.log(new Circle(5).perimeter())`,
    hints: [`return 2 * 3 * this.r`],
    lines: 11,
  }),
  fix(`~area()~ shows ~NaN~. fix it so it shows ~12~`, `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  area() {\n    return w * h\n  }\n}\nconsole.log(new Rect(3, 4).area())`, {
    expect: [`12`],
    solution: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area())`,
    hints: [`inside a method the fields are this.w and this.h.`],
  }),
  bug(`this method call is wrong. which line?`, [`class Dog {`, `  bark() {`, `    return "woof"`, `  }`, `}`, `let d = new Dog()`, `console.log(d.bark)`], 6, `d.bark without brackets does not run the method. it needs d.bark().`),
  blocks(`build a class with a method that returns ~"woof"~`, [`class Dog {`, `  bark() {`, `    return "woof"`, `  }`, `}`], { join: '\n', decoys: [`  function bark() {`, `  bark {`], explain: `a method has a name, brackets and a body. no function keyword.` }),
]);

const l5 = lesson('u9l5', 'Changing state', 'objects that remember', [
  say([`an object can remember things between calls. a method changes a field, and the new value stays on the object.`, `this is where classes shine: a bank account, a score, a health bar.`], { mood: 'idle' }),
  say([`a counter. every call to ~up()~ changes the object itself.`], {
    mood: 'think',
    demo: { code: `class Counter {\n  constructor() {\n    this.n = 0\n  }\n  up() {\n    this.n = this.n + 1\n  }\n}\nlet c = new Counter()\nc.up()\nc.up()\nc.up()\nconsole.log(c.n)`, out: [`3`] },
  }),
  predict(`class Score {\n  constructor() {\n    this.points = 10\n  }\n  add(n) {\n    this.points = this.points + n\n  }\n}\nlet s = new Score()\ns.add(5)\ns.add(7)\nconsole.log(s.points)`, `22`, `10, then 15, then 22. the object keeps its changes.`, OUT),
  say([`and you know from unit 8 how to refuse bad input. a method can throw.`], {
    mood: 'happy',
    demo: { code: `class Account {\n  constructor(balance) {\n    this.balance = balance\n  }\n  deposit(n) {\n    this.balance = this.balance + n\n  }\n  withdraw(n) {\n    if (n > this.balance) {\n      throw new Error("not enough money")\n    }\n    this.balance = this.balance - n\n  }\n}\nlet a = new Account(50)\na.deposit(30)\na.withdraw(20)\nconsole.log(a.balance)\ntry {\n  a.withdraw(500)\n} catch (e) {\n  console.log(e.message)\n}`, out: [`60`, `not enough money`] },
  }),
  predict(`class Account {\n  constructor(balance) {\n    this.balance = balance\n  }\n  withdraw(n) {\n    if (n > this.balance) {\n      throw new Error("no")\n    }\n    this.balance = this.balance - n\n  }\n}\nlet a = new Account(10)\ntry {\n  a.withdraw(4)\n  a.withdraw(8)\n} catch (e) {\n  console.log(e.message)\n}\nconsole.log(a.balance)`, [`no`, `6`], `the first withdraw works and leaves 6. the second throws before it can change anything.`, LINES),
  say([`a method can also ~return this~. then you can chain calls one after another.`], {
    mood: 'excited',
    demo: { code: `class Counter {\n  constructor() {\n    this.n = 0\n  }\n  up() {\n    this.n = this.n + 1\n    return this\n  }\n}\nlet c = new Counter()\nc.up().up().up()\nconsole.log(c.n)`, out: [`3`] },
  }),
  predict(`class Counter {\n  constructor() {\n    this.n = 0\n  }\n  up() {\n    this.n++\n    return this\n  }\n}\nconsole.log(new Counter().up().up().n)`, `2`, `each up() hands the same object back, so the next up() works on it.`, OUT),
  mc(`two accounts are made from the same class. one deposits money. does the other change?`, `no, each object keeps its own balance`, [`yes, both change`, `only the first one`, `the class changes`], `fields belong to the object, not to the class.`),
  term(`write a class ~Score~ that starts at ~0~ points. add a method ~add(n)~ that raises the points. call ~add(5)~ twice and show ~points~`, {
    expect: [`10`],
    rules: [{ test: /class\s+Score\s*\{/, msg: `start with: class Score {` }, { test: /add\s*\(\s*n\s*\)\s*\{/, msg: `add a method: add(n) {` }],
    solution: `class Score {\n  constructor() {\n    this.points = 0\n  }\n  add(n) {\n    this.points = this.points + n\n  }\n}\nlet s = new Score()\ns.add(5)\ns.add(5)\nconsole.log(s.points)`,
    hints: [`this.points = this.points + n`],
    lines: 14,
  }),
  term(`write a class ~Wallet~ that starts with ~coins~ given to the constructor. add ~spend(n)~: if n is more than coins throw ~new Error("too expensive")~, else subtract it. spend ~3~ from ~new Wallet(10)~ and show ~coins~, then try spending ~50~ and show the error message`, {
    expect: [`7`, `too expensive`],
    rules: [{ test: /class\s+Wallet\s*\{/, msg: `start with: class Wallet {` }, { test: /spend\s*\(\s*n\s*\)\s*\{/, msg: `add a method: spend(n) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw an Error when it costs too much.` }],
    solution: `class Wallet {\n  constructor(coins) {\n    this.coins = coins\n  }\n  spend(n) {\n    if (n > this.coins) {\n      throw new Error("too expensive")\n    }\n    this.coins = this.coins - n\n  }\n}\nlet w = new Wallet(10)\nw.spend(3)\nconsole.log(w.coins)\ntry {\n  w.spend(50)\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`if (n > this.coins) { throw new Error("too expensive") } then this.coins = this.coins - n`],
    lines: 20,
  }),
  fix(`~deposit~ does not seem to change the balance. fix it so it shows ~80~`, `class Account {\n  constructor(balance) {\n    this.balance = balance\n  }\n  deposit(n) {\n    let total = this.balance + n\n  }\n}\nlet a = new Account(50)\na.deposit(30)\nconsole.log(a.balance)`, {
    expect: [`80`],
    solution: `class Account {\n  constructor(balance) {\n    this.balance = balance\n  }\n  deposit(n) {\n    this.balance = this.balance + n\n  }\n}\nlet a = new Account(50)\na.deposit(30)\nconsole.log(a.balance)`,
    hints: [`the result must be stored back on the object: this.balance = ...`],
  }),
  bug(`this should lower the health but it never does. which line?`, [`class Hero {`, `  constructor() {`, `    this.hp = 100`, `  }`, `  hit(n) {`, `    let hp = this.hp - n`, `  }`, `}`], 5, `let hp makes a throwaway variable. the object only changes with this.hp = ...`),
]);

const l6 = lesson('u9l6', 'Getters and statics', 'two handy extras', [
  say([`two small tools make classes nicer. first, a getter: a method you read like a field, with no brackets.`], { mood: 'idle' }),
  say([`write ~get~ before the name. then ~rect.area~ works, and it is always fresh.`], {
    mood: 'think',
    demo: { code: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nlet r = new Rect(3, 4)\nconsole.log(r.area)\nr.w = 10\nconsole.log(r.area)`, out: [`12`, `40`] },
  }),
  predict(`class Person {\n  constructor(first, last) {\n    this.first = first\n    this.last = last\n  }\n  get full() {\n    return this.first + " " + this.last\n  }\n}\nlet p = new Person("Ada", "Lovelace")\nconsole.log(p.full)`, `Ada Lovelace`, `a getter is read like a field, with no brackets.`, OUT),
  predict(`class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nlet r = new Rect(2, 3)\nr.h = 10\nconsole.log(r.area)`, `20`, `the getter works the value out again every time you read it.`, OUT),
  mc(`how do you read a getter called ~area~?`, `r.area`, [`r.area()`, `r.get area`, `area(r)`], `a getter looks like a field. no brackets.`, { mono: true }),
  say([`second, a static method. it belongs to the class itself, not to any one object. you call it on the class name.`], {
    mood: 'happy',
    demo: { code: `class Mathy {\n  static double(n) {\n    return n * 2\n  }\n}\nconsole.log(Mathy.double(8))`, out: [`16`] },
  }),
  say([`static is perfect for a tool that does not need an object, like a helper that builds one for you.`], {
    mood: 'excited',
    demo: { code: `class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  static puppy() {\n    return new Dog("Puppy")\n  }\n}\nlet p = Dog.puppy()\nconsole.log(p.name)`, out: [`Puppy`] },
  }),
  predict(`class Temp {\n  static toF(c) {\n    return c * 9 / 5 + 32\n  }\n}\nconsole.log(Temp.toF(100))`, `212`, `100 times 9 over 5 is 180, plus 32 is 212.`, OUT),
  mc(`~Dog.puppy()~ is a static method. what do you need to call it?`, `only the class, no object`, [`an object first`, `the new keyword on a dog`, `a getter`], `static methods live on the class itself.`),
  mc(`a static method tries to use ~this.name~. what does it find?`, `nothing useful, there is no object`, [`the first dog's name`, `the class name`, `an empty text`], `a static method is called on the class, so there is no single object for this to be.`),
  term(`write a class ~Rect~ with ~w~ and ~h~ and a getter ~area~ that returns the width times the height. show the area of ~new Rect(5, 2)~`, {
    expect: [`10`],
    rules: [{ test: /get\s+area\s*\(\s*\)\s*\{/, msg: `add a getter: get area() {` }],
    solution: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(5, 2).area)`,
    hints: [`get area() { return this.w * this.h } and read it without brackets.`],
    lines: 12,
  }),
  term(`write a class ~Util~ with a static method ~max(a, b)~ that returns the bigger number. show ~Util.max(4, 9)~`, {
    expect: [`9`],
    rules: [{ test: /class\s+Util\s*\{/, msg: `start with: class Util {` }, { test: /static\s+max\s*\(\s*a\s*,\s*b\s*\)/, msg: `add: static max(a, b) {` }],
    solution: `class Util {\n  static max(a, b) {\n    return a > b ? a : b\n  }\n}\nconsole.log(Util.max(4, 9))`,
    hints: [`return a > b ? a : b`],
    lines: 8,
  }),
  fix(`it should show ~12~ but shows a function. fix it`, `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area())`, {
    expect: [`12`],
    solution: `class Rect {\n  constructor(w, h) {\n    this.w = w\n    this.h = h\n  }\n  get area() {\n    return this.w * this.h\n  }\n}\nconsole.log(new Rect(3, 4).area)`,
    hints: [`a getter is read without brackets.`],
  }),
]);

const TREE = {
  kind: 'tree',
  parent: { title: 'Animal', lines: ['name', 'eat()'] },
  children: [
    { title: 'Dog', lines: ['name', 'eat()', 'bark()'] },
    { title: 'Cat', lines: ['name', 'eat()', 'purr()'] },
  ],
  verb: 'extends',
};

const l7 = lesson('u9l7', 'Inheritance', 'a class built on another', [
  say([`dogs and cats both have a name and both eat. do you write that twice? no. you put what they share in one class, and let the others build on top of it.`], { mood: 'idle' }),
  say([`~extends~ means "start with everything from that class". the new class then adds its own things.`], { mood: 'think', visual: TREE }),
  say([`a Dog gets name and eat() for free, and adds bark().`], {
    mood: 'happy',
    demo: { code: `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n  eat() {\n    return this.name + " is eating"\n  }\n}\nclass Dog extends Animal {\n  bark() {\n    return this.name + " says woof"\n  }\n}\nlet rex = new Dog("Rex")\nconsole.log(rex.eat())\nconsole.log(rex.bark())`, out: [`Rex is eating`, `Rex says woof`] },
  }),
  mc(`which class is the parent in the picture?`, `Animal`, [`Dog`, `Cat`, `eat()`], `the parent is the one at the top. the others extend it.`, { visual: TREE }),
  mc(`~class Cat extends Animal~. what does a Cat have?`, `everything Animal has, plus its own`, [`only its own things`, `nothing`, `only the name`], `extends copies the abilities down, and the child can add more.`),
  predict(`class Animal {\n  constructor(name) {\n    this.name = name\n  }\n  eat() {\n    return this.name + " eats"\n  }\n}\nclass Cat extends Animal {\n  purr() {\n    return "purr"\n  }\n}\nlet c = new Cat("Tom")\nconsole.log(c.eat())\nconsole.log(c.purr())`, [`Tom eats`, `purr`], `Cat did not write eat(), but it inherited it from Animal.`, LINES),
  say([`when the child needs its own constructor, it must call ~super(...)~ first. that runs the parent's constructor so the parent's setup still happens.`], {
    mood: 'think',
    demo: { code: `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  constructor(name, tricks) {\n    super(name)\n    this.tricks = tricks\n  }\n}\nconsole.log(new Dog("Rex", 3))`, out: [`Dog { name: 'Rex', tricks: 3 }`] },
  }),
  predict(`class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  constructor(name, tricks) {\n    super(name)\n    this.tricks = tricks\n  }\n}\nlet d = new Dog("Rex", 3)\nconsole.log(d.name + " " + d.tricks)`, `Rex 3`, `super(name) let the parent store the name. the dog stored the tricks.`, OUT),
  mc(`what does ~super(name)~ do?`, `runs the parent's constructor`, [`makes a super dog`, `deletes the parent`, `copies the class`], `the parent gets to set up its part first.`),
  mc(`a child class has its own constructor but never calls ~super~. what happens?`, `it crashes when you use new`, [`it works normally`, `the parent is skipped quietly`, `nothing happens`], `a class that extends another must call super before it touches this.`),
  term(`write ~Animal~ with a ~name~, and ~Cat extends Animal~ with a method ~purr()~ that returns ~name + " purrs"~. show ~new Cat("Tom").purr()~`, {
    expect: [`Tom purrs`],
    rules: [{ test: /class\s+Animal\s*\{/, msg: `first write: class Animal {` }, { test: /class\s+Cat\s+extends\s+Animal\s*\{/, msg: `then: class Cat extends Animal {` }],
    solution: `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Cat extends Animal {\n  purr() {\n    return this.name + " purrs"\n  }\n}\nconsole.log(new Cat("Tom").purr())`,
    hints: [`Cat needs no constructor of its own, it inherits Animal's.`],
    lines: 14,
  }),
  fix(`it crashes. fix the ~Dog~ constructor so it shows ~Rex 3~`, `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  constructor(name, tricks) {\n    this.tricks = tricks\n  }\n}\nlet d = new Dog("Rex", 3)\nconsole.log(d.name + " " + d.tricks)`, {
    expect: [`Rex 3`],
    solution: `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  constructor(name, tricks) {\n    super(name)\n    this.tricks = tricks\n  }\n}\nlet d = new Dog("Rex", 3)\nconsole.log(d.name + " " + d.tricks)`,
    hints: [`call super(name) first, before this.tricks.`],
  }),
  bug(`this child class is built wrong. which line?`, [`class Animal {`, `  eat() {`, `    return "nom"`, `  }`, `}`, `class Dog from Animal {`, `}`], 5, `the word is extends, not from.`),
]);

const OVERRIDE_TREE = {
  kind: 'tree',
  parent: { title: 'Animal', lines: ['speak()  "..."'] },
  children: [
    { title: 'Dog', lines: ['speak()  "woof"'], tone: 'cyan' },
    { title: 'Cat', lines: ['speak()  "meow"'], tone: 'cyan' },
  ],
  verb: 'each replaces speak()',
};

const l8 = lesson('u9l8', 'Override and instanceof', 'change what you inherit', [
  say([`a child can keep a method from its parent, or replace it. replacing is called overriding. you just write a method with the same name.`], { mood: 'idle', visual: OVERRIDE_TREE }),
  say([`the child's version wins.`], {
    mood: 'think',
    demo: { code: `class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return "woof"\n  }\n}\nclass Fish extends Animal {}\nconsole.log(new Dog().speak())\nconsole.log(new Fish().speak())`, out: [`woof`, `...`] },
  }),
  predict(`class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Cat extends Animal {\n  speak() {\n    return "meow"\n  }\n}\nlet list = [new Animal(), new Cat()]\nfor (const a of list) {\n  console.log(a.speak())\n}`, [`...`, `meow`], `same call, but each object uses its own version. this is called polymorphism, a fancy word for it.`, LINES),
  say([`inside the override you can still call the parent's version with ~super.speak()~, and add to it.`], {
    mood: 'happy',
    demo: { code: `class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return super.speak() + " woof"\n  }\n}\nconsole.log(new Dog().speak())`, out: [`... woof`] },
  }),
  predict(`class A {\n  hi() {\n    return "a"\n  }\n}\nclass B extends A {\n  hi() {\n    return super.hi() + "b"\n  }\n}\nclass C extends B {\n  hi() {\n    return super.hi() + "c"\n  }\n}\nconsole.log(new C().hi())`, `abc`, `C asks B, which asks A. each adds its letter on the way back.`, OUT),
  mc(`~Dog~ and ~Animal~ both have ~speak()~. a dog calls it. which one runs?`, `the Dog version`, [`the Animal version`, `both at once`, `neither`], `the closest class wins. the child's own method is found first.`),
  mc(`what does ~super.speak()~ do inside Dog?`, `calls the Animal version of speak`, [`makes the dog silent`, `deletes speak`, `calls Dog again, forever`], `it reaches up to the parent's method.`),
  say([`one more tool: ~instanceof~ asks "was this object made from that class, or a class below it?"`], {
    mood: 'excited',
    demo: { code: `class Animal {}\nclass Dog extends Animal {}\nlet d = new Dog()\nconsole.log(d instanceof Dog)\nconsole.log(d instanceof Animal)\nconsole.log(d instanceof Array)`, out: [`true`, `true`, `false`] },
  }),
  predict(`class Animal {}\nclass Dog extends Animal {}\nclass Cat extends Animal {}\nlet c = new Cat()\nconsole.log(c instanceof Cat)\nconsole.log(c instanceof Dog)\nconsole.log(c instanceof Animal)`, [`true`, `false`, `true`], `a cat is a Cat and an Animal, but not a Dog.`, LINES),
  mc(`~rex instanceof Animal~ where Rex is a Dog that extends Animal. what is it?`, `true`, [`false`, `undefined`, `an error`], `a dog is also an animal. instanceof looks up the whole family.`, { mono: true }),
  term(`write ~Animal~ with ~speak()~ returning ~"..."~, and ~Dog extends Animal~ that overrides ~speak()~ to return ~"woof"~. show both ~new Animal().speak()~ and ~new Dog().speak()~`, {
    expect: [`...`, `woof`],
    rules: [{ test: /class\s+Dog\s+extends\s+Animal\s*\{/, msg: `add: class Dog extends Animal {` }, { test: /speak\s*\(\s*\)\s*\{[\s\S]*speak\s*\(\s*\)\s*\{/, msg: `both classes need their own speak() {` }],
    solution: `class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return "woof"\n  }\n}\nconsole.log(new Animal().speak())\nconsole.log(new Dog().speak())`,
    hints: [`give Dog a method with the same name as the parent's.`],
    lines: 15,
  }),
  fix(`make the dog say ~... woof~ by keeping the parent's part. fix ~Dog~`, `class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return "woof"\n  }\n}\nconsole.log(new Dog().speak())`, {
    expect: [`... woof`],
    solution: `class Animal {\n  speak() {\n    return "..."\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return super.speak() + " woof"\n  }\n}\nconsole.log(new Dog().speak())`,
    hints: [`return super.speak() + " woof"`],
  }),
  bug(`this should show true but the check is written wrong. which line?`, [`class Animal {}`, `class Dog extends Animal {}`, `let d = new Dog()`, `console.log(d instanceof "Dog")`], 3, `instanceof needs the class itself, not a text. it is d instanceof Dog.`),
]);

const FILES1 = {
  kind: 'files',
  files: [
    { name: 'math.js', code: `export function add(a, b) {\n  return a + b\n}` },
    { name: 'app.js', code: `import { add } from "./math.js"\nconsole.log(add(2, 3))` },
  ],
  links: ['export add  >  import add'],
};

const SHELF = {
  kind: 'cards',
  items: [
    { title: 'a file', text: 'one room. things inside are private by default.', tone: 'gray' },
    { title: 'export', text: 'put something on the shelf by the door, so others can take it.', code: 'export function add() {}', tone: 'mint' },
    { title: 'import', text: 'walk to another room and take it from the shelf.', code: 'import { add } from "./math.js"', tone: 'cyan' },
  ],
};

const l9 = lesson('u9l9', 'Modules', 'one file shares with another', [
  say([`real programs do not live in one file. a game might have hundreds. so code is split into files, and each file is called a module.`, `the terminal here only runs a single file. so this lesson is pictures and questions, but everything in it works exactly like this in real projects.`], { mood: 'idle' }),
  say([`think of each file as a room. by default, what is inside a room stays inside. two small words open the door.`], { mood: 'think', visual: SHELF }),
  say([`~math.js~ puts ~add~ on the shelf with ~export~. ~app.js~ takes it with ~import~ and uses it like any function you wrote yourself.`], { mood: 'happy', visual: FILES1 }),
  mc(`what does ~export~ do?`, `makes something available to other files`, [`runs the code`, `deletes the code`, `prints it`], `without export, a thing stays private inside its own file.`),
  mc(`what does ~import { add } from "./math.js"~ do?`, `brings add in from the file math.js`, [`creates a new file`, `runs add right away`, `renames add`], `the curly brackets name what you want to take. the path says which file.`, { mono: true }),
  mc(`~math.js~ has a function ~secret~ with no export. can ~app.js~ import it?`, `no, it stays private`, [`yes, any file can`, `only if it is first`, `yes, with a longer path`], `a file only shares what it exports.`, { visual: FILES1 }),
  predict(`import { add } from "./math.js"\nconsole.log(add(2, 3))`, `5`, `add comes from math.js and adds 2 and 3.`, { ...OUT, static: true, wrongs: [`23`, `undefined`, `an error`], prompt: `math.js exports add (a + b). what does app.js print?` }),
  say([`a file can export several things. list the ones you want inside the curly brackets. ~as~ renames one on arrival.`], {
    mood: 'excited',
    visual: {
      kind: 'files',
      files: [
        { name: 'tools.js', code: `export function add(a, b) {\n  return a + b\n}\nexport function sub(a, b) {\n  return a - b\n}` },
        { name: 'app.js', code: `import { add, sub as minus } from "./tools.js"\nconsole.log(add(5, 2))\nconsole.log(minus(5, 2))` },
      ],
      links: ['export add, sub  >  import them'],
    },
  }),
  predict(`import { add, sub as minus } from "./tools.js"\nconsole.log(add(5, 2))\nconsole.log(minus(5, 2))`, [`7`, `3`], `sub arrived under the new name minus.`, { ...LINES, static: true, wrongs: [`7 and 3`, `7 and 10`, `an error`] }),
  say([`a file can also pick one main thing with ~export default~. you import it without curly brackets and name it whatever you like.`], {
    mood: 'think',
    visual: {
      kind: 'files',
      files: [
        { name: 'dog.js', code: `export default class Dog {\n  constructor(name) {\n    this.name = name\n  }\n}` },
        { name: 'app.js', code: `import Dog from "./dog.js"\nlet rex = new Dog("Rex")\nconsole.log(rex.name)` },
      ],
      links: ['export default Dog  >  import Dog'],
    },
  }),
  mc(`which line imports a default export called ~Dog~?`, `import Dog from "./dog.js"`, [`import { Dog } from "./dog.js"`, `import Dog in "./dog.js"`, `export Dog from "./dog.js"`], `a default export is imported with no curly brackets.`, { mono: true }),
  mc(`when do you put curly brackets around the imported name?`, `when it is a named export`, [`always`, `never`, `only for classes`], `named exports go in curly brackets. one default export does not.`),
  bug(`~app.js~ tries to use a class from ~dog.js~. which line is wrong?`, [`// dog.js`, `class Dog {}`, `// app.js`, `import { Dog } from "./dog.js"`], 1, `dog.js never exports Dog. it needs: export class Dog {}.`),
  blocks(`in ~app.js~, build the line that imports ~add~ from ~math.js~`, [`import`, `{ add }`, `from`, `"./math.js"`], { join: ' ', decoys: [`export`, `{ sub }`], explain: `import, the names in curly brackets, from, then the path in quotes.` }),
]);

const l10 = lesson('u9l10', 'Reading a project', 'an ai wrote these files', [
  say([`when an ai builds a bigger thing for you, it hands you several files at once. you do not have to read every line. you read the imports and exports first. they are the map.`], { mood: 'think' }),
  say([`one example project. read the arrows between the files.`], {
    mood: 'idle',
    visual: {
      kind: 'files',
      files: [
        { name: 'pet.js', code: `export class Pet {\n  constructor(name) {\n    this.name = name\n  }\n}` },
        { name: 'shelter.js', code: `import { Pet } from "./pet.js"\nexport function adopt(name) {\n  return new Pet(name)\n}` },
        { name: 'app.js', code: `import { adopt } from "./shelter.js"\nconsole.log(adopt("Rex").name)` },
      ],
      links: ['export Pet  >  import Pet', 'export adopt  >  import adopt'],
    },
  }),
  mc(`in that project, which file starts the program?`, `app.js, it is the one nothing else imports`, [`pet.js`, `shelter.js`, `all at once`], `app.js sits at the end of the arrows. the others only provide pieces for it.`),
  mc(`~shelter.js~ needs the Pet class. how does it get it?`, `by importing it from pet.js`, [`it is global, no need`, `by copying the code`, `through app.js`], `a file only sees what it imports.`),
  mc(`how many things does ~pet.js~ export?`, `one, the class Pet`, [`none`, `two`, `three`], `only Pet has the word export in front.`),
  say([`now the same eye, looking for mistakes. these are the usual ones an ai makes with imports.`], {
    mood: 'happy',
    visual: {
      kind: 'cards',
      items: [
        { title: 'not exported', text: 'the file never exported the name.', code: 'import { Pet } from "./pet.js"', tone: 'red' },
        { title: 'wrong name', text: 'a typo, or different case.', code: 'import { pet } from "./pet.js"', tone: 'red' },
        { title: 'wrong path', text: 'forgot the ./ or the folder.', code: 'import { Pet } from "pet.js"', tone: 'red' },
        { title: 'default vs named', text: 'curly brackets where there should be none.', code: 'import { Dog } from "./dog.js"', tone: 'red' },
      ],
    },
  }),
  bug(`the ai wrote these files and the program fails. which line is the problem?`, [`// pet.js`, `export class Pet {}`, `// app.js`, `import { pet } from "./pet.js"`], 3, `pet and Pet are different names. the import must match the export exactly.`),
  bug(`which line makes ~app.js~ fail?`, [`// math.js`, `function add(a, b) { return a + b }`, `// app.js`, `import { add } from "./math.js"`], 1, `add is never exported. it needs export function add.`),
  bug(`which line makes ~app.js~ fail?`, [`// dog.js`, `export default class Dog {}`, `// app.js`, `import { Dog } from "./dog.js"`], 3, `a default export is imported without curly brackets: import Dog from "./dog.js".`),
  mc(`~import { Pet } from "pet.js"~ fails. what is most likely missing?`, `the ./ at the start of the path`, [`a semicolon`, `the word new`, `a class`], `a path to your own file starts with ./ so it is not mistaken for an installed package.`, { mono: true }),
  say([`classes still run in the terminal, so here is one that an ai wrote with a quiet bug. read it, then fix it.`], { mood: 'think' }),
  mc(`an ai wrote this cart. what happens on the last line?`, `it crashes, count is a number so count() cannot be called`, [`it prints 2`, `it prints undefined`, `it prints the whole cart`], `count is a getter, so c.count is already the number 2. adding brackets tries to call a number.`, {
    title: `ai-wrote-this.js`,
    code: `class Cart {\n  constructor() {\n    this.items = []\n  }\n  add(item) {\n    this.items.push(item)\n  }\n  get count() {\n    return this.items.length\n  }\n}\nlet c = new Cart()\nc.add("pen")\nc.add("book")\nconsole.log(c.count())`,
    mono: true,
  }),
  fix(`the ai's ~Cart~ crashes on the last line. fix it so it shows ~2~`, `class Cart {\n  constructor() {\n    this.items = []\n  }\n  add(item) {\n    this.items.push(item)\n  }\n  get count() {\n    return this.items.length\n  }\n}\nlet c = new Cart()\nc.add("pen")\nc.add("book")\nconsole.log(c.count())`, {
    title: `ai-wrote-this.js`,
    expect: [`2`],
    solution: `class Cart {\n  constructor() {\n    this.items = []\n  }\n  add(item) {\n    this.items.push(item)\n  }\n  get count() {\n    return this.items.length\n  }\n}\nlet c = new Cart()\nc.add("pen")\nc.add("book")\nconsole.log(c.count)`,
    hints: [`a getter is read without brackets.`],
  }),
  fix(`the ai made every ~Pet~ share one list by mistake. fix it so ~a.toys~ shows ~1~ and ~b.toys~ shows ~0~`, `let shared = []\nclass Pet {\n  constructor(name) {\n    this.name = name\n    this.toys = shared\n  }\n}\nlet a = new Pet("A")\nlet b = new Pet("B")\na.toys.push("ball")\nconsole.log(a.toys.length)\nconsole.log(b.toys.length)`, {
    title: `ai-wrote-this.js`,
    expect: [`1`, `0`],
    solution: `class Pet {\n  constructor(name) {\n    this.name = name\n    this.toys = []\n  }\n}\nlet a = new Pet("A")\nlet b = new Pet("B")\na.toys.push("ball")\nconsole.log(a.toys.length)\nconsole.log(b.toys.length)`,
    hints: [`every pet needs its own array, made inside the constructor: this.toys = []`],
  }),
]);

const SHELTER1 = `class Pet {\n  constructor(name) {\n    this.name = name\n  }\n  describe() {\n    return this.name + " the pet"\n  }\n}`;
const SHELTER2 = `${SHELTER1}\nclass Dog extends Pet {\n  describe() {\n    return this.name + " the dog"\n  }\n}\nclass Cat extends Pet {\n  describe() {\n    return this.name + " the cat"\n  }\n}`;
const SHELTER3 = `${SHELTER2}\nclass Shelter {\n  constructor() {\n    this.pets = []\n  }\n  admit(pet) {\n    this.pets.push(pet)\n  }\n  get count() {\n    return this.pets.length\n  }\n}`;
const SHELTER4 = `${SHELTER3.replace('  get count()', `  adopt(name) {\n    let i = this.pets.findIndex((p) => p.name === name)\n    if (i === -1) {\n      throw new Error("no pet called " + name)\n    }\n    return this.pets.splice(i, 1)[0]\n  }\n  get count()`)}`;

const l11 = lesson('u9l11', 'Mini project: pet shelter', 'classes working together', [
  say([`mini project. a pet shelter. a ~Pet~ class, a ~Dog~ and a ~Cat~ that extend it, and a ~Shelter~ that holds them all.`, `small classes that each do one job and work together. that is how bigger programs are built.`], { mood: 'excited' }),
  term(`write a class ~Pet~ with a ~name~ and a method ~describe()~ that returns ~name + " the pet"~. show ~new Pet("Rex").describe()~`, {
    expect: [`Rex the pet`],
    rules: [{ test: /class\s+Pet\s*\{/, msg: `start with: class Pet {` }, { test: /describe\s*\(\s*\)\s*\{/, msg: `add a method: describe() {` }],
    solution: `${SHELTER1}\nconsole.log(new Pet("Rex").describe())`,
    hints: [`describe() { return this.name + " the pet" }`],
    lines: 11,
  }),
  term(`add ~Dog~ and ~Cat~. both extend ~Pet~ and override ~describe()~ to end in ~" the dog"~ and ~" the cat"~. show ~new Dog("Rex").describe()~ and ~new Cat("Tom").describe()~`, {
    starter: `${SHELTER1}\n`,
    expect: [`Rex the dog`, `Tom the cat`],
    rules: [{ test: /class\s+Dog\s+extends\s+Pet/, msg: `add: class Dog extends Pet {` }, { test: /class\s+Cat\s+extends\s+Pet/, msg: `add: class Cat extends Pet {` }],
    solution: `${SHELTER2}\nconsole.log(new Dog("Rex").describe())\nconsole.log(new Cat("Tom").describe())`,
    hints: [`each child writes its own describe() with the same name.`],
    lines: 22,
  }),
  term(`add a class ~Shelter~ whose constructor makes an empty ~pets~ list. add ~admit(pet)~ that pushes a pet, and a getter ~count~. admit a ~Dog~ and a ~Cat~ and show ~count~`, {
    starter: `${SHELTER2}\n`,
    expect: [`2`],
    rules: [{ test: /class\s+Shelter\s*\{/, msg: `add: class Shelter {` }, { test: /admit\s*\(\s*pet\s*\)\s*\{/, msg: `add a method: admit(pet) {` }, { test: /get\s+count\s*\(\s*\)/, msg: `add a getter: get count() {` }],
    solution: `${SHELTER3}\nlet s = new Shelter()\ns.admit(new Dog("Rex"))\ns.admit(new Cat("Tom"))\nconsole.log(s.count)`,
    hints: [`this.pets = [] in the constructor, then this.pets.push(pet).`],
    lines: 34,
  }),
  term(`add ~adopt(name)~ to ~Shelter~. it finds the pet with that name, removes it from the list and returns it. if there is none, throw ~new Error("no pet called " + name)~. adopt ~"Rex"~ and show ~count~, then try ~"Max"~ and show the error message`, {
    starter: `${SHELTER3}\nlet s = new Shelter()\ns.admit(new Dog("Rex"))\ns.admit(new Cat("Tom"))\n`,
    expect: [`1`, `no pet called Max`],
    rules: [{ test: /adopt\s*\(\s*name\s*\)\s*\{/, msg: `add a method: adopt(name) {` }, { test: /throw\s+new\s+Error\(/, msg: `throw when the pet is not found.` }],
    solution: `${SHELTER4}\nlet s = new Shelter()\ns.admit(new Dog("Rex"))\ns.admit(new Cat("Tom"))\ns.adopt("Rex")\nconsole.log(s.count)\ntry {\n  s.adopt("Max")\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`let i = this.pets.findIndex((p) => p.name === name), then this.pets.splice(i, 1)[0]. findIndex gives -1 when nothing matches.`],
    lines: 40,
  }),
  predict(`${SHELTER3}\nlet s = new Shelter()\ns.admit(new Dog("Rex"))\ns.admit(new Cat("Tom"))\ns.admit(new Pet("Bo"))\nfor (const p of s.pets) {\n  console.log(p.describe())\n}`, [`Rex the dog`, `Tom the cat`, `Bo the pet`], `every pet answers describe() in its own way. the shelter does not need to know which kind it holds.`, LINES),
  say([`done. three small classes, one inheritance, one list that holds them all, and errors for bad requests. in a real project each class would live in its own file, and the shelter would import the pets.`], { mood: 'happy' }),
]);

const l12 = lesson('u9l12', 'Checkpoint', 'classes and modules', [
  say([`last stretch. a mix of classes, inheritance and modules.`], { mood: 'excited' }),
  mc(`what is the job of the ~constructor~?`, `to set up each new object`, [`to delete an object`, `to print an object`, `to import a file`], `it runs once for every object made with new.`),
  predict(`class Dog {\n  constructor(name) {\n    this.name = name\n  }\n  bark() {\n    return this.name + "!"\n  }\n}\nlet a = new Dog("Rex")\nlet b = new Dog("Mia")\nconsole.log(a.bark() + b.bark())`, `Rex!Mia!`, `each object uses its own name for this.`, OUT),
  predict(`class A {\n  who() {\n    return "A"\n  }\n}\nclass B extends A {\n  who() {\n    return "B" + super.who()\n  }\n}\nconsole.log(new B().who())`, `BA`, `B's version adds B, then calls the parent's version for A.`, OUT),
  mc(`~d instanceof Animal~ where ~Dog extends Animal~ and ~d = new Dog()~. what is it?`, `true`, [`false`, `an error`, `undefined`], `a dog is an animal too.`, { mono: true }),
  mc(`which line brings a named export ~add~ from ~./math.js~ into another file?`, `import { add } from "./math.js"`, [`import add from "./math.js"`, `export { add } from math`, `require add`], `named exports go in curly brackets, with the path in quotes.`, { mono: true }),
  bug(`this should make a Dog with a tricks count. which line crashes?`, [`class Animal {`, `  constructor(name) { this.name = name }`, `}`, `class Dog extends Animal {`, `  constructor(name, tricks) {`, `    this.tricks = tricks`, `    super(name)`, `  }`, `}`], 5, `super(name) must come before the first use of this.`),
  term(`write a class ~Counter~ with ~n~ starting at ~0~, a method ~up()~ that adds 1 and returns ~this~, and use it: ~new Counter().up().up().up().n~ should show ~3~`, {
    expect: [`3`],
    rules: [{ test: /class\s+Counter\s*\{/, msg: `start with: class Counter {` }, { test: /return\s+this/, msg: `return this so calls can be chained.` }],
    solution: `class Counter {\n  constructor() {\n    this.n = 0\n  }\n  up() {\n    this.n = this.n + 1\n    return this\n  }\n}\nconsole.log(new Counter().up().up().up().n)`,
    hints: [`up() { this.n = this.n + 1; return this }`],
    lines: 12,
  }),
  fix(`it should show ~Rex says woof~. fix the class`, `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return name + " says woof"\n  }\n}\nconsole.log(new Dog("Rex").speak())`, {
    expect: [`Rex says woof`],
    solution: `class Animal {\n  constructor(name) {\n    this.name = name\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return this.name + " says woof"\n  }\n}\nconsole.log(new Dog("Rex").speak())`,
    hints: [`inside a method, the name lives on this.`],
  }),
  say([`that's unit 9. you can build blueprints, change objects with methods, grow classes with extends, and read how files share with each other.`, `next up: code that waits, and talks to the internet.`], { mood: 'excited' }),
]);

export const unit9 = {
  id: 'u9',
  title: 'Unit 9',
  subtitle: 'Classes and Modules',
  color: '#6c9bff',
  dark: '#4272d6',
  icon: 'bag',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12],
};
