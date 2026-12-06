import { blocks, bug, lesson, mc, predict, say, term } from './dsl';

// UNIT 3: Variables.
// Reminder for editing this file: inside backtick strings, a literal backtick is written \` and a literal ${ is written \${

const OUT = { prompt: `type what shows up in the output` };

const l1 = lesson('u3l1', 'What is a variable?', 'a named box for a value', [
  say([`so far, everything we've shown just vanishes right after it prints. the computer forgets it instantly.`, `variables fix that. a variable is a box with a name on the front. you put something inside, and the computer remembers it.`], { mood: 'idle' }),
  say([`here's a box called ~age~ with the number 12 inside.`, `whenever you say ~age~ later, the computer opens the box and uses whatever is in there.`], { mood: 'happy', boxes: [{ name: 'age', value: '12' }] }),
  mc(`what is a variable?`, `a named box that holds a value`, [`a type of error`, `a key on the keyboard`, `a way to delete code`], `a variable is a name stuck onto a value, like a label on a box.`),
  say([`here's how you make one. ~let~ means "make a new variable". then the name. then ~=~. then the value.`, `so ~let age = 12~ reads like: make a variable called age and put 12 in it.`], { mood: 'think', code: `let age = 12` }),
  say([`now we can show what's inside. see how age has no quotes around it? that matters, and we'll get to why.`], { mood: 'idle', demo: { code: `let age = 12\nconsole.log(age)`, out: [`12`] } }),
  predict(`let pet = "dog"\nconsole.log(pet)`, `dog`, `pet holds the text dog, so showing pet shows dog.`, OUT),
  mc(`in ~let age = 12~, what is the name of the variable?`, `age`, [`let`, `12`, `=`], `the name comes right after let. 12 is the value.`, { mono: true }),
  mc(`in ~let age = 12~, what is the value?`, `12`, [`age`, `let`, `=`], `the value is what goes in the box, on the right of the = sign.`, { mono: true }),
  predict(`let lucky = 7\nconsole.log(lucky)`, `7`, `lucky holds 7, so that's what shows.`, OUT),
  term(`make a variable called ~pet~ that holds the text ~cat~, then show it`, {
    expect: [`cat`],
    rules: [
      { test: /let\s+pet\s*=\s*["']cat["']/, msg: `make it with: let pet = "cat"` },
      { test: /console\.log\(\s*pet\s*\)/, msg: `show it with console.log(pet). no quotes around pet.` },
    ],
    solution: `let pet = "cat"\nconsole.log(pet)`,
    hints: [`first line: let pet = "cat"`, `second line: console.log(pet)`],
  }),
  say([`big thing to get right. ~console.log(pet)~ shows what's inside the box. ~console.log("pet")~ with quotes just shows the word pet.`], { mood: 'oops', demo: { code: `let pet = "cat"\nconsole.log(pet)\nconsole.log("pet")`, out: [`cat`, `pet`] } }),
  predict(`let color = "blue"\nconsole.log("color")`, `color`, `quotes turn it into plain text, so it shows the word color, not what's in the box.`, OUT),
  term(`make a variable called ~score~ that holds ~50~, then show it`, {
    expect: [`50`],
    rules: [
      { test: /let\s+score\s*=\s*50/, msg: `make it with: let score = 50` },
      { test: /console\.log\(\s*score\s*\)/, msg: `show it with console.log(score)` },
    ],
    solution: `let score = 50\nconsole.log(score)`,
    hints: [`let score = 50, then on the next line console.log(score)`],
  }),
  blocks(`build the line that makes a variable called ~name~ holding the text ~Sam~`, [`let `, `name`, ` = `, `"Sam"`], { decoys: [`"name"`, `Sam`], explain: `let, then the name, then =, then the value. text needs quotes, the name doesn't.` }),
]);

const l2 = lesson('u3l2', 'Making variables', 'let, names and values', [
  say([`you know the recipe now: let, a name, =, a value. let's drill it with different kinds of values.`], { mood: 'idle' }),
  say([`a value can be a number, like ~let coins = 25~, or text, like ~let city = "Paris"~.`, `text still needs quotes. the name never does.`], { mood: 'think', code: `let coins = 25\nlet city = "Paris"` }),
  predict(`let city = "Paris"\nconsole.log(city)`, `Paris`, `city holds the text Paris.`, OUT),
  predict(`let coins = 25\nconsole.log(coins)`, `25`, `coins holds 25.`, OUT),
  term(`make a variable ~city~ that holds ~Tokyo~, then show it`, {
    expect: [`Tokyo`],
    rules: [{ test: /let\s+city\s*=\s*["']Tokyo["']/, msg: `make it with: let city = "Tokyo"` }],
    solution: `let city = "Tokyo"\nconsole.log(city)`,
    hints: [`let city = "Tokyo" then console.log(city)`],
  }),
  say([`you can make as many variables as you want. each one is its own separate box.`], { mood: 'happy', boxes: [{ name: 'name', value: '"Mia"' }, { name: 'age', value: '14' }, { name: 'city', value: '"Rome"' }] }),
  predict(`let a = 1\nlet b = 2\nconsole.log(b)`, `2`, `b holds 2. we only asked to show b.`, OUT),
  predict(`let first = "Ada"\nlet last = "Lovelace"\nconsole.log(first)\nconsole.log(last)`, [`Ada`, `Lovelace`], `each console.log shows one variable on its own line.`, { prompt: `type both lines of output` }),
  mc(`which line makes a variable correctly?`, `let age = 12`, [`let age 12`, `age let = 12`, `let = age 12`], `the order is let, the name, =, then the value.`, { mono: true }),
  bug(`one of these lines is built wrong. which one?`, [`let a = 5`, `let b 6`, `let c = 7`], 1, `the second line is missing the = sign between the name and the value.`),
  term(`make ~x~ hold ~10~ and ~y~ hold ~20~. show y`, {
    expect: [`20`],
    rules: [
      { test: /let\s+x\s*=\s*10/, msg: `make x with: let x = 10` },
      { test: /let\s+y\s*=\s*20/, msg: `make y with: let y = 20` },
    ],
    solution: `let x = 10\nlet y = 20\nconsole.log(y)`,
    hints: [`two lets, one per variable. then console.log(y).`],
  }),
  say([`one more thing: order matters. the computer reads your code from the top down, one line at a time.`, `so a variable has to exist before you use it. watch what happens if it doesn't.`], { mood: 'oops', demo: { code: `console.log(age)\nlet age = 12`, out: [], error: { title: `ReferenceError: age used too early` } } }),
  mc(`why does this crash?`, `age is used before it is made`, [`12 is too small`, `let is spelled wrong`, `console.log can't show numbers`], `line 1 asks for age, but the box doesn't exist until line 2. top to bottom.`, { code: `console.log(age)\nlet age = 12` }),
  term(`fix the order so it shows ~12~`, {
    starter: `console.log(age)\nlet age = 12`,
    expect: [`12`],
    solution: `let age = 12\nconsole.log(age)`,
    hints: [`make the variable first, then show it. swap the two lines.`],
  }),
  blocks(`build the line that makes ~year~ hold ~2025~`, [`let `, `year`, ` = `, `2025`], { decoys: [`"year"`, ` + `], explain: `let, the name, =, the value.` }),
]);

const l3 = lesson('u3l3', 'Using variables', 'put the box to work', [
  say([`a variable isn't just for showing. you can use it anywhere you'd use the value itself.`], { mood: 'excited', demo: { code: `let apples = 5\nconsole.log(apples + 3)`, out: [`8`] } }),
  predict(`let a = 4\nconsole.log(a + 1)`, `5`, `a is 4, so a + 1 is 5.`, OUT),
  predict(`let price = 10\nconsole.log(price * 3)`, `30`, `10 times 3.`, OUT),
  predict(`let x = 6\nlet y = 4\nconsole.log(x + y)`, `10`, `6 plus 4.`, OUT),
  term(`make ~width~ hold ~5~ and ~height~ hold ~3~. show width times height`, {
    expect: [`15`],
    rules: [
      { test: /let\s+width\s*=\s*5/, msg: `make width with: let width = 5` },
      { test: /let\s+height\s*=\s*3/, msg: `make height with: let height = 3` },
      { test: /width\s*\*\s*height/, msg: `multiply the two variables: width * height` },
    ],
    solution: `let width = 5\nlet height = 3\nconsole.log(width * height)`,
    hints: [`make both variables first. then console.log(width * height)`],
  }),
  say([`text works the same. + glues text variables together.`], { mood: 'idle', demo: { code: `let name = "Cody"\nconsole.log("hi " + name)`, out: [`hi Cody`] } }),
  predict(`let name = "Sam"\nconsole.log("hi " + name)`, `hi Sam`, `"hi " glued to what's inside name.`, OUT),
  predict(`let a = "5"\nlet b = "5"\nconsole.log(a + b)`, `55`, `a and b hold text (they have quotes), so + glues them instead of adding.`, OUT),
  say([`you can also store an answer in a variable. the computer does the math first, then puts the result in the box.`], { mood: 'think', code: `let a = 2\nlet b = a * 10\nconsole.log(b)` }),
  predict(`let a = 2\nlet b = a * 10\nconsole.log(b)`, `20`, `a is 2, so a * 10 is 20, and that goes into b.`, OUT),
  predict(`let hours = 2\nlet minutes = hours * 60\nconsole.log(minutes)`, `120`, `2 hours is 120 minutes.`, OUT),
  term(`make a variable ~total~ that holds ~7 + 8~, then show total`, {
    expect: [`15`],
    rules: [{ test: /let\s+total\s*=\s*7\s*\+\s*8/, msg: `make it with: let total = 7 + 8` }],
    solution: `let total = 7 + 8\nconsole.log(total)`,
    hints: [`let total = 7 + 8 and then console.log(total)`],
  }),
  term(`make ~n~ hold ~9~, then show n times n`, {
    expect: [`81`],
    rules: [
      { test: /let\s+n\s*=\s*9/, msg: `make it with: let n = 9` },
      { test: /n\s*\*\s*n/, msg: `multiply it by itself: n * n` },
    ],
    solution: `let n = 9\nconsole.log(n * n)`,
    hints: [`console.log(n * n)`],
  }),
  blocks(`build the line that shows ~a~ plus ~b~`, [`console.log(`, `a`, ` + `, `b`, `)`], { decoys: [`"a"`, ` - `], explain: `no quotes around a and b, because we want what's inside them.` }),
  mc(`what does ~console.log(a + b)~ show if ~a~ is ~3~ and ~b~ is ~4~?`, `7`, [`34`, `a + b`, `error`], `a and b are swapped for 3 and 4 before adding.`, { mono: true }),
]);

const l4 = lesson('u3l4', 'Changing a variable', 'variables can vary', [
  say([`the word variable comes from "vary". the value is allowed to change.`, `to change it, write the name, an =, and the new value. no let this time. let is only for making the box in the first place.`], { mood: 'idle', demo: { code: `let score = 10\nscore = 20\nconsole.log(score)`, out: [`20`] } }),
  predict(`let lives = 3\nlives = 2\nconsole.log(lives)`, `2`, `lives started at 3, then got changed to 2.`, OUT),
  predict(`let x = 1\nx = 5\nx = 9\nconsole.log(x)`, `9`, `the last change wins.`, OUT),
  say([`here's the best part. the new value can use the old one.`, `~score = score + 1~ means: look at what's in score, add 1, and put the answer back in score.`], { mood: 'excited', demo: { code: `let score = 10\nscore = score + 1\nconsole.log(score)`, out: [`11`] } }),
  predict(`let n = 5\nn = n * 2\nconsole.log(n)`, `10`, `n is 5, so n * 2 is 10, and that goes back into n.`, OUT),
  predict(`let coins = 3\ncoins = coins + 2\ncoins = coins + 2\nconsole.log(coins)`, `7`, `3, then 5, then 7.`, OUT),
  term(`make ~points~ start at ~100~, then take away ~30~. show points`, {
    expect: [`70`],
    rules: [
      { test: /let\s+points\s*=\s*100/, msg: `start it with: let points = 100` },
      { test: /points\s*=\s*points\s*-\s*30/, msg: `change it with: points = points - 30` },
    ],
    solution: `let points = 100\npoints = points - 30\nconsole.log(points)`,
    hints: [`let points = 100, then points = points - 30, then show it.`],
  }),
  say([`something sneaky. when you build a variable from another one, it only uses the value at that moment. it doesn't stay linked.`], { mood: 'think' }),
  predict(`let x = 2\nlet y = x * 5\nx = 1\nconsole.log(y)`, `10`, `y was worked out when it was made (2 * 5 = 10). changing x later doesn't touch y.`, OUT),
  say([`one trap to avoid. you only use ~let~ once, when you make the variable. use it again and the computer thinks you're making a second box with the same name.`], { mood: 'oops', demo: { code: `let a = 1\nlet a = 2`, out: [], error: { title: `SyntaxError: a was made twice` } } }),
  bug(`this program should end by showing 5, but it crashes. which line?`, [`let n = 1`, `let n = n + 4`, `console.log(n)`], 1, `n already exists, so you can't use let on it again. just write n = n + 4.`),
  term(`fix it so it shows ~8~`, {
    starter: `let n = 3\nlet n = n + 5\nconsole.log(n)`,
    expect: [`8`],
    check: (out, code) => (code.match(/\blet\s+n\b/g) || []).length === 1 || `you only need let once. the second time, write n = n + 5`,
    solution: `let n = 3\nn = n + 5\nconsole.log(n)`,
    hints: [`take the let off the second line.`],
  }),
  mc(`what does ~x~ hold at the end?`, `5`, [`2`, `3`, `23`], `x starts at 2, then becomes 2 + 3.`, { code: `let x = 2\nx = x + 3`, mono: true }),
  term(`make ~level~ start at ~1~. change it to ~2~, then show it`, {
    expect: [`2`],
    rules: [
      { test: /let\s+level\s*=\s*1/, msg: `start with: let level = 1` },
      { test: /(^|\n)\s*level\s*=\s*2/, msg: `change it on its own line: level = 2` },
    ],
    solution: `let level = 1\nlevel = 2\nconsole.log(level)`,
    hints: [`let level = 1, then level = 2 on a new line, then console.log(level)`],
  }),
  predict(`let word = "hi"\nword = word + "!"\nconsole.log(word)`, `hi!`, `word is "hi", then "hi" glued to "!" goes back into word.`, OUT),
]);

const l5 = lesson('u3l5', 'const', 'boxes that stay shut', [
  say([`sometimes a value should never change. like the number of days in a week.`, `for that there's ~const~. it works exactly like let, except the value is locked in.`], { mood: 'idle', demo: { code: `const days = 7\nconsole.log(days)`, out: [`7`] } }),
  predict(`const name = "Cody"\nconsole.log(name)`, `Cody`, `const makes a variable just like let. you read it the same way.`, OUT),
  say([`so what happens if you try to change one?`], { mood: 'think', demo: { code: `const days = 7\ndays = 8`, out: [], error: { title: `TypeError: cannot change a const` } } }),
  mc(`what happens when you change a const?`, `the computer shows an error`, [`it changes quietly`, `it ignores you`, `it deletes the variable`], `const is locked. changing it crashes on purpose so you notice the mistake.`),
  say([`why would you want that? because it protects you. if a value should never change, const makes sure nothing changes it by accident. including future you.`, `my rule: use const by default. switch to let only when you know the value has to change.`], { mood: 'happy' }),
  mc(`which one should be a const?`, `the number of days in a week`, [`a player's score`, `how many lives are left`, `the current temperature`], `days in a week never change. the others change as things happen.`),
  mc(`which one should be a let?`, `a score that goes up as you play`, [`your birth year`, `the name of the app`, `the number of letters in the alphabet`], `a score changes, so it needs a box that can be changed.`),
  term(`make a const called ~planet~ that holds ~Earth~, then show it`, {
    expect: [`Earth`],
    rules: [{ test: /const\s+planet\s*=\s*["']Earth["']/, msg: `make it with: const planet = "Earth"` }],
    solution: `const planet = "Earth"\nconsole.log(planet)`,
    hints: [`const planet = "Earth" then console.log(planet)`],
  }),
  bug(`this program should show 5, but it crashes. which line?`, [`const count = 4`, `count = count + 1`, `console.log(count)`], 1, `count is a const, so line 2 isn't allowed to change it.`),
  term(`fix the crash so it shows ~5~`, {
    starter: `const count = 4\ncount = count + 1\nconsole.log(count)`,
    expect: [`5`],
    rules: [{ test: /let\s+count/, msg: `count has to change, so make it with let.` }],
    solution: `let count = 4\ncount = count + 1\nconsole.log(count)`,
    hints: [`change const to let on the first line.`],
  }),
  predict(`const a = 3\nconst b = 4\nconsole.log(a + b)`, `7`, `you can use a const in math all you want. you just can't change it.`, OUT),
  mc(`which is true about a const?`, `you can use it in math but not change it`, [`you can't use it in math`, `it can only hold numbers`, `it can only be used once`], `const is only locked against changes.`),
  term(`make ~price~ hold ~20~ and ~qty~ hold ~3~, both as const. show the total (price times qty)`, {
    expect: [`60`],
    rules: [
      { test: /const\s+price\s*=\s*20/, msg: `use: const price = 20` },
      { test: /const\s+qty\s*=\s*3/, msg: `use: const qty = 3` },
      { test: /price\s*\*\s*qty|qty\s*\*\s*price/, msg: `multiply them: price * qty` },
    ],
    solution: `const price = 20\nconst qty = 3\nconsole.log(price * qty)`,
    hints: [`two consts, then console.log(price * qty)`],
  }),
  blocks(`build the line that locks ~tax~ at ~5~`, [`const `, `tax`, ` = `, `5`], { decoys: [`let `, `"tax"`], explain: `a value that never changes gets const.` }),
]);

const l6 = lesson('u3l6', 'Naming things', 'rules and good habits', [
  say([`you get to pick the names. but there are rules, and the computer is strict about them.`], { mood: 'idle' }),
  say([`rule 1: no spaces. ~my score~ is two words and confuses the computer.`, `rule 2: can't start with a number. ~1st~ is out, ~first~ is fine.`, `rule 3: only letters, numbers, ~_~ and ~$~. no dashes or other symbols.`], { mood: 'think' }),
  mc(`which one is a valid variable name?`, `score2`, [`2score`, `my score`, `my-score`], `no spaces, no dashes, and it can't start with a number.`, { mono: true }),
  mc(`which one is a valid variable name?`, `total_price`, [`total price`, `total-price`, `9total`], `underscores are allowed. spaces, dashes and a leading number are not.`, { mono: true }),
  say([`rule 4, a sneaky one: capital letters matter. ~Score~ and ~score~ are two different names.`], { mood: 'oops', demo: { code: `let score = 5\nconsole.log(Score)`, out: [], error: { title: `ReferenceError: Score is not defined` } } }),
  mc(`you made ~let userName = "Sam"~. which line shows it?`, `console.log(userName)`, [`console.log(username)`, `console.log(Username)`, `console.log(user name)`], `the capitals have to match exactly.`, { mono: true }),
  say([`when a name is two words, programmers write it ~likeThis~. first word lowercase, then the next word starts with a capital.`, `it's called camelCase, because the capital looks like a hump.`], { mood: 'happy', code: `let userName = "Sam"\nlet highScore = 300` }),
  mc(`which one is written in camelCase?`, `highScore`, [`high score`, `high_score`, `HIGHSCORE`], `lowercase first, then a capital where the next word starts.`, { mono: true }),
  say([`the last rule is for you, not the computer. use names that say what's inside. ~a~ works, but ~age~ is way better.`, `future you will read this code and have no clue what ~x~ meant.`], { mood: 'idle' }),
  mc(`which is the best name for a variable holding someone's age?`, `age`, [`x`, `thing`, `stuff2`], `a good name tells you what's inside without reading the code around it.`),
  bug(`one of these names breaks the rules. which line?`, [`let userName = "Sam"`, `let 2ndPlace = "Lee"`, `let high_score = 90`], 1, `names can't start with a number.`),
  term(`make a variable called ~userName~ that holds any name you like, then show it`, {
    any: true,
    rules: [
      { test: /let\s+userName\s*=\s*["'][^"']+["']/, msg: `make it with: let userName = "something"` },
      { test: /console\.log\(\s*userName\s*\)/, msg: `show it with console.log(userName)` },
    ],
    solution: `let userName = "Sam"\nconsole.log(userName)`,
    hints: [`let userName = "Sam", then console.log(userName). capital N.`],
  }),
  term(`the capital letter is wrong. fix it so it shows ~Mia~`, {
    starter: `let name = "Mia"\nconsole.log(Name)`,
    expect: [`Mia`],
    solution: `let name = "Mia"\nconsole.log(name)`,
    hints: [`name and Name are different. match the capitals.`],
  }),
  term(`that name has a space in it. fix it so it shows ~12~`, {
    starter: `let my age = 12\nconsole.log(my age)`,
    expect: [`12`],
    rules: [{ test: /let\s+[A-Za-z_$][\w$]*\s*=\s*12/, msg: `use a name without spaces, like myAge.` }],
    solution: `let myAge = 12\nconsole.log(myAge)`,
    hints: [`try myAge instead of my age, in both places.`],
  }),
]);

const l7 = lesson('u3l7', 'Shortcuts', 'faster ways to change a number', [
  say([`you already know ~score = score + 1~. it's so common that JavaScript has a shortcut.`, `~score += 1~ means exactly the same thing. read it as "add 1 to score".`], { mood: 'excited', demo: { code: `let score = 10\nscore += 5\nconsole.log(score)`, out: [`15`] } }),
  predict(`let x = 4\nx += 3\nconsole.log(x)`, `7`, `+= adds to what's already there. 4 + 3.`, OUT),
  predict(`let x = 10\nx -= 4\nconsole.log(x)`, `6`, `-= takes away. 10 - 4.`, OUT),
  predict(`let x = 3\nx *= 5\nconsole.log(x)`, `15`, `*= multiplies. 3 * 5.`, OUT),
  predict(`let x = 20\nx /= 4\nconsole.log(x)`, `5`, `/= divides. 20 / 4.`, OUT),
  mc(`what does ~score += 10~ do?`, `adds 10 to what score already has`, [`sets score to 10`, `shows score plus 10`, `turns score into text`], `+= adds on top of the old value. it doesn't replace it.`, { mono: false }),
  say([`adding exactly 1 is so common there's an even shorter one. ~count++~ adds 1. ~count--~ takes away 1.`], { mood: 'happy', demo: { code: `let count = 0\ncount++\ncount++\nconsole.log(count)`, out: [`2`] } }),
  predict(`let n = 5\nn++\nconsole.log(n)`, `6`, `n++ adds 1.`, OUT),
  predict(`let n = 5\nn--\nn--\nconsole.log(n)`, `3`, `5, then 4, then 3.`, OUT),
  mc(`which line does the same as ~n = n + 1~?`, `n++`, [`n--`, `n += 2`, `n = 1`], `++ is the shortcut for adding 1.`, { mono: true }),
  term(`make ~lives~ start at ~3~. use ~--~ to take one away, then show it`, {
    expect: [`2`],
    rules: [
      { test: /let\s+lives\s*=\s*3/, msg: `start with: let lives = 3` },
      { test: /lives--/, msg: `take one away with: lives--` },
    ],
    solution: `let lives = 3\nlives--\nconsole.log(lives)`,
    hints: [`lives-- on its own line, after the let.`],
  }),
  term(`make ~total~ start at ~10~. use ~+=~ to add ~15~, then show it`, {
    expect: [`25`],
    rules: [
      { test: /let\s+total\s*=\s*10/, msg: `start with: let total = 10` },
      { test: /total\s*\+=\s*15/, msg: `add with: total += 15` },
    ],
    solution: `let total = 10\ntotal += 15\nconsole.log(total)`,
    hints: [`total += 15 on its own line.`],
  }),
  predict(`let msg = "hi"\nmsg += "!"\nconsole.log(msg)`, `hi!`, `+= works on text too. it glues the ! onto the end.`, OUT),
  blocks(`build the line that adds ~5~ to ~score~`, [`score`, ` += `, `5`], { decoys: [` =+ `, `let `], explain: `the + comes first, then =. it's +=, never =+.` }),
]);

const l8 = lesson('u3l8', 'Template strings', 'text with variables inside', [
  say([`gluing text with + gets messy fast. look at this.`], { mood: 'idle', demo: { code: `let name = "Sam"\nconsole.log("hi " + name + ", welcome!")`, out: [`hi Sam, welcome!`] } }),
  say([`there's a cleaner way. use backticks instead of quotes. the backtick key is next to the 1 on most keyboards, and it's on this app's symbol bar too.`, `inside backticks you can drop a variable right into the text with ~\${name}~. the computer swaps it for what's in the box.`], { mood: 'excited', demo: { code: `let name = "Sam"\nconsole.log(\`hi \${name}, welcome!\`)`, out: [`hi Sam, welcome!`] } }),
  mc(`which quote marks make a template string?`, `backticks`, [`double quotes`, `single quotes`, `round brackets`], `template strings use backticks. regular strings use quotes.`),
  mc(`how do you put a variable inside a template string?`, '${name}', ['{name}', '$name', '(name)'], `a dollar sign, then curly brackets around the name.`, { mono: true }),
  predict(`let name = "Sam"\nconsole.log(\`hi \${name}\`)`, `hi Sam`, `\${name} is swapped for Sam.`, OUT),
  predict(`let a = 3\nconsole.log(\`a is \${a}\`)`, `a is 3`, `the 3 gets dropped into the text.`, OUT),
  term(`make ~name~ hold ~Lee~. show ~hi Lee~ using a template string`, {
    expect: [`hi Lee`],
    rules: [
      { test: /let\s+name\s*=\s*["']Lee["']/, msg: `make it with: let name = "Lee"` },
      { test: /`[^`]*\$\{\s*name\s*\}[^`]*`/, msg: `use backticks and put \${name} inside.` },
    ],
    solution: `let name = "Lee"\nconsole.log(\`hi \${name}\`)`,
    hints: [`console.log(\`hi \${name}\`)`],
  }),
  say([`it works with numbers too. and you can even do math inside the curly brackets.`], { mood: 'happy', demo: { code: `let a = 4\nconsole.log(\`double is \${a * 2}\`)`, out: [`double is 8`] } }),
  predict(`let n = 5\nconsole.log(\`next is \${n + 1}\`)`, `next is 6`, `n + 1 is worked out inside the curly brackets.`, OUT),
  predict(`let a = 2\nlet b = 3\nconsole.log(\`\${a} + \${b} = \${a + b}\`)`, `2 + 3 = 5`, `three swaps: a, b, then a + b.`, OUT),
  term(`make ~age~ hold ~15~. show ~I am 15 years old~ using a template string`, {
    expect: [`I am 15 years old`],
    rules: [
      { test: /let\s+age\s*=\s*15/, msg: `make it with: let age = 15` },
      { test: /`[^`]*\$\{\s*age\s*\}[^`]*`/, msg: `use backticks and put \${age} inside.` },
    ],
    solution: `let age = 15\nconsole.log(\`I am \${age} years old\`)`,
    hints: [`console.log(\`I am \${age} years old\`)`],
  }),
  bug(`the second line was meant to show hi Sam, but it shows hi \${name}. which line is the problem?`, [`let name = "Sam"`, `console.log("hi \${name}")`], 1, `with regular quotes, \${name} is just plain text. only backticks swap in the variable.`),
  term(`rewrite this with a template string. it should still show ~Total: 30~`, {
    starter: `let total = 30\nconsole.log("Total: " + total)`,
    expect: [`Total: 30`],
    rules: [{ test: /`[^`]*\$\{\s*total\s*\}[^`]*`/, msg: `use backticks and put \${total} inside.` }],
    solution: `let total = 30\nconsole.log(\`Total: \${total}\`)`,
    hints: [`console.log(\`Total: \${total}\`)`],
  }),
  term(`make ~apples~ hold ~6~. show ~apples: 12~ where the 12 is worked out inside the template string (apples times 2)`, {
    expect: [`apples: 12`],
    rules: [{ test: /\$\{\s*apples\s*\*\s*2\s*\}/, msg: `do the math inside: \${apples * 2}` }],
    solution: `let apples = 6\nconsole.log(\`apples: \${apples * 2}\`)`,
    hints: [`console.log(\`apples: \${apples * 2}\`)`],
  }),
]);

const l9 = lesson('u3l9', 'Mini project: receipt', 'build a real little program', [
  say([`time to build something real. a tiny shop receipt. we'll build it in small pieces, and it keeps growing.`, `you'll use everything from this unit: const, let, math and template strings.`], { mood: 'excited' }),
  term(`piece 1. make a const ~item~ that holds ~notebook~ and a const ~price~ that holds ~4~`, {
    any: true,
    allowSilent: true,
    rules: [
      { test: /const\s+item\s*=\s*["']notebook["']/, msg: `make it with: const item = "notebook"` },
      { test: /const\s+price\s*=\s*4/, msg: `make it with: const price = 4` },
    ],
    solution: `const item = "notebook"\nconst price = 4`,
    hints: [`two lines. one const for item, one for price.`],
  }),
  term(`piece 2. add a const ~qty~ that holds ~3~. then make a const ~total~ that is price times qty`, {
    starter: `const item = "notebook"\nconst price = 4`,
    any: true,
    allowSilent: true,
    rules: [
      { test: /const\s+qty\s*=\s*3/, msg: `add: const qty = 3` },
      { test: /const\s+total\s*=\s*(price\s*\*\s*qty|qty\s*\*\s*price)/, msg: `add: const total = price * qty` },
    ],
    solution: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty`,
    hints: [`add two more lines at the bottom. total = price * qty`],
  }),
  term(`piece 3. show a line that looks like ~3 x notebook~ using a template string`, {
    starter: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty\n`,
    expect: [`3 x notebook`],
    rules: [
      { test: /`[^`]*\$\{\s*qty\s*\}[^`]*`/, msg: `use a template string with \${qty} in it.` },
      { test: /\$\{\s*item\s*\}/, msg: `put \${item} in it too.` },
    ],
    solution: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty\nconsole.log(\`\${qty} x \${item}\`)`,
    hints: [`console.log(\`\${qty} x \${item}\`)`],
  }),
  term(`piece 4. add a second line that shows ~total: 12~ the same way`, {
    starter: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty\nconsole.log(\`\${qty} x \${item}\`)\n`,
    expect: [`3 x notebook`, `total: 12`],
    rules: [{ test: /\$\{\s*total\s*\}/, msg: `put \${total} in a template string.` }],
    solution: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty\nconsole.log(\`\${qty} x \${item}\`)\nconsole.log(\`total: \${total}\`)`,
    hints: [`console.log(\`total: \${total}\`)`],
  }),
  say([`now the magic part. change one number at the top and watch everything below update on its own. that's why variables exist.`], { mood: 'happy' }),
  term(`piece 5. change qty to ~5~. the receipt should now say ~5 x notebook~ and ~total: 20~`, {
    starter: `const item = "notebook"\nconst price = 4\nconst qty = 3\nconst total = price * qty\nconsole.log(\`\${qty} x \${item}\`)\nconsole.log(\`total: \${total}\`)`,
    expect: [`5 x notebook`, `total: 20`],
    solution: `const item = "notebook"\nconst price = 4\nconst qty = 5\nconst total = price * qty\nconsole.log(\`\${qty} x \${item}\`)\nconsole.log(\`total: \${total}\`)`,
    hints: [`only one number needs to change: the 3 on the qty line.`],
  }),
  predict(`let cash = 20\nconst total = 12\ncash -= total\nconsole.log(\`change: \${cash}\`)`, `change: 8`, `cash starts at 20, 12 gets taken away, 8 is left.`, OUT),
  term(`piece 6. add a const ~cash~ that holds ~20~, then show ~change: 8~ (cash minus total)`, {
    starter: `const total = 12\n`,
    expect: [`change: 8`],
    rules: [
      { test: /const\s+cash\s*=\s*20/, msg: `add: const cash = 20` },
      { test: /cash\s*-\s*total/, msg: `work out the change with cash - total` },
      { test: /`[^`]*\$\{[^}]+\}[^`]*`/, msg: `show it with a template string.` },
    ],
    solution: `const total = 12\nconst cash = 20\nconsole.log(\`change: \${cash - total}\`)`,
    hints: [`console.log(\`change: \${cash - total}\`)`],
  }),
  say([`that's a real program. variables stored the facts, math worked out the answer, and template strings made it look nice. you built that.`], { mood: 'excited' }),
]);

const l10 = lesson('u3l10', 'Checkpoint', 'check what you learned', [
  say([`unit 3 checkpoint. variables, const, naming, shortcuts and template strings. no hints in this one unless you get stuck. let's go.`], { mood: 'excited' }),
  predict(`let a = 5\na += 2\nconsole.log(a)`, `7`, `+= adds 2 to what's already in a.`, OUT),
  mc(`which keyword makes a variable that can never change?`, `const`, [`let`, `fixed`, `stay`], `const locks the value.`, { mono: true }),
  mc(`which name is NOT allowed?`, `3rdPlace`, [`thirdPlace`, `third_place`, `place3`], `a name can't start with a number.`, { mono: true }),
  predict(`let x = 2\nlet y = x * 5\nx = 1\nconsole.log(y)`, `10`, `y was worked out when it was made. changing x afterwards doesn't touch y.`, OUT),
  term(`make ~lives~ start at ~3~, take one away with ~--~, then show it`, {
    expect: [`2`],
    rules: [
      { test: /let\s+lives\s*=\s*3/, msg: `start with: let lives = 3` },
      { test: /lives--|lives\s*-=\s*1|lives\s*=\s*lives\s*-\s*1/, msg: `take one away from lives.` },
    ],
    solution: `let lives = 3\nlives--\nconsole.log(lives)`,
    hints: [`lives-- takes one away.`],
  }),
  term(`fix the crash so it shows ~15~`, {
    starter: `const total = 10\ntotal += 5\nconsole.log(total)`,
    expect: [`15`],
    rules: [{ test: /let\s+total/, msg: `total changes, so it needs let.` }],
    solution: `let total = 10\ntotal += 5\nconsole.log(total)`,
    hints: [`const can't change. use let.`],
  }),
  predict(`const word = "hey"\nconsole.log(\`\${word} \${word}\`)`, `hey hey`, `the word is swapped in twice, with a space between.`, OUT),
  bug(`this program crashes. which line?`, [`const a = 2`, `let b = 3`, `a = a + b`, `console.log(a)`], 2, `a is a const, so it can't be changed on line 3.`),
  term(`make ~firstName~ hold ~Ada~ and ~lastName~ hold ~Lovelace~. show ~Ada Lovelace~ using a template string`, {
    expect: [`Ada Lovelace`],
    rules: [
      { test: /(let|const)\s+firstName\s*=\s*["']Ada["']/, msg: `make firstName holding "Ada".` },
      { test: /(let|const)\s+lastName\s*=\s*["']Lovelace["']/, msg: `make lastName holding "Lovelace".` },
      { test: /`[^`]*\$\{\s*firstName\s*\}[^`]*\$\{\s*lastName\s*\}[^`]*`/, msg: `use \${firstName} and \${lastName} inside backticks.` },
    ],
    solution: `const firstName = "Ada"\nconst lastName = "Lovelace"\nconsole.log(\`\${firstName} \${lastName}\`)`,
    hints: [`console.log(\`\${firstName} \${lastName}\`)`],
  }),
  term(`make ~score~ start at ~0~. add ~10~ twice using ~+=~. show it`, {
    expect: [`20`],
    rules: [{ test: /(score\s*\+=\s*10[\s\S]*){2}/, msg: `write score += 10 two times.` }],
    solution: `let score = 0\nscore += 10\nscore += 10\nconsole.log(score)`,
    hints: [`score += 10 on two separate lines.`],
  }),
  mc(`what does this show?`, `Total: 6`, [`Total: \${a * 2}`, `Total: a * 2`, `error`], `the math happens inside the curly brackets, so 3 * 2 = 6.`, { code: `let a = 3\nconsole.log(\`Total: \${a * 2}\`)` }),
  say([`unit 3 done. you can store, change and reuse values now, which is the base of basically all programming.`, `next up: decisions, where your code starts choosing what to do.`], { mood: 'excited' }),
]);

export const unit3 = {
  id: 'u3',
  title: 'Unit 3',
  subtitle: 'Variables',
  color: '#b794f6',
  dark: '#8b66d1',
  icon: 'box',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10],
};
