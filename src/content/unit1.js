import { blocks, bug, lesson, mc, predict, say, term } from './dsl';

// UNIT 1: Meet your computer. Starts at absolute zero. No code until lesson 3.

const l1 = lesson('u1l1', 'What is a computer?', 'how computers actually work', [
  say([`hey, i'm cody. i'm gonna teach you how to code, starting from literally zero.`, `no experience needed. if you can read this, you can do this.`], { mood: 'wave' }),
  say([`first up: what is a computer actually doing?`, `phones, laptops, game consoles, even smart fridges. they all do the same 3 things.`], {
    mood: 'think',
    visual: 'ipo',
    after: `you give it something, it works on it, and it shows you a result. that's it.`,
  }),
  mc(`which one is input?`, `typing a message on your keyboard`, [`a photo showing up on your screen`, `a song coming out of the speaker`, `your phone getting warm`], `input is anything you give to the computer: typing, tapping, clicking, talking.`),
  mc(`which one is output?`, `a song coming out of the speaker`, [`tapping an app icon`, `typing your password`, `pressing a key`], `output is what the computer gives back to you: sound, pictures, text.`),
  blocks(`put the 3 parts in the right order`, [`input`, `think`, `output`], { decoys: [`sleep`], join: ' > ', explain: `you give input, the computer thinks (processes it), then you get output.` }),
  say([`here's something that surprises people:`, `computers are not smart. they're insanely fast, but they only do exactly what they're told. nothing more.`], { mood: 'happy' }),
  mc(`a computer does what you...`, `tell it, exactly`, [`mean to say`, `kind of hint at`, `hope for`], `computers can't guess what you meant. you have to be exact. that's the whole game.`),
  say([`so who tells it what to do?`, `people. soon, you. the instructions you write are called code.`], { mood: 'excited' }),
  mc(`what is code?`, `instructions for a computer`, [`a secret password`, `a type of computer`, `a video game`], `code is just a list of instructions the computer follows.`),
  mc(`is a computer smart on its own?`, `no, it just follows instructions very fast`, [`yes, it thinks like a person`, `yes, it guesses what you want`, `only when it's plugged in`], `fast, yes. smart, no. it needs you to tell it what to do.`),
]);

const l2 = lesson('u1l2', 'What is a program?', 'recipes for computers', [
  say([`think about a recipe. step 1, step 2, step 3. you follow them in order and you end up with food.`], { mood: 'idle' }),
  say([`a program is the same idea: a list of steps for the computer to follow, in order.`]),
  blocks(`put these steps in order to make toast`, [`put bread in the toaster`, `push the lever down`, `wait for it to pop`, `eat the toast`], { join: ' > ', explain: `order matters. you can't eat toast before you make it.` }),
  mc(`what happens if you swap two steps in a recipe?`, `you might get a totally different result`, [`nothing changes`, `it gets faster`, `it always still works`], `same in programs. the order of the steps matters a lot.`),
  say([`computers don't understand english. they need a language built for them.`, `those are called programming languages. there are hundreds: Python, Java, C, Swift, and more.`], { mood: 'think' }),
  say([`the one we're learning is JavaScript. people call it JS.`, `every web browser can run it, so basically every website you use has some JS in it. apps, games and servers use it too.`], { mood: 'happy' }),
  mc(`what is JavaScript?`, `a programming language`, [`a type of coffee`, `a website`, `a computer brand`], `it's a language you use to give instructions to computers.`),
  mc(`is JavaScript the same as Java?`, `no, they're totally different`, [`yes, same thing`, `Java is the old name`, `JavaScript is a small Java`], `the names are a famous accident. they're two different languages.`),
  mc(`which of these probably uses JavaScript?`, `the websites you visit every day`, [`a paper book`, `a plain light bulb`, `a bicycle`], `JS runs on almost every website.`),
  say([`ok, enough talking. next lesson you open the terminal and write your first real code.`], { mood: 'excited' }),
]);

const l3 = lesson('u1l3', 'The terminal', 'your first real code', [
  say([`this black window is called a terminal. it's where you type code and see what happens.`, `we'll use it constantly. watch this one.`], { mood: 'wave', demo: { code: `console.log("hi")`, out: [`hi`] } }),
  say([`you type on the lines that start with ~>~. then you press ~run~ and the computer reads your code and does what it says.`, `whatever the program shows is called the output.`]),
  mc(`what's the terminal for?`, `typing code and seeing what it does`, [`watching movies`, `drawing pictures`, `browsing the internet`], `it's your workspace for writing code and seeing the result.`),
  say([`your turn. copy this line exactly, then press run.`, `use the symbol bar above the keyboard for brackets and quotes.`], { mood: 'happy', code: `console.log("hi")` }),
  term(`type this exactly: ~console.log("hi")~`, {
    expect: [`hi`],
    solution: `console.log("hi")`,
    hints: [`copy it exactly, including the brackets and the quotes.`, `it starts with console, then a dot, then log, then ( "hi" ).`],
    explain: `you just wrote and ran your first code. it printed hi.`,
  }),
  say([`so what happened? you wrote an instruction, the computer read it, and it showed ~hi~ in the output.`, `don't worry about why it looks like that yet. we take it apart next lesson.`], { mood: 'excited' }),
  predict(`console.log("yo")`, `yo`, `the thing inside the quotes is what gets shown.`, { prompt: `what shows up in the output?`, wrongs: [`console.log`, `"yo"`, `nothing`] }),
  term(`now change it. make the output say ~cool~`, {
    starter: `console.log("hi")`,
    expect: [`cool`],
    solution: `console.log("cool")`,
    hints: [`only change the word between the quotes.`],
  }),
  predict(`console.log("hello")`, `hello`, `it prints exactly what's inside the quotes.`, { prompt: `type what shows up in the output` }),
  say([`two things down: you ran code, and you changed code. that's most of programming right there.`], { mood: 'happy' }),
]);

const l4 = lesson('u1l4', 'console.log', 'how to show things', [
  say([`let's take that line apart. it has 3 pieces.`], { mood: 'think', code: `console.log("hi")` }),
  say([`~console.log~ means "write this in the console". the console is the black output panel, like the one in these exercises.`, `the ~( )~ brackets hold the thing you want to show.`, `the ~" "~ quotes tell the computer "this is text".`]),
  blocks(`build the line that shows hello`, [`console.log`, `(`, `"hello"`, `)`], { decoys: [`print`, `say`], explain: `console.log, then brackets with the text inside.` }),
  mc(`what goes inside the brackets?`, `the thing you want to show`, [`the name of your computer`, `nothing, they stay empty`, `your password`], `~console.log( )~ shows whatever you put in the brackets.`),
  term(`show the word ~banana~`, { expect: [`banana`], solution: `console.log("banana")`, hints: [`console.log, then brackets, then "banana" in quotes.`] }),
  say([`computers need perfect spelling. one wrong letter and it has no idea what you mean.`], { mood: 'oops' }),
  bug(`these lines are 3 different programs. one has a typo. which one?`, [`console.log("one")`, `consol.log("two")`, `console.log("three")`], 1, `~consol~ is missing its last letter. it must be ~console~.`),
  say([`capital letters matter too. ~Console~ is not the same as ~console~ to a computer.`]),
  mc(`which line works?`, `console.log("hey")`, [`Console.log("hey")`, `console.Log("hey")`, `console.log("hey"`], `everything lowercase, and every bracket closed.`, { mono: true }),
  term(`show ~hello world~ (two words, one space)`, { expect: [`hello world`], solution: `console.log("hello world")`, hints: [`put both words inside one pair of quotes.`] }),
  term(`show your name, whatever it is. then run it`, {
    any: true,
    rules: [{ test: /console\.log\(\s*(["']).+\1\s*\)/, msg: `use console.log with your name in quotes inside the brackets.` }],
    solution: `console.log("cody")`,
    hints: [`console.log("your name here")`],
  }),
]);

const l5 = lesson('u1l5', 'Text and quotes', 'what a string is', [
  say([`text in code is called a string, like a string of letters.`, `quotes tell the computer where the text starts and where it ends.`], { mood: 'idle', demo: { code: `console.log("I am text")`, out: [`I am text`] } }),
  mc(`which one is a string?`, `"pizza"`, [`pizza`, `(pizza)`, `pizza"`], `a string is text inside a pair of quotes.`, { mono: true }),
  say([`you can use double quotes ~"like this"~ or single quotes ~'like this'~. both work. just use the same kind on both ends.`]),
  term(`show ~cool~ but use single quotes this time`, {
    expect: [`cool`],
    rules: [{ test: /console\.log\(\s*'cool'\s*\)/, msg: `use single quotes: 'cool'` }],
    solution: `console.log('cool')`,
    hints: [`console.log('cool')`],
  }),
  mc(`which one will break?`, `console.log("hi')`, [`console.log("hi")`, `console.log('hi')`, `console.log("hi there")`], `it opens with a double quote and closes with a single quote. they must match.`, { mono: true }),
  say([`strings can hold anything: words, sentences, numbers and symbols. it's all just text.`]),
  predict(`console.log("I am 12!")`, `I am 12!`, `everything between the quotes is shown exactly as written.`, { prompt: `type what shows up in the output` }),
  predict(`console.log("5 + 5")`, `5 + 5`, `inside quotes it's just text. the computer does not do math on it.`, { prompt: `what shows up in the output?`, wrongs: [`10`, `55`, `error`] }),
  term(`show this sentence: ~I love code~`, { expect: [`I love code`], solution: `console.log("I love code")`, hints: [`it's all one string, so one pair of quotes.`] }),
  mc(`spaces inside quotes...`, `are part of the text`, [`are ignored`, `cause an error`, `get deleted`], `a space is a character like any other. it gets shown.`),
  predict(`console.log("a b")`, `a b`, `the space between a and b is part of the string.`, { prompt: `type what shows up in the output` }),
  blocks(`build a line that shows ~good vibes~`, [`console.log(`, `"good vibes"`, `)`], { decoys: [`good vibes`, `"console.log"`], explain: `the text goes in quotes, inside the brackets.` }),
]);

const l6 = lesson('u1l6', 'Typos happen', 'reading error messages', [
  say([`you're going to make mistakes. everyone does, even people who've coded for 20 years.`, `when code breaks, the computer shows an error. watch.`], { mood: 'idle', demo: { code: `console.log("hi)`, out: [], error: { title: 'SyntaxError: the code is written wrong' } } }),
  say([`an error isn't you failing. it's the computer telling you something is wrong. read it, it helps a lot.`], { mood: 'happy' }),
  bug(`one line is missing a closing quote. which one?`, [`console.log("a")`, `console.log("b)`, `console.log("c")`], 1, `line 2 opens a quote but never closes it.`),
  term(`this code has a typo. fix it so it shows ~hello~`, {
    starter: `console.log("hello)`,
    expect: [`hello`],
    solution: `console.log("hello")`,
    hints: [`the quote around hello is never closed.`, `add " after hello, before the )`],
    explain: `a missing quote is the most common beginner mistake. you'll spot it fast soon.`,
  }),
  term(`fix this one so it shows ~hey~`, {
    starter: `consol.log("hey")`,
    expect: [`hey`],
    solution: `console.log("hey")`,
    hints: [`look at how console is spelled.`],
  }),
  term(`fix this one so it shows ~yo~`, {
    starter: `console.log("yo"`,
    expect: [`yo`],
    solution: `console.log("yo")`,
    hints: [`every ( needs a ) to match.`],
  }),
  say([`this next error is sneaky. watch what happens when you forget the quotes completely.`], { mood: 'think', demo: { code: `console.log(yo)`, out: [], error: { title: 'ReferenceError: yo is not defined' } } }),
  mc(`what does "yo is not defined" mean here?`, `the computer sees a word without quotes and doesn't know what it is`, [`your computer is broken`, `you used too many quotes`, `the code is too long`], `without quotes, the computer thinks yo is a name it should already know. it doesn't.`),
  term(`fix it so it shows ~yo~`, {
    starter: `console.log(yo)`,
    expect: [`yo`],
    solution: `console.log("yo")`,
    hints: [`text needs quotes around it.`],
  }),
  mc(`when you get an error, you should...`, `read it, then check your spelling, quotes and brackets`, [`delete everything and quit`, `restart your phone`, `ignore it`], `errors point you at the problem. most of the time it's a tiny typo.`),
]);

const l7 = lesson('u1l7', 'Many lines', 'order matters', [
  say([`a program can have lots of lines. the computer reads them from the top to the bottom, one at a time.`], { mood: 'idle', demo: { code: `console.log("first")\nconsole.log("second")`, out: [`first`, `second`] } }),
  mc(`in what order does the computer run lines?`, `top to bottom`, [`bottom to top`, `random order`, `shortest line first`], `always top to bottom, one line after another.`),
  predict(`console.log("a")\nconsole.log("b")\nconsole.log("c")`, [`a`, `b`, `c`], `each console.log prints on its own line, in order.`, { prompt: `type what shows up (one line per line)` }),
  predict(`console.log("b")\nconsole.log("a")`, [`b`, `a`], `it runs in the order written, so b comes first.`, { prompt: `type what shows up (one line per line)` }),
  term(`show ~hi~ on one line and then ~bye~ on the next`, {
    expect: [`hi`, `bye`],
    solution: `console.log("hi")\nconsole.log("bye")`,
    hints: [`you need two console.log lines.`],
    lines: 4,
  }),
  blocks(`put the lines in the order that shows one, two, three`, [`console.log("one")`, `console.log("two")`, `console.log("three")`], { join: '  ', explain: `the order you write them is the order they run.` }),
  say([`one more thing: you can end a line with a semicolon ~;~. it tells the computer "this instruction is done".`, `JavaScript lets you skip it in most places, but lots of people use it, so we will too.`], { mood: 'think', code: `console.log("hi");\nconsole.log("bye");` }),
  term(`show ~one~ and then ~two~, and end both lines with a semicolon`, {
    expect: [`one`, `two`],
    rules: [{ test: /;[\s\S]*;/, msg: `end both lines with ;` }],
    solution: `console.log("one");\nconsole.log("two");`,
    hints: [`console.log("one"); then a new line, then console.log("two");`],
    lines: 4,
  }),
  bug(`this should show a, b, c in order. which line is in the wrong place?`, [`console.log("a")`, `console.log("c")`, `console.log("b")`], 1, `c is printed before b. the order of the lines decides the order of the output.`),
  term(`write a program with exactly 3 lines of output. anything you want`, {
    check: (out) => out.length === 3 || `it should print exactly 3 lines. you printed ${out.length}.`,
    solution: `console.log("a")\nconsole.log("b")\nconsole.log("c")`,
    hints: [`use console.log three times.`],
    lines: 5,
  }),
]);

const l8 = lesson('u1l8', 'Comments', 'notes the computer ignores', [
  say([`sometimes you want to leave a note in your code, for yourself or other people.`, `that's called a comment. start a line with ~//~ and the computer ignores everything after it.`], { mood: 'idle', demo: { code: `// say hi to the user\nconsole.log("hi")`, out: [`hi`] } }),
  predict(`// console.log("nope")\nconsole.log("yep")`, `yep`, `the first line is a comment, so the computer skips it.`, { prompt: `what shows up in the output?`, wrongs: [`nope`, `nope and yep`, `error`] }),
  mc(`which line is a comment?`, `// this is a note`, [`# this is a note`, `-- this is a note`, `this is a note`], `in JavaScript a comment starts with two slashes.`, { mono: true }),
  term(`add a comment above the code. start it with ~//~ and write anything`, {
    starter: `console.log("ok")`,
    expect: [`ok`],
    rawRules: [{ test: /\/\/.+/, msg: `start a line with // and write something after it.` }],
    solution: `// my first comment\nconsole.log("ok")`,
    hints: [`type // then a space then a note, on a new line above.`],
    lines: 4,
  }),
  mc(`why do people write comments?`, `to explain the code to humans`, [`to make the code run faster`, `to fix errors`, `because the computer needs them`], `comments are for people. the computer ignores them completely.`),
  say([`comments are also a quick way to switch a line off without deleting it. that's called commenting out.`], { mood: 'think' }),
  term(`comment out the first line so only ~b~ shows`, {
    starter: `console.log("a")\nconsole.log("b")`,
    expect: [`b`],
    rawRules: [{ test: /\/\/\s*console\.log\("a"\)/, msg: `put // at the start of the first line.` }],
    solution: `// console.log("a")\nconsole.log("b")`,
    hints: [`put // in front of console.log("a")`],
    lines: 4,
  }),
  predict(`console.log("x") // this prints x\nconsole.log("y")`, [`x`, `y`], `a comment can sit at the end of a line too. the code before it still runs.`, { prompt: `type what shows up (one line per line)` }),
  term(`show ~done~ and put a comment on the same line after the code`, {
    expect: [`done`],
    rawRules: [{ test: /console\.log\([^)]*\)\s*;?\s*\/\/.+/, msg: `write the comment after the code on the same line, starting with //` }],
    solution: `console.log("done") // all finished`,
    hints: [`console.log("done") // your note here`],
  }),
]);

const l9 = lesson('u1l9', 'Checkpoint', 'check what you learned', [
  say([`checkpoint time. a mix of everything from this unit. no stress, you got this.`], { mood: 'excited' }),
  mc(`which part is the "think" step of a computer?`, `processing the input`, [`typing on the keyboard`, `showing the picture`, `charging the battery`], `input, then processing, then output.`),
  mc(`code is...`, `instructions for a computer`, [`a computer's memory`, `a kind of screen`, `a password`], `you write instructions, the computer follows them.`),
  mc(`what is JavaScript?`, `a programming language`, [`a website`, `a computer`, `another word for Java`], `JS is the language we're learning.`),
  term(`show ~checkpoint~`, { expect: [`checkpoint`], solution: `console.log("checkpoint")`, hints: [`console.log("checkpoint")`] }),
  bug(`find the broken line`, [`console.log("a");`, `console.log("b";`, `console.log("c");`], 1, `line 2 is missing its closing bracket ) before the semicolon.`),
  predict(`// console.log("1")\nconsole.log("2")\nconsole.log("3")`, [`2`, `3`], `the first line is a comment so it never runs.`, { prompt: `type what shows up (one line per line)` }),
  term(`fix the typo so it shows ~nice~`, { starter: `consol.log("nice")`, expect: [`nice`], solution: `console.log("nice")`, hints: [`check how console is spelled.`] }),
  blocks(`build the line that shows ~ready~`, [`console.log`, `(`, `"ready"`, `)`, `;`], { decoys: [`print`, `'`], explain: `console.log, brackets, text in quotes, then a semicolon.` }),
  mc(`what does // do at the start of a line?`, `makes it a comment the computer ignores`, [`makes the line run twice`, `shows the line in the output`, `deletes the line`], `// turns the rest of the line into a note.`),
  term(`write a 2 line program. first line a comment, second line shows ~unit 1 done~`, {
    expect: [`unit 1 done`],
    rawRules: [{ test: /\/\/.+/, msg: `add a comment line starting with //` }],
    solution: `// finished!\nconsole.log("unit 1 done")`,
    hints: [`// your note\nconsole.log("unit 1 done")`],
    lines: 4,
  }),
  say([`that's unit 1 done. you went from "what's a computer" to writing and fixing real code.`, `next up: numbers and math.`], { mood: 'excited' }),
]);

export const unit1 = {
  id: 'u1',
  title: 'Unit 1',
  subtitle: 'Meet your computer',
  color: '#63e6be',
  dark: '#2fb88f',
  icon: 'computer',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9],
};
