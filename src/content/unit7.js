import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 7: Objects.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${
// console.log shows an object like { name: 'Mia', age: 14 }. Keep printed objects short, they always print on one line.

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const l1 = lesson('u7l1', 'Objects', 'facts with labels', [
  say([`an array is a list in order. but how do you describe one thing, like a person? a name, an age, a city. that is not a list, it is a bunch of labelled facts.`, `an object holds labelled facts.`], { mood: 'idle' }),
  say([`you write it with curly brackets. each fact is a label, a colon, and a value. the label is called a key. facts are separated with commas.`], { mood: 'think', code: `let person = { name: "Mia", age: 14 }` }),
  say([`console.log shows the whole object, keys and values together.`], { mood: 'happy', demo: { code: `let person = { name: "Mia", age: 14 }\nlet dog = { name: "Rex", good: true }\nconsole.log(person)\nconsole.log(dog)`, out: [`{ name: 'Mia', age: 14 }`, `{ name: 'Rex', good: true }`] } }),
  mc(`which one is an object?`, `{ name: "Mia" }`, [`[name: "Mia"]`, `("name", "Mia")`, `name = "Mia"`], `an object uses curly brackets, with key: value inside.`, { mono: true }),
  mc(`in ~age: 14~, what is ~age~?`, `the key`, [`the value`, `the array`, `the function`], `the key is the label. the value is what it holds.`, { mono: true }),
  predict(`let car = { brand: "Fiat", year: 2020 }\nconsole.log(car)`, `{ brand: 'Fiat', year: 2020 }`, `both facts show up, with the key first and the value after the colon.`, { ...OUT, wrongs: [`[ 'Fiat', 2020 ]`, `{ Fiat, 2020 }`, `brand: Fiat, year: 2020`] }),
  say([`how do you pick? an array is many things of the same kind, in order, like ten scores. an object is one thing with different facts, like one user.`], { mood: 'idle' }),
  mc(`which one fits best in an object?`, `one user with a name, age and email`, [`ten scores in a row`, `a list of song names`, `the numbers 1 to 100`], `different facts about one thing belong in an object.`),
  mc(`which one fits best in an array?`, `ten scores in a row`, [`one user with a name, age and email`, `the facts about one dog`, `a person's address`], `many things of the same kind, in order, belong in an array.`),
  term(`make an object ~pet~ with ~name~ set to ~"Rex"~ and ~age~ set to ~3~. show it`, {
    expect: [`{ name: 'Rex', age: 3 }`],
    rules: [{ test: /(let|const)\s+pet\s*=\s*\{/, msg: `start with: let pet = {` }],
    solution: `let pet = { name: "Rex", age: 3 }\nconsole.log(pet)`,
    hints: [`let pet = { name: "Rex", age: 3 } then console.log(pet)`],
    lines: 4,
  }),
  blocks(`build an object ~user~ with name ~"Ana"~ and level ~2~`, [`let user`, `=`, `{ name: "Ana", level: 2 }`], { join: ' ', decoys: [`[ name: "Ana", level: 2 ]`, `( name: "Ana", level: 2 )`], explain: `curly brackets make an object.` }),
  bug(`one object is written wrong. which line?`, [`let a = { x: 1, y: 2 }`, `let b = { x: 1 y: 2 }`, `console.log(a)`], 1, `there is no comma between the two facts. every fact needs a comma after it, except the last.`),
  fix(`it crashes. fix it so it shows ~{ name: 'Jo', age: 9 }~`, `let p = { name = "Jo", age: 9 }\nconsole.log(p)`, {
    expect: [`{ name: 'Jo', age: 9 }`],
    solution: `let p = { name: "Jo", age: 9 }\nconsole.log(p)`,
    hints: [`inside an object a key and its value are joined with a colon, not an equals sign.`],
  }),
  term(`make an object ~book~ with ~title~ set to ~"Dune"~ and ~pages~ set to ~412~. show it`, {
    expect: [`{ title: 'Dune', pages: 412 }`],
    rules: [{ test: /(let|const)\s+book\s*=\s*\{/, msg: `start with: let book = {` }],
    solution: `let book = { title: "Dune", pages: 412 }\nconsole.log(book)`,
    hints: [`let book = { title: "Dune", pages: 412 }`],
    lines: 4,
  }),
]);

const l2 = lesson('u7l2', 'Reading properties', 'ask an object for a fact', [
  say([`each fact in an object is called a property. you read one with a dot and the key.`], { mood: 'idle', demo: { code: `let person = { name: "Mia", age: 14 }\nconsole.log(person.name)\nconsole.log(person.age)`, out: [`Mia`, `14`] } }),
  predict(`let p = { name: "Zed", age: 12 }\nconsole.log(p.age)`, `12`, `p.age reads the age property.`, OUT),
  predict(`let p = { name: "Zed", age: 12 }\nconsole.log(p.name + " is " + p.age)`, `Zed is 12`, `two properties, joined into one piece of text.`, OUT),
  mc(`~let p = { name: "Zed" }~. how do you read the name?`, `p.name`, [`p[name]`, `name.p`, `p(name)`], `the object, then a dot, then the key.`, { mono: true }),
  say([`there is a second way: square brackets with the key as text. it matters when the key is held in a variable.`], { mood: 'think', demo: { code: `let p = { name: "Zed", age: 12 }\nlet key = "age"\nconsole.log(p["name"])\nconsole.log(p[key])`, out: [`Zed`, `12`] } }),
  predict(`let p = { name: "Zed", age: 12 }\nlet key = "age"\nconsole.log(p[key])`, `12`, `key holds "age", so p[key] means p["age"].`, OUT),
  predict(`let p = { name: "Zed", age: 12 }\nlet key = "age"\nconsole.log(p.key)`, `undefined`, `with a dot, the computer looks for a property literally called key. there is none.`, OUT),
  say([`ask for a property that is not there and you do not get an error. you get ~undefined~. that makes typos sneaky.`], { mood: 'happy' }),
  predict(`let p = { name: "Zed" }\nconsole.log(p.city)`, `undefined`, `there is no city, so you get undefined.`, OUT),
  term(`show the cat's name and age on one line, like ~Mo is 4~`, {
    starter: `let cat = { name: "Mo", age: 4 }\n`,
    expect: [`Mo is 4`],
    rules: [{ test: /cat\.name/, msg: `read the name with cat.name` }, { test: /cat\.age/, msg: `read the age with cat.age` }],
    solution: `let cat = { name: "Mo", age: 4 }\nconsole.log(cat.name + " is " + cat.age)`,
    hints: [`console.log(cat.name + " is " + cat.age)`],
    lines: 4,
  }),
  term(`show the total cost: the ~price~ of ~item~ times its ~qty~`, {
    starter: `let item = { name: "pen", price: 3, qty: 5 }\n`,
    expect: [`15`],
    rules: [{ test: /item\.price/, msg: `read the price with item.price` }, { test: /item\.qty/, msg: `read the quantity with item.qty` }],
    solution: `let item = { name: "pen", price: 3, qty: 5 }\nconsole.log(item.price * item.qty)`,
    hints: [`item.price * item.qty`],
    lines: 4,
  }),
  term(`show ~Lee has 40 points~ using a template string and the properties of ~user~`, {
    starter: `let user = { name: "Lee", points: 40 }\n`,
    expect: [`Lee has 40 points`],
    rules: [{ test: /`[^`]*\$\{\s*user\.name\s*\}[^`]*\$\{\s*user\.points\s*\}[^`]*`/, msg: `use a template string with \${user.name} and \${user.points} in it.` }],
    solution: `let user = { name: "Lee", points: 40 }\nconsole.log(\`\${user.name} has \${user.points} points\`)`,
    hints: [`console.log(\`\${user.name} has \${user.points} points\`)`],
    lines: 4,
  }),
  bug(`this should show ~Ann~ but shows ~undefined~. which line?`, [`let p = { name: "Ann" }`, `console.log(p.Name)`], 1, `capital letters matter. the key is name, not Name.`),
  fix(`it shows ~undefined~. fix it so it shows ~blue~`, `let car = { color: "blue" }\nconsole.log(car.colour)`, {
    expect: [`blue`],
    solution: `let car = { color: "blue" }\nconsole.log(car.color)`,
    hints: [`check the spelling of the key.`],
  }),
]);

const l3 = lesson('u7l3', 'Changing objects', 'edit, add and remove', [
  say([`objects can change. to update a fact, write to it. to add a new one, write to a key that is not there yet.`], { mood: 'idle', demo: { code: `let p = { name: "Mia", age: 14 }\np.age = 15\np.city = "Rome"\nconsole.log(p)`, out: [`{ name: 'Mia', age: 15, city: 'Rome' }`] } }),
  predict(`let p = { n: 1 }\np.n = 5\nconsole.log(p.n)`, `5`, `the old value is replaced.`, OUT),
  predict(`let o = { a: 1 }\no.b = 2\nconsole.log(o)`, `{ a: 1, b: 2 }`, `writing to a key that does not exist adds it.`, { ...OUT, wrongs: [`{ a: 1 }`, `{ b: 2 }`, `{ a: 2 }`] }),
  say([`~delete~ removes a property completely.`], { mood: 'think', demo: { code: `let p = { name: "Mia", secret: "x" }\ndelete p.secret\nconsole.log(p)`, out: [`{ name: 'Mia' }`] } }),
  predict(`let o = { a: 1, b: 2 }\ndelete o.a\nconsole.log(o)`, `{ b: 2 }`, `a is gone, b stays.`, { ...OUT, wrongs: [`{ a: 1 }`, `{ a: 1, b: 2 }`, `{}`] }),
  say([`~in~ asks whether a key exists. it answers true or false.`], { mood: 'happy', demo: { code: `let p = { name: "Mia" }\nconsole.log("name" in p)\nconsole.log("age" in p)`, out: [`true`, `false`] } }),
  predict(`let o = { x: 1 }\nconsole.log("y" in o)`, `false`, `there is no y key.`, OUT),
  say([`one thing about ~const~: a const object can still have its properties changed. what you cannot do is swap in a whole new object.`], { mood: 'think' }),
  mc(`~const p = { n: 1 }~ and then ~p.n = 2~. what happens?`, `it works, p.n is 2`, [`an error, p is const`, `nothing happens`, `p becomes 2`], `const protects the variable, not what is inside the object.`, { mono: true }),
  term(`make ~age~ be ~4~ and add ~species~ set to ~"dog"~. then show ~pet~`, {
    starter: `let pet = { name: "Rex", age: 3 }\n`,
    expect: [`{ name: 'Rex', age: 4, species: 'dog' }`],
    rules: [{ test: /pet\.age\s*=\s*4/, msg: `update it with: pet.age = 4` }, { test: /pet\.species\s*=/, msg: `add it with: pet.species = "dog"` }],
    solution: `let pet = { name: "Rex", age: 3 }\npet.age = 4\npet.species = "dog"\nconsole.log(pet)`,
    hints: [`pet.age = 4 and pet.species = "dog", then console.log(pet)`],
    lines: 7,
  }),
  term(`remove ~secret~ from ~user~ and show it`, {
    starter: `let user = { name: "Kai", secret: "abc" }\n`,
    expect: [`{ name: 'Kai' }`],
    rules: [{ test: /delete\s+user\.secret/, msg: `remove it with: delete user.secret` }],
    solution: `let user = { name: "Kai", secret: "abc" }\ndelete user.secret\nconsole.log(user)`,
    hints: [`delete user.secret`],
    lines: 5,
  }),
  term(`add ~10~ to the player's ~score~, then show only the score`, {
    starter: `let player = { name: "Zed", score: 5 }\n`,
    expect: [`15`],
    rules: [{ test: /player\.score\s*(\+=\s*10|=\s*player\.score\s*\+\s*10)/, msg: `update it with: player.score = player.score + 10` }],
    solution: `let player = { name: "Zed", score: 5 }\nplayer.score = player.score + 10\nconsole.log(player.score)`,
    hints: [`player.score = player.score + 10`],
    lines: 5,
  }),
  bug(`one line causes an error. which one?`, [`const p = { n: 1 }`, `p.n = 2`, `p = { n: 3 }`, `console.log(p)`], 2, `you can change what is inside a const object, but you cannot swap in a brand new object.`),
  fix(`it should show ~{ a: 1, b: 2 }~ but shows ~{ a: 1 }~. fix it`, `let o = { a: 1, b: 2 }\ndelete o.b\nconsole.log(o)`, {
    expect: [`{ a: 1, b: 2 }`],
    solution: `let o = { a: 1, b: 2 }\nconsole.log(o)`,
    hints: [`one line removes the property you want to keep.`],
  }),
]);

const l4 = lesson('u7l4', 'Methods', 'functions inside objects', [
  say([`a value in an object can be a function. a function that lives in an object is called a method.`], { mood: 'idle' }),
  say([`you write it like a function without the word ~function~, and call it with a dot and round brackets.`], { mood: 'think', demo: { code: `let dog = {\n  name: "Rex",\n  bark() {\n    console.log("woof")\n  },\n}\ndog.bark()`, out: [`woof`] } }),
  say([`inside a method, ~this~ means the object the method belongs to. that is how a method reads its own object's facts.`], { mood: 'happy', demo: { code: `let dog = {\n  name: "Rex",\n  hi() {\n    console.log("hi, I am " + this.name)\n  },\n}\ndog.hi()`, out: [`hi, I am Rex`] } }),
  mc(`inside a method, what does ~this~ mean?`, `the object the method belongs to`, [`the function itself`, `the whole program`, `the last variable`], `this.name means the name property of that very object.`),
  predict(`let a = {\n  n: "Bo",\n  hi() {\n    console.log("yo " + this.n)\n  },\n}\na.hi()`, `yo Bo`, `this.n is the n of the object a.`, OUT),
  say([`methods can change their object, and return values like any function.`], { mood: 'excited', demo: { code: `let counter = {\n  count: 0,\n  up() {\n    this.count = this.count + 1\n  },\n}\ncounter.up()\ncounter.up()\nconsole.log(counter.count)`, out: [`2`] } }),
  predict(`let m = {\n  x: 5,\n  double() {\n    return this.x * 2\n  },\n}\nconsole.log(m.double())`, `10`, `this.x is 5, and the method returns 5 times 2.`, OUT),
  predict(`let c = {\n  n: 10,\n  down() {\n    this.n = this.n - 3\n  },\n}\nc.down()\nc.down()\nconsole.log(c.n)`, `4`, `10 minus 3 is 7, minus 3 again is 4.`, OUT),
  term(`make an object ~cat~ with a method ~speak~ that shows ~meow~. call it`, {
    expect: [`meow`],
    rules: [{ test: /(let|const)\s+cat\s*=\s*\{/, msg: `start with: let cat = {` }, { test: /speak\s*\(\s*\)\s*\{/, msg: `add a method: speak() {` }, { test: /cat\.speak\(\s*\)/, msg: `call it with cat.speak()` }],
    solution: `let cat = {\n  speak() {\n    console.log("meow")\n  },\n}\ncat.speak()`,
    hints: [`speak() { console.log("meow") } inside the object, then cat.speak().`],
    lines: 8,
  }),
  term(`make ~rect~ with ~w~ set to ~4~, ~h~ set to ~5~ and a method ~area~ that returns w times h. show ~rect.area()~`, {
    expect: [`20`],
    rules: [{ test: /area\s*\(\s*\)\s*\{/, msg: `add a method: area() {` }, { test: /this\.w/, msg: `read the width with this.w` }, { test: /this\.h/, msg: `read the height with this.h` }],
    solution: `let rect = {\n  w: 4,\n  h: 5,\n  area() {\n    return this.w * this.h\n  },\n}\nconsole.log(rect.area())`,
    hints: [`return this.w * this.h`],
    lines: 11,
  }),
  mc(`why does a method write ~this.name~ and not just ~name~?`, `name alone is not a variable, it is a property of the object`, [`name alone is faster`, `this is required in every function`, `it makes no difference`], `the property lives inside the object. this is how you reach it.`),
  bug(`this crashes. which line is wrong?`, [`let p = {`, `  name: "Ann",`, `  hi() {`, `    console.log("hi " + name)`, `  },`, `}`, `p.hi()`], 3, `name is not a variable. it is a property, so this needs to be this.name.`),
  fix(`nothing shows. fix it so it shows ~hi Bo~`, `let p = {\n  name: "Bo",\n  hi() {\n    console.log("hi " + this.name)\n  },\n}\np.hi`, {
    expect: [`hi Bo`],
    solution: `let p = {\n  name: "Bo",\n  hi() {\n    console.log("hi " + this.name)\n  },\n}\np.hi()`,
    hints: [`a method only runs when you call it with round brackets.`],
  }),
]);

const l5 = lesson('u7l5', 'Lists of objects', 'the shape of real data', [
  say([`real data is usually a list of things, and every thing has facts. so you put objects inside an array. this is everywhere: users, products, messages, scores.`], { mood: 'idle' }),
  say([`read one with its index, then a dot.`], { mood: 'think', demo: { code: `let users = [\n  { name: "Ann", age: 20 },\n  { name: "Bo", age: 15 },\n]\nconsole.log(users[1].name)\nconsole.log(users.length)`, out: [`Bo`, `2`] } }),
  predict(`let users = [{ name: "Ann", age: 20 }, { name: "Bo", age: 15 }]\nconsole.log(users[0].age)`, `20`, `users[0] is Ann's object. .age reads her age.`, OUT),
  say([`loops work on them like any array. each round hands you one object.`], { mood: 'happy', demo: { code: `let users = [{ name: "Ann" }, { name: "Bo" }]\nfor (const u of users) {\n  console.log(u.name)\n}`, out: [`Ann`, `Bo`] } }),
  predict(`let items = [{ n: 1 }, { n: 5 }, { n: 3 }]\nlet sum = 0\nfor (const it of items) {\n  sum = sum + it.n\n}\nconsole.log(sum)`, `9`, `1 + 5 + 3 is 9.`, OUT),
  say([`~push~ adds a new object to the list. ~map~ pulls out one fact from each. ~filter~ keeps the objects that pass a test.`], { mood: 'excited', demo: { code: `let users = [{ name: "Ann", age: 20 }, { name: "Bo", age: 15 }]\nconsole.log(users.map((u) => u.name))\nconsole.log(users.filter((u) => u.age >= 18).length)`, out: [`[ 'Ann', 'Bo' ]`, `1`] } }),
  predict(`let a = [{ p: 2 }, { p: 4 }]\nconsole.log(a.map((x) => x.p * 10))`, `[ 20, 40 ]`, `map builds a new array from each object's p, times 10.`, { ...OUT, wrongs: [`[ 2, 4 ]`, `[ 24 ]`, `[ { p: 20 }, { p: 40 } ]`] }),
  predict(`let a = [{ n: 3 }, { n: 8 }, { n: 12 }]\nconsole.log(a.filter((x) => x.n > 5).length)`, `2`, `8 and 12 are above 5.`, OUT),
  term(`show an array of just the names, using ~map~`, {
    starter: `let pets = [{ name: "Rex", age: 3 }, { name: "Mo", age: 5 }, { name: "Bit", age: 1 }]\n`,
    expect: [`[ 'Rex', 'Mo', 'Bit' ]`],
    rules: [{ test: /pets\.map\(/, msg: `use pets.map(...)` }],
    solution: `let pets = [{ name: "Rex", age: 3 }, { name: "Mo", age: 5 }, { name: "Bit", age: 1 }]\nconsole.log(pets.map((p) => p.name))`,
    hints: [`pets.map((p) => p.name)`],
    lines: 4,
  }),
  term(`add up the ~price~ of every item with a loop and show the total`, {
    starter: `let cart = [{ item: "pen", price: 3 }, { item: "book", price: 12 }, { item: "bag", price: 20 }]\n`,
    expect: [`35`],
    rules: [{ test: /for\s*\(/, msg: `use a loop.` }, { test: /\.price/, msg: `read each price with .price` }],
    solution: `let cart = [{ item: "pen", price: 3 }, { item: "book", price: 12 }, { item: "bag", price: 20 }]\nlet total = 0\nfor (const c of cart) {\n  total = total + c.price\n}\nconsole.log(total)`,
    hints: [`let total = 0, then total = total + c.price in the loop.`],
    lines: 9,
  }),
  term(`use ~find~ to get the first user older than ~18~, and show their ~name~`, {
    starter: `let users = [{ name: "Bo", age: 15 }, { name: "Ann", age: 20 }, { name: "Cy", age: 30 }]\n`,
    expect: [`Ann`],
    rules: [{ test: /\.find\(/, msg: `use users.find(...)` }],
    solution: `let users = [{ name: "Bo", age: 15 }, { name: "Ann", age: 20 }, { name: "Cy", age: 30 }]\nconsole.log(users.find((u) => u.age > 18).name)`,
    hints: [`users.find((u) => u.age > 18).name`],
    lines: 4,
  }),
  term(`add a new object ~{ name: "Dee", age: 22 }~ to ~users~ with ~push~, then show how many there are`, {
    starter: `let users = [{ name: "Bo", age: 15 }]\n`,
    expect: [`2`],
    rules: [{ test: /users\.push\(\s*\{/, msg: `use users.push({ ... })` }],
    solution: `let users = [{ name: "Bo", age: 15 }]\nusers.push({ name: "Dee", age: 22 })\nconsole.log(users.length)`,
    hints: [`users.push({ name: "Dee", age: 22 })`],
    lines: 5,
  }),
  bug(`this should show ~1~ but shows ~undefined~. which line is wrong?`, [`let a = [{ n: 1 }, { n: 2 }]`, `console.log(a.n)`], 1, `a is the array, and an array has no n. pick an object first: a[0].n.`),
  fix(`it shows a whole object instead of the name. fix it so it shows ~pen~`, `let items = [{ name: "pen" }, { name: "cup" }]\nconsole.log(items[0])`, {
    expect: [`pen`],
    solution: `let items = [{ name: "pen" }, { name: "cup" }]\nconsole.log(items[0].name)`,
    hints: [`add the property after the index.`],
  }),
]);

const l6 = lesson('u7l6', 'Looping over objects', 'keys, values and entries', [
  say([`sometimes you do not know the keys ahead of time and you want to go through all of them. objects have tools for that.`], { mood: 'idle' }),
  say([`~Object.keys~ gives an array of the keys. ~Object.values~ gives an array of the values.`], { mood: 'think', demo: { code: `let p = { name: "Mia", age: 14 }\nconsole.log(Object.keys(p))\nconsole.log(Object.values(p))`, out: [`[ 'name', 'age' ]`, `[ 'Mia', 14 ]`] } }),
  predict(`console.log(Object.keys({ a: 1, b: 2 }))`, `[ 'a', 'b' ]`, `keys gives the labels, in order.`, { ...OUT, wrongs: [`[ 1, 2 ]`, `[ 'a', 1 ]`, `{ a: 1, b: 2 }`] }),
  predict(`console.log(Object.values({ x: 5, y: 6 }))`, `[ 5, 6 ]`, `values gives what the keys hold.`, { ...OUT, wrongs: [`[ 'x', 'y' ]`, `[ 11 ]`, `{ x: 5, y: 6 }`] }),
  say([`~for...in~ loops over the keys of an object. use the key to read the value with square brackets.`], { mood: 'happy', demo: { code: `let p = { name: "Mia", age: 14 }\nfor (const key in p) {\n  console.log(key + ": " + p[key])\n}`, out: [`name: Mia`, `age: 14`] } }),
  predict(`let s = { a: 1, b: 2 }\nfor (const k in s) {\n  console.log(k + "=" + s[k])\n}`, [`a=1`, `b=2`], `each round k is a key, and s[k] is its value.`, LINES),
  mc(`which loop goes over the keys of an object?`, `for (const k in obj)`, [`for (const k of obj)`, `for (const k to obj)`, `loop (k in obj)`], `in is for the keys of an object. of is for the items of an array.`, { mono: true }),
  say([`~Object.entries~ gives a list of [key, value] pairs. with ~for...of~ you can split each pair right in the loop.`], { mood: 'excited', demo: { code: `let p = { name: "Mia", age: 14 }\nfor (const [key, value] of Object.entries(p)) {\n  console.log(key + " -> " + value)\n}`, out: [`name -> Mia`, `age -> 14`] } }),
  predict(`let o = { x: 1, y: 2 }\nfor (const [k, v] of Object.entries(o)) {\n  console.log(k + v)\n}`, [`x1`, `y2`], `k is the key, v is the value, joined as text.`, LINES),
  term(`show the key names of ~scores~, one per line, with ~for...in~`, {
    starter: `let scores = { ann: 50, bo: 80, cy: 65 }\n`,
    expect: [`ann`, `bo`, `cy`],
    rules: [{ test: /for\s*\(\s*(const|let)\s+\w+\s+in\s+scores\s*\)/, msg: `loop with: for (const name in scores) {` }],
    solution: `let scores = { ann: 50, bo: 80, cy: 65 }\nfor (const name in scores) {\n  console.log(name)\n}`,
    hints: [`for (const name in scores) { console.log(name) }`],
    lines: 7,
  }),
  term(`add up all the values of ~prices~ and show the total. use ~Object.values~`, {
    starter: `let prices = { tea: 3, cake: 5, jam: 4 }\n`,
    expect: [`12`],
    rules: [{ test: /Object\.values\(\s*prices\s*\)/, msg: `get the values with Object.values(prices)` }],
    solution: `let prices = { tea: 3, cake: 5, jam: 4 }\nlet total = 0\nfor (const p of Object.values(prices)) {\n  total = total + p\n}\nconsole.log(total)`,
    hints: [`loop over Object.values(prices) and add each one.`],
    lines: 9,
  }),
  term(`show how many keys ~stock~ has`, {
    starter: `let stock = { pens: 10, cups: 4, bags: 7, hats: 1 }\n`,
    expect: [`4`],
    rules: [{ test: /Object\.keys\(\s*stock\s*\)\.length/, msg: `count them with Object.keys(stock).length` }],
    solution: `let stock = { pens: 10, cups: 4, bags: 7, hats: 1 }\nconsole.log(Object.keys(stock).length)`,
    hints: [`Object.keys(stock).length`],
    lines: 4,
  }),
  bug(`this crashes. which line is wrong?`, [`let o = { a: 1, b: 2 }`, `for (const k of o) {`, `  console.log(k)`, `}`], 1, `of is for arrays. a plain object needs for...in, or Object.keys.`),
  fix(`it crashes. fix it so it shows ~a~ and ~b~`, `let o = { a: 1, b: 2 }\nfor (const k of o) {\n  console.log(k)\n}`, {
    expect: [`a`, `b`],
    solution: `let o = { a: 1, b: 2 }\nfor (const k in o) {\n  console.log(k)\n}`,
    hints: [`swap of for in.`],
  }),
]);

const l7 = lesson('u7l7', 'Nested data', 'objects inside objects', [
  say([`a value can be another object, or an array. that is called nesting, and it is how real data looks. you reach in one step at a time.`], { mood: 'idle' }),
  say([`read it like a path: user, then address, then city.`], { mood: 'think', demo: { code: `let user = {\n  name: "Mia",\n  address: { city: "Rome", zip: "00100" },\n  hobbies: ["chess", "code"],\n}\nconsole.log(user.address.city)\nconsole.log(user.hobbies[1])`, out: [`Rome`, `code`] } }),
  predict(`let s = { team: { name: "Reds", size: 5 } }\nconsole.log(s.team.size)`, `5`, `s, then team, then size.`, OUT),
  predict(`let u = { tags: ["a", "b", "c"] }\nconsole.log(u.tags.length)`, `3`, `u.tags is an array, so it has a length.`, OUT),
  predict(`let u = { tags: ["a", "b", "c"] }\nconsole.log(u.tags[2])`, `c`, `u.tags is an array. index 2 is the third item.`, OUT),
  say([`careful. if a step in the middle does not exist, the next dot crashes, because you cannot read from undefined.`], { mood: 'happy', demo: { code: `let user = { name: "Mia" }\nconsole.log(user.address.city)`, out: [], error: { title: `TypeError: Cannot read properties of undefined` } } }),
  say([`the safe way is ~?.~. it stops and gives undefined instead of crashing when something is missing.`], { mood: 'excited', demo: { code: `let user = { name: "Mia" }\nconsole.log(user.address?.city)`, out: [`undefined`] } }),
  mc(`what does ~user.job?.title~ do when ~user.job~ is missing?`, `gives undefined, no crash`, [`crashes`, `gives an empty string`, `gives 0`], `the ?. says "only keep going if this exists".`, { mono: true }),
  predict(`let u = { name: "Bo" }\nconsole.log(u.pet?.name)`, `undefined`, `there is no pet, so it stops there and gives undefined.`, OUT),
  term(`show the ~city~ of the ~school~`, {
    starter: `let school = { name: "Oak", place: { city: "Leeds", country: "UK" } }\n`,
    expect: [`Leeds`],
    rules: [{ test: /school\.place\.city/, msg: `go in step by step: school.place.city` }],
    solution: `let school = { name: "Oak", place: { city: "Leeds", country: "UK" } }\nconsole.log(school.place.city)`,
    hints: [`school.place.city`],
    lines: 4,
  }),
  term(`add ~"chess"~ to the ~hobbies~ of ~user~, then show how many hobbies there are`, {
    starter: `let user = { name: "Mia", hobbies: ["code"] }\n`,
    expect: [`2`],
    rules: [{ test: /user\.hobbies\.push\(/, msg: `use user.hobbies.push("chess")` }],
    solution: `let user = { name: "Mia", hobbies: ["code"] }\nuser.hobbies.push("chess")\nconsole.log(user.hobbies.length)`,
    hints: [`user.hobbies.push("chess")`],
    lines: 5,
  }),
  term(`change the ~owner~'s ~name~ to ~"Zoe"~, then show it`, {
    starter: `let shop = { title: "Cafe", owner: { name: "Ann" } }\n`,
    expect: [`Zoe`],
    rules: [{ test: /shop\.owner\.name\s*=\s*["']Zoe["']/, msg: `write to the nested property: shop.owner.name = "Zoe"` }],
    solution: `let shop = { title: "Cafe", owner: { name: "Ann" } }\nshop.owner.name = "Zoe"\nconsole.log(shop.owner.name)`,
    hints: [`shop.owner.name = "Zoe"`],
    lines: 5,
  }),
  bug(`this should show ~A~ but shows ~undefined~. which line is wrong?`, [`let t = { team: { name: "A", size: 5 } }`, `console.log(t.name)`], 1, `name lives inside team. the path is t.team.name.`),
  fix(`it crashes. fix it so it shows ~undefined~ without crashing`, `let user = { name: "Ann" }\nconsole.log(user.address.city)`, {
    expect: [`undefined`],
    rules: [{ test: /\?\./, msg: `use the safe dot: user.address?.city` }],
    solution: `let user = { name: "Ann" }\nconsole.log(user.address?.city)`,
    hints: [`put a question mark before the second dot.`],
  }),
]);

const l8 = lesson('u7l8', 'Shortcuts', 'destructuring, spread and copies', [
  say([`three shortcuts you will see in almost every real project. all of them make object code shorter.`], { mood: 'idle' }),
  say([`one: destructuring. pull properties into variables in one line.`], { mood: 'think', demo: { code: `let person = { name: "Mia", age: 14 }\nconst { name, age } = person\nconsole.log(name)\nconsole.log(age)`, out: [`Mia`, `14`] } }),
  predict(`let p = { a: 1, b: 2 }\nconst { b } = p\nconsole.log(b)`, `2`, `it makes a variable b holding p.b.`, OUT),
  say([`two: shorthand. when the variable has the same name as the key, you only write it once.`], { mood: 'happy', demo: { code: `let name = "Mia"\nlet age = 14\nlet person = { name, age }\nconsole.log(person)`, out: [`{ name: 'Mia', age: 14 }`] } }),
  predict(`let x = 1\nlet y = 2\nconsole.log({ x, y })`, `{ x: 1, y: 2 }`, `{ x, y } is the same as { x: x, y: y }.`, { ...OUT, wrongs: [`{ x, y }`, `[ 1, 2 ]`, `{ 1, 2 }`] }),
  say([`three: spread. three dots copy everything from an object into a new one. you can add or override properties after it.`], { mood: 'excited', demo: { code: `let a = { x: 1, y: 2 }\nlet b = { ...a, y: 9, z: 3 }\nconsole.log(b)`, out: [`{ x: 1, y: 9, z: 3 }`] } }),
  predict(`let a = { x: 1 }\nlet b = { ...a, y: 2 }\nconsole.log(b)`, `{ x: 1, y: 2 }`, `everything from a, then y added.`, { ...OUT, wrongs: [`{ y: 2 }`, `{ x: 1 }`, `{ a: 1, y: 2 }`] }),
  say([`why copy at all? because this does not copy. ~let b = a~ makes both names point at the same object. change one and the other changes too.`], {
    mood: 'think',
    demo: { code: `let a = { n: 1 }\nlet b = a\nb.n = 2\nconsole.log(a.n)`, out: [`2`] },
    visual: { kind: 'refs', names: ['a', 'b'], objects: [{ lines: ['n: 2'] }], links: [0, 0] },
  }),
  predict(`let a = { n: 1 }\nlet b = a\nb.n = 99\nconsole.log(a.n)`, `99`, `a and b are the same object, so changing one changes both.`, OUT),
  predict(`let a = { n: 1 }\nlet b = { ...a }\nb.n = 99\nconsole.log(a.n)`, `1`, `the spread made a real copy. b is its own object now.`, OUT),
  say([`here is that picture with a real copy. two names, two separate objects. changing one leaves the other alone.`], {
    mood: 'happy',
    visual: { kind: 'refs', names: ['a', 'b'], objects: [{ lines: ['n: 1'] }, { lines: ['n: 99'] }], links: [0, 1] },
  }),
  say([`spread works on arrays too: ~[...list, 4]~ makes a new array with the same items and one more.`], { mood: 'happy' }),
  mc(`why copy an object with ~{ ...a }~ instead of ~let b = a~?`, `so changing the copy does not change the original`, [`it runs faster`, `let b = a is not allowed`, `it deletes the original`], `let b = a is just a second name for the same object.`, { mono: true }),
  term(`use destructuring to pull ~title~ and ~year~ out of ~film~, then show ~Dune 1965~`, {
    starter: `let film = { title: "Dune", year: 1965, stars: 5 }\n`,
    expect: [`Dune 1965`],
    rules: [{ test: /const\s*\{[^}]*title[^}]*\}\s*=\s*film|let\s*\{[^}]*title[^}]*\}\s*=\s*film/, msg: `pull them out with: const { title, year } = film` }],
    solution: `let film = { title: "Dune", year: 1965, stars: 5 }\nconst { title, year } = film\nconsole.log(title + " " + year)`,
    hints: [`const { title, year } = film`],
    lines: 5,
  }),
  term(`make ~copy~ from ~base~ with ~color: "red"~ added. show ~copy~`, {
    starter: `let base = { size: 2 }\n`,
    expect: [`{ size: 2, color: 'red' }`],
    rules: [{ test: /\.\.\.\s*base/, msg: `copy it with the spread: { ...base, color: "red" }` }],
    solution: `let base = { size: 2 }\nlet copy = { ...base, color: "red" }\nconsole.log(copy)`,
    hints: [`let copy = { ...base, color: "red" }`],
    lines: 5,
  }),
  term(`join ~a~ and ~b~ into one new array with spread, and show it`, {
    starter: `let a = [1, 2]\nlet b = [3, 4]\n`,
    expect: [`[ 1, 2, 3, 4 ]`],
    rules: [{ test: /\[\s*\.\.\.\s*a\s*,\s*\.\.\.\s*b\s*\]/, msg: `use: [...a, ...b]` }],
    solution: `let a = [1, 2]\nlet b = [3, 4]\nconsole.log([...a, ...b])`,
    hints: [`console.log([...a, ...b])`],
    lines: 5,
  }),
  bug(`~a.n~ should stay ~1~ but ends up ~99~. which line is the problem?`, [`let a = { n: 1 }`, `let b = a`, `b.n = 99`, `console.log(a.n)`], 1, `let b = a does not copy. both names point at the same object.`),
  fix(`it should show ~1~ but shows ~99~. fix it`, `let a = { n: 1 }\nlet b = a\nb.n = 99\nconsole.log(a.n)`, {
    expect: [`1`],
    solution: `let a = { n: 1 }\nlet b = { ...a }\nb.n = 99\nconsole.log(a.n)`,
    hints: [`make b a real copy with the spread.`],
  }),
]);

const l9 = lesson('u7l9', 'JSON', 'objects as text', [
  say([`how does an app save an object, or send it to another app? it turns it into text. the common format is JSON, and it looks almost exactly like an object.`], { mood: 'idle' }),
  say([`~JSON.stringify~ turns an object into text. ~JSON.parse~ turns that text back into an object.`], { mood: 'think', demo: { code: `let p = { name: "Mia", age: 14 }\nlet text = JSON.stringify(p)\nconsole.log(text)\nlet back = JSON.parse(text)\nconsole.log(back.name)`, out: [`{"name":"Mia","age":14}`, `Mia`] } }),
  mc(`what does ~JSON.stringify~ do?`, `turns an object into text`, [`turns text into an object`, `deletes an object`, `sorts an object`], `stringify makes a string. parse reads one back.`, { mono: true }),
  mc(`what does ~JSON.parse~ do?`, `turns JSON text back into an object`, [`turns an object into text`, `copies a variable`, `shows a message`], `parse reads the text and rebuilds the data.`, { mono: true }),
  predict(`console.log(JSON.stringify([1, 2]))`, `[1,2]`, `an array becomes the text [1,2], with no spaces.`, OUT),
  predict(`console.log(JSON.stringify({ a: 1 }).length)`, `7`, `the text is {"a":1}, which is 7 characters.`, OUT),
  say([`JSON is strict. keys and text must use double quotes, and there can be no comma after the last item.`], { mood: 'happy' }),
  predict(`let t = '{"n":5}'\nconsole.log(JSON.parse(t).n + 1)`, `6`, `parse gives an object with n as the number 5. 5 plus 1 is 6.`, OUT),
  term(`parse the text and show the ~name~`, {
    starter: `let text = '{"name":"Ada","age":36}'\n`,
    expect: [`Ada`],
    rules: [{ test: /JSON\.parse\(\s*text\s*\)/, msg: `use JSON.parse(text)` }],
    solution: `let text = '{"name":"Ada","age":36}'\nconsole.log(JSON.parse(text).name)`,
    hints: [`console.log(JSON.parse(text).name)`],
    lines: 4,
  }),
  term(`turn ~data~ into text with ~JSON.stringify~ and show it`, {
    starter: `let data = { a: 1, b: [1, 2] }\n`,
    expect: [`{"a":1,"b":[1,2]}`],
    rules: [{ test: /JSON\.stringify\(\s*data\s*\)/, msg: `use JSON.stringify(data)` }],
    solution: `let data = { a: 1, b: [1, 2] }\nconsole.log(JSON.stringify(data))`,
    hints: [`console.log(JSON.stringify(data))`],
    lines: 4,
  }),
  term(`the text holds a list. parse it and show how many items it has`, {
    starter: `let saved = '[{"n":1},{"n":2},{"n":3}]'\n`,
    expect: [`3`],
    rules: [{ test: /JSON\.parse\(\s*saved\s*\)/, msg: `use JSON.parse(saved)` }],
    solution: `let saved = '[{"n":1},{"n":2},{"n":3}]'\nconsole.log(JSON.parse(saved).length)`,
    hints: [`JSON.parse(saved).length`],
    lines: 4,
  }),
  bug(`this crashes. which line is the problem?`, [`let text = "{'name':'Ada'}"`, `let p = JSON.parse(text)`, `console.log(p.name)`], 0, `JSON needs double quotes around keys and text. single quotes make it invalid.`),
  fix(`it crashes. fix the text so it shows ~Ada~`, `let text = '{"name":"Ada",}'\nconsole.log(JSON.parse(text).name)`, {
    expect: [`Ada`],
    solution: `let text = '{"name":"Ada"}'\nconsole.log(JSON.parse(text).name)`,
    hints: [`JSON cannot have a comma after the last item.`],
  }),
]);

const l10 = lesson('u7l10', 'AI wrote object code', 'quiet mistakes with objects', [
  say([`objects hide a different kind of mistake. a typo in a key does not crash. it quietly gives undefined, and the bug shows up three lines later.`, `when you read ai code, look at the keys.`], { mood: 'think' }),
  predict(`let user = { firstName: "Mia" }\nconsole.log("hi " + user.name)`, `hi undefined`, `the key is firstName, but the code asked for name. no error, just undefined.`, AI_OUT),
  fix(`the ai's greeting shows ~hi undefined~. fix it so it shows ~hi Mia~`, `let user = { firstName: "Mia" }\nconsole.log("hi " + user.name)`, {
    title: `ai-wrote-this.js`,
    expect: [`hi Mia`],
    solution: `let user = { firstName: "Mia" }\nconsole.log("hi " + user.firstName)`,
    hints: [`use the key exactly as it is written in the object.`],
  }),
  predict(`console.log({ a: 1 } === { a: 1 })`, `false`, `two objects are only equal when they are the very same object. a look-alike is a different one.`, AI_OUT),
  mc(`an ai compares two objects with ~===~ and gets ~false~ even though they look the same. what is the quick fix?`, `compare their properties, or their JSON text`, [`use == instead`, `use more brackets`, `there is no way`], `compare the facts inside, like JSON.stringify(a) === JSON.stringify(b).`),
  term(`write a function ~same~ that takes ~a~ and ~b~ and returns whether their JSON text is equal. show ~same({ x: 1 }, { x: 1 })~`, {
    expect: [`true`],
    rules: [{ test: /function\s+same\s*\(\s*a\s*,\s*b\s*\)|same\s*=\s*\(?\s*a\s*,\s*b\s*\)?\s*=>/, msg: `start with: function same(a, b) {` }, { test: /JSON\.stringify/, msg: `compare the text: JSON.stringify(a) === JSON.stringify(b)` }],
    solution: `function same(a, b) {\n  return JSON.stringify(a) === JSON.stringify(b)\n}\nconsole.log(same({ x: 1 }, { x: 1 }))`,
    hints: [`return JSON.stringify(a) === JSON.stringify(b)`],
    lines: 6,
  }),
  predict(`function birthday(p) {\n  p.age = p.age + 1\n}\nlet me = { age: 10 }\nbirthday(me)\nconsole.log(me.age)`, `11`, `a function gets the real object, not a copy. so it changed the original.`, AI_OUT),
  mc(`why can a function that gets an object change the caller's object?`, `it receives the same object, not a copy`, [`objects are global`, `functions always copy objects`, `it can't, that is a mistake`], `the parameter points at the same object. changing it changes the original.`),
  fix(`the ai's ~older~ changes ~me~ too. fix it so ~me.age~ stays ~10~ and ~next.age~ is ~11~`, `function older(p) {\n  p.age = p.age + 1\n  return p\n}\nlet me = { age: 10 }\nlet next = older(me)\nconsole.log(me.age)\nconsole.log(next.age)`, {
    title: `ai-wrote-this.js`,
    expect: [`10`, `11`],
    solution: `function older(p) {\n  return { ...p, age: p.age + 1 }\n}\nlet me = { age: 10 }\nlet next = older(me)\nconsole.log(me.age)\nconsole.log(next.age)`,
    hints: [`return a new object with the spread instead of changing p.`],
  }),
  bug(`the ai says this adds up the prices. which line has the bug?`, [`let items = [{ price: 5 }, { price: 7 }]`, `let total = 0`, `for (const i of items) {`, `  total = total + items.price`, `}`], 3, `items is the whole array, and it has no price. use i.price, the object of this round.`),
  mc(`the quickest way to understand ai object code is to...`, `log the object and read its real keys`, [`trust the variable names`, `count the brackets`, `rename the keys`], `console.log shows the true shape. then check each key the code uses against it.`),
  predict(`let o = { name: "Bo" }\nconsole.log(o.name.length)`, `2`, `o.name is "Bo", and the text has 2 letters.`, AI_OUT),
]);

const SHOP1 = `function makeContact(name, phone) {\n  return { name, phone }\n}`;
const SHOP2 = `${SHOP1}\nfunction addContact(book, name, phone) {\n  book.push(makeContact(name, phone))\n}`;
const SHOP3 = `${SHOP2}\nfunction findPhone(book, name) {\n  let hit = book.find((c) => c.name === name)\n  if (hit) {\n    return hit.phone\n  }\n  return "not found"\n}`;

const l11 = lesson('u7l11', 'Mini project: contact book', 'objects, lists and functions together', [
  say([`mini project. a tiny contact book. the book is an array, every contact is an object, and small functions do the work.`], { mood: 'excited' }),
  term(`write a function ~makeContact~ that takes ~name~ and ~phone~ and returns an object with both. show ~makeContact("Ann", "555")~`, {
    expect: [`{ name: 'Ann', phone: '555' }`],
    rules: [{ test: /function\s+makeContact\s*\(\s*name\s*,\s*phone\s*\)/, msg: `start with: function makeContact(name, phone) {` }],
    solution: `${SHOP1}\nconsole.log(makeContact("Ann", "555"))`,
    hints: [`return { name, phone }`],
    lines: 6,
  }),
  term(`add a function ~addContact~ that takes ~book~, ~name~ and ~phone~ and pushes a new contact onto the book. add two contacts to ~book~ and show how many there are`, {
    starter: `${SHOP1}\nlet book = []\n`,
    expect: [`2`],
    rules: [{ test: /function\s+addContact\s*\(\s*book\s*,\s*name\s*,\s*phone\s*\)/, msg: `add: function addContact(book, name, phone) {` }, { test: /makeContact\(/, msg: `reuse makeContact inside addContact.` }],
    solution: `${SHOP2}\nlet book = []\naddContact(book, "Ann", "555")\naddContact(book, "Bo", "777")\nconsole.log(book.length)`,
    hints: [`book.push(makeContact(name, phone)) inside the function.`],
    lines: 14,
  }),
  term(`add a function ~findPhone~ that takes ~book~ and ~name~ and returns that contact's phone, or ~"not found"~. show ~findPhone(book, "Bo")~ then ~findPhone(book, "Cy")~`, {
    starter: `${SHOP2}\nlet book = []\naddContact(book, "Ann", "555")\naddContact(book, "Bo", "777")\n`,
    expect: [`777`, `not found`],
    rules: [{ test: /function\s+findPhone\s*\(\s*book\s*,\s*name\s*\)/, msg: `add: function findPhone(book, name) {` }, { test: /\.find\(|for\s*\(/, msg: `search the book with find or a loop.` }],
    solution: `${SHOP3}\nlet book = []\naddContact(book, "Ann", "555")\naddContact(book, "Bo", "777")\nconsole.log(findPhone(book, "Bo"))\nconsole.log(findPhone(book, "Cy"))`,
    hints: [`let hit = book.find((c) => c.name === name), then return hit.phone if it exists.`],
    lines: 24,
  }),
  predict(`let book = [{ name: "A", phone: "1" }, { name: "B", phone: "2" }]\nconsole.log(book.map((c) => c.name).join(", "))`, `A, B`, `map pulls out the names, and join glues them with a comma and space.`, OUT),
  say([`done. a list of objects, functions that build and search it. that is the skeleton of nearly every app you use.`], { mood: 'happy' }),
]);

const l12 = lesson('u7l12', 'Checkpoint', 'objects', [
  say([`last stretch of the unit. a mix of everything about objects.`], { mood: 'excited' }),
  predict(`let p = { name: "Zed", age: 12 }\nconsole.log(p.name + p.age)`, `Zed12`, `a string plus a number glues them together, with no space.`, OUT),
  mc(`which one adds a ~city~ property to ~user~?`, `user.city = "Rome"`, [`user.add(city)`, `user[city] == "Rome"`, `city.user = "Rome"`], `writing to a key that does not exist adds it.`, { mono: true }),
  predict(`let o = { a: 1, b: 2 }\ndelete o.a\nconsole.log(Object.keys(o).length)`, `1`, `one key is left.`, OUT),
  predict(`let list = [{ n: 1 }, { n: 2 }]\nconsole.log(list[1].n)`, `2`, `list[1] is the second object, and .n reads its n.`, OUT),
  mc(`~let b = a~ where ~a~ is an object. then ~b.x = 5~. what happens to ~a.x~?`, `it is 5 too`, [`it stays the same`, `it is deleted`, `an error`], `both names point at the same object.`, { mono: true }),
  term(`show the names of everyone who is ~18~ or older, using ~filter~ and ~map~`, {
    starter: `let users = [{ name: "Ann", age: 20 }, { name: "Bo", age: 15 }, { name: "Cy", age: 31 }]\n`,
    expect: [`[ 'Ann', 'Cy' ]`],
    rules: [{ test: /\.filter\(/, msg: `keep the adults with filter.` }, { test: /\.map\(/, msg: `pull out the names with map.` }],
    solution: `let users = [{ name: "Ann", age: 20 }, { name: "Bo", age: 15 }, { name: "Cy", age: 31 }]\nconsole.log(users.filter((u) => u.age >= 18).map((u) => u.name))`,
    hints: [`users.filter(...).map((u) => u.name)`],
    lines: 4,
  }),
  term(`show each key and value of ~p~ like ~name: Ann~`, {
    starter: `let p = { name: "Ann", age: 20 }\n`,
    expect: [`name: Ann`, `age: 20`],
    rules: [{ test: /for\s*\(/, msg: `use a loop over the keys.` }],
    solution: `let p = { name: "Ann", age: 20 }\nfor (const k in p) {\n  console.log(k + ": " + p[k])\n}`,
    hints: [`for (const k in p) { console.log(k + ": " + p[k]) }`],
    lines: 7,
  }),
  fix(`it should show ~Rome~ but crashes. fix it`, `let u = { name: "Mia", info: { city: "Rome" } }\nconsole.log(u.address.city)`, {
    expect: [`Rome`],
    solution: `let u = { name: "Mia", info: { city: "Rome" } }\nconsole.log(u.info.city)`,
    hints: [`the city lives inside info, not address.`],
  }),
  bug(`this should show ~Ada~ but shows ~undefined~. which line is wrong?`, [`let p = { first: "Ada", last: "Lovelace" }`, `let { name } = p`, `console.log(name)`], 1, `there is no name key. destructuring a key that does not exist gives undefined.`),
  say([`that's unit 7. you can describe things with objects, keep lists of them, and pass them around.`, `next up: what to do when code breaks, and how to find out why.`], { mood: 'excited' }),
]);

export const unit7 = {
  id: 'u7',
  title: 'Unit 7',
  subtitle: 'Objects',
  color: '#ff7eb6',
  dark: '#d9578f',
  icon: 'trophy',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12],
};
