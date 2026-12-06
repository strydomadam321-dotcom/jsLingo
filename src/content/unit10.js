import { blocks, bug, fix, lesson, mc, predict, say, term } from './dsl';

// UNIT 10: Waiting, promises and fetch.
// All of this runs in the fake terminal on a fake clock: a 2 second timer finishes at once, and fetch talks to a
// pretend server at https://api.jslingo.dev (see runner.js), so every answer is the same and nothing needs internet.
// Pictures (visual:) show what the terminal cannot: time passing, the waiting room, promise states, requests.

const OUT = { prompt: `type what shows up in the output` };
const LINES = { prompt: `type what shows up (one line per line)` };
const AI_OUT = { prompt: `an ai wrote this. what does it print?`, title: `ai-wrote-this.js` };

const WAIT = `function wait(ms, value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), ms))\n}`;
const A = `https://api.jslingo.dev`;

const l1 = lesson('u10l1', 'Waiting', 'code that does not stand still', [
  say([`so far every line finished before the next one started. but some things take time: a timer, a download, a server answering.`, `if the program froze until they were done, the whole app would hang. so javascript does not wait. it leaves a reminder and carries on.`], { mood: 'idle' }),
  say([`~setTimeout~ takes a function and a number of milliseconds (1000 ms is one second). it means: run this function later.`, `think of ordering a pizza. you order, you do other things, and when it arrives you eat.`], {
    mood: 'think',
    demo: { code: `console.log("start")\nsetTimeout(() => {\n  console.log("later")\n}, 1000)\nconsole.log("end")`, out: [`start`, `end`, `later`] },
    visual: {
      kind: 'timeline',
      max: 1000,
      unit: 'ms',
      ticks: [0, 500, 1000],
      lanes: [
        {
          name: 'the program',
          events: [
            { at: 0, len: 30, text: 'print start' },
            { at: 40, len: 30, text: 'print end' },
          ],
        },
        {
          name: 'the timer',
          events: [
            { at: 80, len: 880, text: 'waiting', tone: 'yellow' },
            { at: 970, len: 30, text: 'print later', tone: 'cyan' },
          ],
        },
      ],
    },
  }),
  predict(`console.log("a")\nsetTimeout(() => console.log("b"), 1000)\nconsole.log("c")`, [`a`, `c`, `b`], `the timer function waits. the program carries on and prints c first.`, LINES),
  mc(`~setTimeout(fn, 1000)~ does what?`, `runs fn in about a second, and the program keeps going`, [`pauses the whole program for a second`, `runs fn a thousand times`, `runs fn right away`], `it only leaves a reminder. nothing stops.`),
  say([`timers run in order of time, not in order of lines.`], {
    mood: 'happy',
    visual: {
      kind: 'timeline',
      max: 2000,
      unit: 'ms',
      ticks: [0, 500, 1000, 2000],
      lanes: [
        {
          name: 'two timers',
          events: [
            { at: 0, len: 2000, text: 'slow (2000)', tone: 'yellow' },
            { at: 0, len: 500, text: 'fast (500)', tone: 'mint' },
          ],
        },
      ],
    },
  }),
  predict(`setTimeout(() => console.log("slow"), 2000)\nsetTimeout(() => console.log("fast"), 500)\nconsole.log("now")`, [`now`, `fast`, `slow`], `now runs at once. fast is due at 500, slow at 2000. the line order does not matter.`, LINES),
  predict(`setTimeout(() => console.log("zero"), 0)\nconsole.log("first")`, [`first`, `zero`], `even a wait of 0 runs only after the current code is finished.`, LINES),
  predict(`for (let i = 1; i <= 3; i++) {\n  setTimeout(() => console.log(i), i * 100)\n}\nconsole.log("go")`, [`go`, `1`, `2`, `3`], `go prints now. the timers are due at 100, 200 and 300.`, LINES),
  mc(`how many milliseconds are in 3 seconds?`, `3000`, [`30`, `300`, `30000`], `1000 ms is one second.`),
  term(`show ~ready~ now, and show ~done~ after one second (1000 ms)`, {
    expect: [`ready`, `done`],
    rules: [{ test: /setTimeout\s*\(/, msg: `use setTimeout(() => { ... }, 1000)` }],
    solution: `console.log("ready")\nsetTimeout(() => {\n  console.log("done")\n}, 1000)`,
    hints: [`console.log("ready"), then setTimeout(() => console.log("done"), 1000)`],
    lines: 6,
  }),
  fix(`it should show ~hi~ after half a second, but it is wrong. fix it`, `setTimeout(console.log("hi"), 500)`, {
    expect: [`hi`],
    rules: [{ test: /=>|function/, msg: `hand over a function: () => console.log("hi")` }],
    solution: `setTimeout(() => console.log("hi"), 500)`,
    hints: [`setTimeout needs a function, not the result of calling one.`],
  }),
  bug(`~done~ should show after 2 seconds, but it shows at once. which line?`, [`setTimeout(`, `  console.log("done"),`, `  2000`, `)`], 1, `console.log("done") runs right there and hands its result over. wrap it in a function: () => console.log("done").`),
  blocks(`build a timer that shows ~hi~ after a second`, [`setTimeout(() => {`, `  console.log("hi")`, `}, 1000)`], { join: '\n', decoys: [`setTimeout(console.log("hi"), 1000)`, `}, "1000")`], explain: `a function in the first argument, the time in milliseconds last.` }),
]);

const LOOP = {
  kind: 'flow',
  nodes: [
    [
      { title: 'your code', sub: 'runs one line at a time', tone: 'mint' },
      { title: 'waiting room', sub: 'timers and downloads wait here', tone: 'yellow' },
    ],
    { title: 'the loop', sub: 'when your code is finished, it picks the next one that is ready', tone: 'cyan' },
  ],
  labels: ['when the code is done'],
};

const l2 = lesson('u10l2', 'The queue', 'who goes first', [
  say([`javascript only does one thing at a time, like one cook in a kitchen. so how does waiting work? with a waiting room.`], { mood: 'idle' }),
  say([`a timer does not run its function. it goes to the waiting room. only when your code is completely finished does the loop look in the waiting room and run whatever is ready.`], { mood: 'think', visual: LOOP }),
  say([`this is why a timer of 0 still goes last.`], {
    mood: 'happy',
    demo: { code: `setTimeout(() => console.log("timer"), 0)\nfor (let i = 0; i < 3; i++) {\n  console.log("loop " + i)\n}\nconsole.log("end of code")`, out: [`loop 0`, `loop 1`, `loop 2`, `end of code`, `timer`] },
  }),
  predict(`setTimeout(() => console.log("a"), 100)\nsetTimeout(() => console.log("b"), 100)\nconsole.log("c")`, [`c`, `a`, `b`], `c runs now. a and b are due at the same time, so the one written first goes first.`, LINES),
  predict(`setTimeout(() => {\n  console.log("one")\n  setTimeout(() => console.log("two"), 100)\n}, 100)\nsetTimeout(() => console.log("three"), 150)`, [`one`, `three`, `two`], `one runs at 100 and sets two for 200. three is due at 150, so it comes first.`, LINES),
  mc(`your code is stuck in a long loop and a timer is ready. when does the timer function run?`, `after the code is finished`, [`at once, it interrupts`, `never`, `before the loop`], `the loop only checks the waiting room when the code has finished.`),
  mc(`what lives in the waiting room?`, `timers and things that are still loading`, [`variables`, `finished functions`, `old output`], `anything that needs time waits there until it is ready.`, { visual: LOOP }),
  say([`~setInterval~ is a timer that repeats. ~clearInterval~ stops it. keep the id it gives you.`], {
    mood: 'excited',
    demo: { code: `let n = 0\nlet id = setInterval(() => {\n  n++\n  console.log("tick " + n)\n  if (n === 3) {\n    clearInterval(id)\n  }\n}, 1000)`, out: [`tick 1`, `tick 2`, `tick 3`] },
    visual: {
      kind: 'timeline',
      max: 3000,
      unit: 'ms',
      ticks: [0, 1000, 2000, 3000],
      lanes: [
        {
          name: 'setInterval every 1000',
          events: [
            { at: 1000, text: 'tick 1', tone: 'mint' },
            { at: 2000, text: 'tick 2', tone: 'mint' },
            { at: 3000, text: 'tick 3, then clear', tone: 'red' },
          ],
        },
      ],
    },
  }),
  predict(`let n = 10\nlet id = setInterval(() => {\n  n = n - 5\n  console.log(n)\n  if (n <= 0) {\n    clearInterval(id)\n  }\n}, 100)`, [`5`, `0`], `10 minus 5 is 5, then 0. at 0 the interval is cleared.`, LINES),
  mc(`what happens if you never call ~clearInterval~?`, `it keeps repeating forever`, [`it stops by itself after 10 times`, `it runs once`, `it crashes the phone`], `an interval repeats until you stop it. always keep the id.`),
  term(`use ~setInterval~ every ~500~ ms to show ~tick~. after the third tick, stop it with ~clearInterval~`, {
    expect: [`tick`, `tick`, `tick`],
    rules: [{ test: /setInterval\s*\(/, msg: `use setInterval(() => { ... }, 500)` }, { test: /clearInterval\s*\(/, msg: `stop it with clearInterval(id)` }],
    solution: `let n = 0\nlet id = setInterval(() => {\n  n++\n  console.log("tick")\n  if (n === 3) {\n    clearInterval(id)\n  }\n}, 500)`,
    hints: [`count the ticks with a variable. when it reaches 3, call clearInterval(id).`],
    lines: 10,
  }),
  term(`write three timers so the screen shows ~one~, ~two~, ~three~ in that order. but write the ~three~ timer first in the code (300 ms), then ~two~ (200 ms), then ~one~ (100 ms)`, {
    expect: [`one`, `two`, `three`],
    rules: [{ test: /setTimeout[\s\S]*setTimeout[\s\S]*setTimeout/, msg: `use three setTimeout calls.` }],
    solution: `setTimeout(() => console.log("three"), 300)\nsetTimeout(() => console.log("two"), 200)\nsetTimeout(() => console.log("one"), 100)`,
    hints: [`the time decides the order, not the line. 100 is first, 300 is last.`],
    lines: 6,
  }),
  fix(`this interval never stops. make it show ~tick 1~ and ~tick 2~ and then stop`, `let n = 0\nlet id = setInterval(() => {\n  n++\n  console.log("tick " + n)\n}, 500)`, {
    expect: [`tick 1`, `tick 2`],
    rules: [{ test: /clearInterval\s*\(/, msg: `stop it with clearInterval(id) once n reaches 2.` }],
    solution: `let n = 0\nlet id = setInterval(() => {\n  n++\n  console.log("tick " + n)\n  if (n === 2) {\n    clearInterval(id)\n  }\n}, 500)`,
    hints: [`inside the function: if (n === 2) { clearInterval(id) }`],
  }),
]);

const PYRAMID = {
  kind: 'cards',
  items: [
    { title: 'the pyramid', text: 'each step waits inside the one before. the code drifts to the right.', code: 'step1(() => {\n  step2(() => {\n    step3(() => {\n      ...\n    })\n  })\n})', tone: 'red' },
  ],
};

const l3 = lesson('u10l3', 'Callbacks', 'a function you hand over', [
  say([`a callback is a function you give to someone else to call later. you already did it: the function you gave to ~setTimeout~ was a callback.`], { mood: 'idle' }),
  say([`you can build your own. this function loads a user slowly, then calls the callback you gave it with the result.`], {
    mood: 'think',
    demo: { code: `function loadUser(id, done) {\n  setTimeout(() => {\n    done({ id: id, name: "Ann" })\n  }, 500)\n}\nloadUser(1, (user) => {\n  console.log("got " + user.name)\n})\nconsole.log("asked")`, out: [`asked`, `got Ann`] },
  }),
  predict(`function load(done) {\n  setTimeout(() => done(5), 100)\n}\nload((n) => console.log(n * 2))\nconsole.log("sent")`, [`sent`, `10`], `the callback waits for the timer. sent prints first.`, LINES),
  mc(`what is a callback?`, `a function handed over to be called later`, [`a function that calls itself`, `a kind of loop`, `a promise`], `you pass it in, and someone else decides when to run it.`),
  say([`the trouble starts when each step needs the one before it. the code nests deeper and deeper.`], {
    mood: 'happy',
    demo: { code: `function wait(ms, fn) {\n  setTimeout(fn, ms)\n}\nwait(100, () => {\n  console.log("step 1")\n  wait(100, () => {\n    console.log("step 2")\n    wait(100, () => {\n      console.log("step 3")\n    })\n  })\n})`, out: [`step 1`, `step 2`, `step 3`] },
    visual: PYRAMID,
  }),
  mc(`why do people dislike nested callbacks?`, `they drift to the right and are hard to read and to handle errors in`, [`they are slower`, `they do not work`, `they use more memory`], `three steps are fine. ten steps in a pyramid are a nightmare.`, { visual: PYRAMID }),
  predict(`function wait(ms, fn) {\n  setTimeout(fn, ms)\n}\nwait(200, () => {\n  console.log("a")\n  wait(100, () => console.log("b"))\n})\nwait(250, () => console.log("c"))`, [`a`, `c`, `b`], `a runs at 200 and sets b for 300. c is due at 250, so it goes before b.`, LINES),
  term(`write ~wait(ms, done)~ that calls ~done~ after ~ms~ milliseconds. then use it to show ~ok~ after 500 ms`, {
    expect: [`ok`],
    rules: [{ test: /function\s+wait\s*\(\s*ms\s*,\s*done\s*\)/, msg: `start with: function wait(ms, done) {` }],
    solution: `function wait(ms, done) {\n  setTimeout(done, ms)\n}\nwait(500, () => console.log("ok"))`,
    hints: [`setTimeout(done, ms) is enough. done is already a function.`],
    lines: 6,
  }),
  term(`write ~loadPrice(item, done)~. after 200 ms it calls ~done(5)~. then call it with ~"pen"~ and show ~price 5~ in the callback`, {
    expect: [`price 5`],
    rules: [{ test: /function\s+loadPrice\s*\(\s*item\s*,\s*done\s*\)/, msg: `start with: function loadPrice(item, done) {` }],
    solution: `function loadPrice(item, done) {\n  setTimeout(() => done(5), 200)\n}\nloadPrice("pen", (p) => console.log("price " + p))`,
    hints: [`setTimeout(() => done(5), 200) inside the function.`],
    lines: 7,
  }),
  fix(`~then do this~ never shows, because the function forgot to call its callback. fix it so it shows ~loaded~ then ~then do this~`, `function load(done) {\n  setTimeout(() => {\n    console.log("loaded")\n  }, 100)\n}\nload(() => console.log("then do this"))`, {
    expect: [`loaded`, `then do this`],
    solution: `function load(done) {\n  setTimeout(() => {\n    console.log("loaded")\n    done()\n  }, 100)\n}\nload(() => console.log("then do this"))`,
    hints: [`call done() after the log, inside the timer.`],
  }),
  bug(`~done~ gets ~null~ even though the data is set later. which line is wrong?`, [`function load(done) {`, `  let data = null`, `  setTimeout(() => {`, `    data = 5`, `  }, 100)`, `  done(data)`, `}`], 5, `done(data) runs right away, before the timer has set the data. it belongs inside the timer.`),
  predict(`function load(done) {\n  let data = null\n  setTimeout(() => {\n    data = 5\n  }, 100)\n  done(data)\n}\nload((d) => console.log(d))`, `null`, `the callback ran before the timer, so data was still null.`, OUT),
  say([`next up: promises. same idea, much flatter code.`], { mood: 'excited' }),
]);

const STATES = {
  kind: 'flow',
  nodes: [
    { title: 'pending', sub: 'still waiting', tone: 'yellow' },
    [
      { title: 'fulfilled', sub: 'it worked, here is the value', tone: 'mint' },
      { title: 'rejected', sub: 'it failed, here is the error', tone: 'red' },
    ],
  ],
  labels: ['one of two things happens, once'],
};

const HANDLERS = {
  kind: 'cards',
  items: [
    { title: '.then(fn)', text: 'runs when it worked, and gets the value', tone: 'mint' },
    { title: '.catch(fn)', text: 'runs when it failed, and gets the error', tone: 'red' },
    { title: '.finally(fn)', text: 'runs either way, for cleanup', tone: 'cyan' },
  ],
};

const l4 = lesson('u10l4', 'Promises', 'a ticket for a value that comes later', [
  say([`a promise is like the buzzer a restaurant gives you. the food is not ready, but you hold something that stands for it. when it buzzes, you collect.`], { mood: 'idle' }),
  say([`a promise is always in one of three states, and it only changes once.`], { mood: 'think', visual: STATES }),
  say([`you make one with ~new Promise~. you get ~resolve~ to say it worked, and ~reject~ to say it failed. then ~.then~ collects the value.`], {
    mood: 'happy',
    demo: { code: `let p = new Promise((resolve) => {\n  setTimeout(() => resolve("pizza"), 500)\n})\np.then((food) => {\n  console.log("got " + food)\n})\nconsole.log("waiting")`, out: [`waiting`, `got pizza`] },
  }),
  predict(`let p = new Promise((resolve) => resolve(5))\np.then((n) => console.log(n * 2))\nconsole.log("sync")`, [`sync`, `10`], `even a promise that is ready at once delivers its value only after the current code is finished.`, LINES),
  mc(`a promise that has not finished yet is...`, `pending`, [`rejected`, `fulfilled`, `broken`], `pending means still waiting.`, { visual: STATES }),
  mc(`a promise was fulfilled with 5. can it later be rejected?`, `no, it settles once and stays`, [`yes, any time`, `yes, after a second`, `only with catch`], `a settled promise never changes again.`),
  say([`~.catch~ handles a rejection. ~.finally~ always runs.`], {
    mood: 'think',
    visual: HANDLERS,
    demo: { code: `let p = new Promise((resolve, reject) => {\n  reject(new Error("no pizza"))\n})\np.catch((e) => console.log("failed: " + e.message))\n  .finally(() => console.log("done"))`, out: [`failed: no pizza`, `done`] },
  }),
  predict(`new Promise((resolve) => resolve("ok"))\n  .then((v) => console.log(v))\n  .catch(() => console.log("bad"))\n  .finally(() => console.log("end"))`, [`ok`, `end`], `it worked, so catch is skipped. finally runs anyway.`, LINES),
  predict(`new Promise((resolve, reject) => reject("x"))\n  .then(() => console.log("ok"))\n  .catch(() => console.log("bad"))\n  .finally(() => console.log("end"))`, [`bad`, `end`], `it failed, so then is skipped and catch runs.`, LINES),
  say([`a very handy move: wrap a timer in a promise. then anything can wait with it.`], {
    mood: 'excited',
    demo: { code: `function wait(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms))\n}\nlet p = wait(1000)\nconsole.log(p)\np.then(() => console.log("a second passed"))`, out: [`Promise { <pending> }`, `a second passed`] },
  }),
  term(`write ~wait(ms)~ that returns a promise which resolves after ~ms~. then show ~done~ after ~wait(300)~ using ~.then~`, {
    expect: [`done`],
    rules: [{ test: /function\s+wait\s*\(\s*ms\s*\)/, msg: `start with: function wait(ms) {` }, { test: /new\s+Promise/, msg: `return a new Promise` }, { test: /\.then\s*\(/, msg: `collect it with .then(...)` }],
    solution: `function wait(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms))\n}\nwait(300).then(() => console.log("done"))`,
    hints: [`return new Promise((resolve) => setTimeout(resolve, ms))`],
    lines: 6,
  }),
  term(`make a promise that rejects with ~new Error("nope")~, and use ~.catch~ to show the error message`, {
    expect: [`nope`],
    rules: [{ test: /new\s+Promise/, msg: `use new Promise(...)` }, { test: /\.catch\s*\(/, msg: `handle it with .catch(...)` }],
    solution: `new Promise((resolve, reject) => {\n  reject(new Error("nope"))\n}).catch((e) => console.log(e.message))`,
    hints: [`new Promise((resolve, reject) => { reject(new Error("nope")) })`],
    lines: 6,
  }),
  fix(`~done~ never shows. the promise never finishes. fix it`, `let p = new Promise((resolve) => {\n  setTimeout(() => {}, 100)\n})\np.then(() => console.log("done"))`, {
    expect: [`done`],
    rules: [{ test: /resolve\s*\(/, msg: `call resolve() when the work is finished.` }],
    solution: `let p = new Promise((resolve) => {\n  setTimeout(() => resolve(), 100)\n})\np.then(() => console.log("done"))`,
    hints: [`inside the timer, call resolve().`],
  }),
  bug(`~then~ prints ~undefined~ but should print 5. which line?`, [`let p = new Promise((resolve) => {`, `  resolve()`, `})`, `p.then((v) => console.log(v))`], 1, `resolve() with nothing in the brackets hands over undefined. resolve(5) hands over 5.`),
]);

const CHAIN = {
  kind: 'flow',
  nodes: [
    { title: 'Promise.resolve(2)', sub: 'starts with 2', tone: 'gray' },
    { title: '.then(n => n * 10)', sub: 'gets 2, gives 20', tone: 'mint' },
    { title: '.then(n => n + 1)', sub: 'gets 20, gives 21', tone: 'mint' },
    { title: '.then(n => print n)', sub: 'gets 21', tone: 'cyan' },
  ],
  labels: ['2', '20', '21'],
};

const SKIP = {
  kind: 'flow',
  nodes: [
    { title: '.then(() => throw)', sub: 'it throws an error', tone: 'red' },
    { title: '.then(...)', sub: 'skipped', tone: 'gray', dashed: true },
    { title: '.catch(e => ...)', sub: 'runs, gets the error', tone: 'yellow' },
    { title: '.then(...)', sub: 'runs again, the chain is fine', tone: 'mint' },
  ],
  labels: ['error', 'error', 'handled'],
};

const l5 = lesson('u10l5', 'Chaining', 'one step feeds the next', [
  say([`every ~.then~ gives back a new promise, so you can chain them like an assembly line. what one step returns, the next step receives.`], { mood: 'idle', visual: CHAIN }),
  predict(`Promise.resolve(2)\n  .then((n) => n * 10)\n  .then((n) => n + 1)\n  .then((n) => console.log(n))`, `21`, `2 times 10 is 20, plus 1 is 21.`, OUT),
  predict(`Promise.resolve("a")\n  .then((s) => s + "b")\n  .then((s) => s + "c")\n  .then((s) => console.log(s))`, `abc`, `each step adds a letter to what it received.`, OUT),
  say([`if a step returns a promise, the chain waits for it. so waiting steps line up flat, instead of the pyramid from before.`], {
    mood: 'think',
    demo: { code: `${WAIT}\nwait(100)\n  .then(() => {\n    console.log("step 1")\n    return wait(100)\n  })\n  .then(() => {\n    console.log("step 2")\n    return wait(100)\n  })\n  .then(() => console.log("step 3"))`, out: [`step 1`, `step 2`, `step 3`] },
  }),
  say([`errors travel down the chain and skip everything until a ~catch~. after the catch the chain carries on.`], {
    mood: 'happy',
    visual: SKIP,
    demo: { code: `Promise.resolve(1)\n  .then((n) => {\n    throw new Error("boom")\n  })\n  .then(() => console.log("skipped"))\n  .catch((e) => console.log("caught " + e.message))\n  .then(() => console.log("carries on"))`, out: [`caught boom`, `carries on`] },
  }),
  predict(`Promise.resolve(5)\n  .then((n) => {\n    if (n > 3) {\n      throw new Error("too big")\n    }\n    return n\n  })\n  .then((n) => console.log("value " + n))\n  .catch((e) => console.log(e.message))`, `too big`, `the throw skips the second then and lands in catch.`, OUT),
  predict(`Promise.resolve(1)\n  .then((n) => {\n    n + 1\n  })\n  .then((n) => console.log(n))`, `undefined`, `the first step has no return, so the next step receives undefined.`, OUT),
  mc(`what becomes the input of the next ~.then~?`, `whatever the previous step returned`, [`the original value`, `always undefined`, `the error`], `that is why a forgotten return breaks the chain.`),
  mc(`a ~.then~ in the middle throws an error. what runs next?`, `the next .catch`, [`the next .then`, `nothing, the program stops`, `the first .then again`], `errors skip down to the nearest catch.`, { visual: SKIP }),
  term(`start with ~Promise.resolve(3)~. chain a step that doubles it, a step that adds 1, and a step that shows the result (it should be ~7~)`, {
    expect: [`7`],
    rules: [{ test: /Promise\.resolve\(\s*3\s*\)/, msg: `start with Promise.resolve(3)` }, { test: /(\.then[\s\S]*){3}/, msg: `chain three .then steps.` }],
    solution: `Promise.resolve(3)\n  .then((n) => n * 2)\n  .then((n) => n + 1)\n  .then((n) => console.log(n))`,
    hints: [`3 * 2 is 6, plus 1 is 7. each step returns the new number.`],
    lines: 6,
  }),
  term(`using ~wait~, chain three steps that show ~one~, ~two~ and ~three~. start with ~wait(100)~, and return another ~wait(100)~ from the first two steps so the chain waits`, {
    starter: `${WAIT}\n`,
    expect: [`one`, `two`, `three`],
    rules: [{ test: /(\.then[\s\S]*){3}/, msg: `chain three .then steps.` }, { test: /return\s+wait\s*\(/, msg: `return a wait from a step so the chain waits for it.` }],
    solution: `${WAIT}\nwait(100)\n  .then(() => {\n    console.log("one")\n    return wait(100)\n  })\n  .then(() => {\n    console.log("two")\n    return wait(100)\n  })\n  .then(() => console.log("three"))`,
    hints: [`.then(() => { console.log("one"); return wait(100) }) and so on.`],
    lines: 14,
  }),
  fix(`it shows ~undefined~. fix it so it shows ~6~`, `Promise.resolve(3)\n  .then((n) => {\n    n * 2\n  })\n  .then((n) => console.log(n))`, {
    expect: [`6`],
    solution: `Promise.resolve(3)\n  .then((n) => {\n    return n * 2\n  })\n  .then((n) => console.log(n))`,
    hints: [`a function with curly brackets needs an explicit return.`],
  }),
  bug(`this should show 6 but shows undefined. which line is the cause?`, [`Promise.resolve(3)`, `  .then((n) => { n * 2 })`, `  .then((n) => console.log(n))`], 1, `with curly brackets you must write return. without it nothing comes out.`),
]);

const AWAIT = {
  kind: 'flow',
  nodes: [
    { title: 'async function starts', sub: 'runs like normal code', tone: 'mint' },
    { title: 'await wait(500)', sub: 'pause only this function', tone: 'yellow' },
    { title: 'the rest of the program', sub: 'keeps running meanwhile', tone: 'cyan' },
    { title: 'back in the function', sub: 'carries on from the next line', tone: 'mint' },
  ],
  labels: ['', 'while it waits', 'when the promise is ready'],
};

const l6 = lesson('u10l6', 'async and await', 'waiting that reads like normal code', [
  say([`promise chains are flatter than pyramids, but there is an even nicer way. ~async~ and ~await~ let waiting code read from top to bottom, like the code you already know.`], { mood: 'idle' }),
  say([`~await~ in front of a promise means: wait here for the answer, then carry on. it only works inside a function marked ~async~.`], {
    mood: 'think',
    demo: { code: `${WAIT}\nasync function main() {\n  console.log("one")\n  await wait(500)\n  console.log("two")\n  await wait(500)\n  console.log("three")\n}\nmain()\nconsole.log("main started")`, out: [`one`, `main started`, `two`, `three`] },
  }),
  say([`notice ~main started~ comes before ~two~. await pauses only the function it is in. the rest of the program carries on.`], { mood: 'happy', visual: AWAIT }),
  predict(`${WAIT}\nasync function main() {\n  console.log("a")\n  await wait(100)\n  console.log("b")\n}\nmain()\nconsole.log("c")`, [`a`, `c`, `b`], `main runs until its first await and pauses. c prints. then main resumes with b.`, LINES),
  say([`an async function always gives back a promise. whatever it returns becomes the value. and ~await~ gives you that value directly, no ~.then~ needed.`], {
    mood: 'excited',
    demo: { code: `${WAIT}\nasync function five() {\n  await wait(100)\n  return 5\n}\nasync function main() {\n  let n = await five()\n  console.log(n + 1)\n}\nmain()`, out: [`6`] },
  }),
  predict(`async function five() {\n  return 5\n}\nfive().then((n) => console.log(n))\nconsole.log("after")`, [`after`, `5`], `an async function returns a promise, so the value arrives later.`, LINES),
  say([`try and catch from unit 8 work with await. a failed promise throws at the await line. this is why unit 8 mattered.`], {
    mood: 'think',
    demo: { code: `async function load() {\n  throw new Error("server down")\n}\nasync function main() {\n  try {\n    await load()\n  } catch (e) {\n    console.log("caught: " + e.message)\n  }\n}\nmain()`, out: [`caught: server down`] },
  }),
  predict(`async function main() {\n  try {\n    let n = await Promise.resolve(4)\n    console.log("n is " + n)\n    await Promise.reject(new Error("fail"))\n    console.log("not reached")\n  } catch (e) {\n    console.log(e.message)\n  }\n}\nmain()`, [`n is 4`, `fail`], `the first await works. the rejected promise throws at its line, so the next log is skipped.`, LINES),
  say([`in this terminal you can also use ~await~ right at the top, without wrapping it in a function. it is handy for trying things.`], {
    mood: 'happy',
    demo: { code: `${WAIT}\nconsole.log("hi")\nawait wait(500)\nconsole.log("a bit later")`, out: [`hi`, `a bit later`] },
  }),
  mc(`where can you use ~await~ inside a program?`, `inside a function marked async`, [`anywhere, with no setup`, `only inside loops`, `only at the end`], `the async keyword marks a function that is allowed to pause.`),
  mc(`an async function returns...`, `a promise`, [`the value directly`, `undefined`, `a number`], `even if it just returns 5, the caller gets a promise of 5.`),
  term(`write an ~async~ function ~greet()~ that waits 500 ms (use ~wait~) and then shows ~hello~. call it`, {
    starter: `${WAIT}\n`,
    expect: [`hello`],
    rules: [{ test: /async\s+function\s+greet\s*\(\s*\)/, msg: `start with: async function greet() {` }, { test: /await\s+wait\(/, msg: `pause with await wait(500)` }],
    solution: `${WAIT}\nasync function greet() {\n  await wait(500)\n  console.log("hello")\n}\ngreet()`,
    hints: [`await wait(500), then console.log("hello"), then call greet().`],
    lines: 10,
  }),
  fix(`it should show ~end~ first, then ~done waiting~. you forgot a word. fix it`, `${WAIT}\nasync function main() {\n  wait(500)\n  console.log("done waiting")\n}\nmain()\nconsole.log("end")`, {
    expect: [`end`, `done waiting`],
    rules: [{ test: /await\s+wait\(/, msg: `put await in front of wait(500)` }],
    solution: `${WAIT}\nasync function main() {\n  await wait(500)\n  console.log("done waiting")\n}\nmain()\nconsole.log("end")`,
    hints: [`without await the function never pauses, it just carries straight on.`],
  }),
  predict(`${WAIT}\nasync function getNum() {\n  await wait(100)\n  return 5\n}\nasync function main() {\n  let n = getNum()\n  console.log(typeof n)\n}\nmain()`, `object`, `an ai forgot await, so n is the promise itself. a promise is an object, not a number.`, AI_OUT),
  fix(`the ai forgot a word, so ~n + 1~ is nonsense. fix it so it shows ~6~`, `${WAIT}\nasync function getNum() {\n  await wait(100)\n  return 5\n}\nasync function main() {\n  let n = getNum()\n  console.log(n + 1)\n}\nmain()`, {
    title: `ai-wrote-this.js`,
    expect: [`6`],
    rules: [{ test: /await\s+getNum\(/, msg: `put await in front of getNum()` }],
    solution: `${WAIT}\nasync function getNum() {\n  await wait(100)\n  return 5\n}\nasync function main() {\n  let n = await getNum()\n  console.log(n + 1)\n}\nmain()`,
    hints: [`let n = await getNum()`],
  }),
]);

const SEQ_VS_ALL = {
  kind: 'timeline',
  max: 3000,
  unit: 'ms',
  ticks: [0, 1000, 2000, 3000],
  lanes: [
    {
      name: 'one by one (3 awaits in a row)',
      events: [
        { at: 0, len: 1000, text: 'job a', tone: 'yellow' },
        { at: 1000, len: 1000, text: 'job b', tone: 'yellow' },
        { at: 2000, len: 1000, text: 'job c', tone: 'yellow' },
      ],
    },
    {
      name: 'together (Promise.all)',
      events: [
        { at: 0, len: 1000, text: 'job a', tone: 'mint' },
        { at: 0, len: 1000, text: 'job b', tone: 'mint' },
        { at: 0, len: 1000, text: 'job c', tone: 'mint' },
      ],
    },
  ],
};

const l7 = lesson('u10l7', 'Many at once', 'start them together', [
  say([`three jobs that take a second each. do them one after another and it takes three seconds. start them all at once and it takes one. a kitchen with three ovens beats a kitchen with one.`], { mood: 'idle', visual: SEQ_VS_ALL }),
  say([`~Promise.all~ takes a list of promises, and gives back one promise. it finishes when all of them are done, with the results in the same order as the list.`], {
    mood: 'think',
    demo: { code: `${WAIT}\nasync function main() {\n  let results = await Promise.all([wait(300, "a"), wait(100, "b"), wait(200, "c")])\n  console.log(results)\n}\nmain()`, out: [`[ 'a', 'b', 'c' ]`] },
  }),
  mc(`~Promise.all~ finishes when...`, `every promise in the list is done`, [`the first one is done`, `the last one starts`, `one second has passed`], `it waits for all of them.`),
  predict(`${WAIT}\nasync function main() {\n  let r = await Promise.all([wait(500, "x"), wait(100, "y")])\n  console.log(r[0] + r[1])\n}\nmain()`, `xy`, `y finishes first, but the results keep the order of the list: x then y.`, OUT),
  say([`~Promise.race~ also takes a list, but it finishes as soon as the first one is done.`], {
    mood: 'happy',
    demo: { code: `${WAIT}\nasync function main() {\n  let winner = await Promise.race([wait(500, "slow"), wait(100, "fast")])\n  console.log(winner)\n}\nmain()`, out: [`fast`] },
  }),
  predict(`${WAIT}\nasync function main() {\n  let w = await Promise.race([wait(300, "a"), wait(200, "b"), wait(400, "c")])\n  console.log(w)\n}\nmain()`, `b`, `b is due at 200, the earliest.`, OUT),
  say([`one thing to see: starting a promise and awaiting it are two different moments. start both first, then await, and they run together.`], { mood: 'excited' }),
  predict(`${WAIT}\nasync function main() {\n  let a = wait(300, "slow")\n  let b = wait(100, "fast")\n  console.log(await a)\n  console.log(await b)\n}\nmain()`, [`slow`, `fast`], `both timers start at once, but they are awaited in order, so slow prints first.`, LINES),
  predict(`${WAIT}\nasync function main() {\n  try {\n    await Promise.all([wait(100, "ok"), Promise.reject(new Error("one failed"))])\n    console.log("all done")\n  } catch (e) {\n    console.log(e.message)\n  }\n}\nmain()`, `one failed`, `if any promise in Promise.all fails, the whole thing fails.`, OUT),
  mc(`3 jobs take 1 second each. how long does ~Promise.all~ take for them?`, `about 1 second`, [`3 seconds`, `0 seconds`, `1 minute`], `they all run at the same time, so it takes as long as the slowest one.`, { visual: SEQ_VS_ALL }),
  term(`use ~Promise.all~ to start ~wait(300, "a")~, ~wait(100, "b")~ and ~wait(200, "c")~ together and show the results joined with nothing in between (it should show ~abc~)`, {
    starter: `${WAIT}\n`,
    expect: [`abc`],
    rules: [{ test: /Promise\.all\(/, msg: `use Promise.all([...])` }, { test: /await/, msg: `await the result.` }],
    solution: `${WAIT}\nlet r = await Promise.all([wait(300, "a"), wait(100, "b"), wait(200, "c")])\nconsole.log(r.join(""))`,
    hints: [`let r = await Promise.all([...]), then r.join("")`],
    lines: 8,
  }),
  term(`use ~Promise.race~ with ~wait(500, "slow")~ and ~wait(100, "fast")~ and show the winner`, {
    starter: `${WAIT}\n`,
    expect: [`fast`],
    rules: [{ test: /Promise\.race\(/, msg: `use Promise.race([...])` }],
    solution: `${WAIT}\nlet w = await Promise.race([wait(500, "slow"), wait(100, "fast")])\nconsole.log(w)`,
    hints: [`let w = await Promise.race([...])`],
    lines: 8,
  }),
  predict(`${WAIT}\nasync function main() {\n  let ids = [1, 2, 3]\n  ids.forEach(async (id) => {\n    await wait(100)\n    console.log("done " + id)\n  })\n  console.log("all finished")\n}\nmain()`, [`all finished`, `done 1`, `done 2`, `done 3`], `forEach does not wait for the async functions inside it. all finished prints first, which is wrong.`, AI_OUT),
  fix(`the ai says all finished too early. use a ~for~ loop so it waits. it should show ~done 1~, ~done 2~, ~done 3~ and then ~all finished~`, `${WAIT}\nasync function main() {\n  let ids = [1, 2, 3]\n  ids.forEach(async (id) => {\n    await wait(100)\n    console.log("done " + id)\n  })\n  console.log("all finished")\n}\nmain()`, {
    title: `ai-wrote-this.js`,
    expect: [`done 1`, `done 2`, `done 3`, `all finished`],
    rules: [{ test: /for\s*\(\s*(const|let)\s+\w+\s+of\s+ids\s*\)/, msg: `loop with: for (const id of ids) {` }],
    solution: `${WAIT}\nasync function main() {\n  let ids = [1, 2, 3]\n  for (const id of ids) {\n    await wait(100)\n    console.log("done " + id)\n  }\n  console.log("all finished")\n}\nmain()`,
    hints: [`a for...of loop inside an async function does wait at each await.`],
  }),
]);

const REQUEST = {
  kind: 'flow',
  nodes: [
    { title: 'your app', sub: 'await fetch("/users/1")', tone: 'mint' },
    { title: 'the server', sub: 'finds user 1', tone: 'cyan' },
    { title: 'your app', sub: 'gets 200 + the user as json text', tone: 'mint' },
    { title: 'await res.json()', sub: 'turns the text into an object', tone: 'yellow' },
  ],
  labels: ['request', 'response', 'read the body'],
};

const l8 = lesson('u10l8', 'Fetch', 'ask a server for data', [
  say([`time for the real thing. apps get their data by asking a server. the tool is ~fetch~. it takes a web address, sends a request, and gives back a promise of the answer.`, `in this app, fetch talks to a pretend server at ~https://api.jslingo.dev~. it works offline and always gives the same answers. a real server works exactly the same way.`], { mood: 'idle' }),
  say([`the answer comes in two steps. first the response arrives. then ~res.json()~ reads its body, which is text, and turns it into an object. that is a second promise, so a second ~await~.`], { mood: 'think', visual: REQUEST }),
  say([`the first request. a weather report.`], {
    mood: 'happy',
    demo: { code: `async function main() {\n  let res = await fetch("${A}/weather")\n  let data = await res.json()\n  console.log(data.city + ": " + data.temp)\n  console.log(data)\n}\nmain()`, out: [`Rome: 21`, `{ city: 'Rome', temp: 21, sunny: true }`] },
  }),
  mc(`why does fetch need two ~await~ steps?`, `first the response arrives, then its body is read`, [`it is a bug`, `one is for the server and one for the phone`, `the second is optional`], `res.json() takes time too, so it is a promise as well.`, { visual: REQUEST }),
  mc(`what does ~fetch(url)~ give back right away?`, `a promise of the response`, [`the data`, `a number`, `the web page`], `the answer comes later, so you get a promise now.`),
  predict(`let res = await fetch("${A}/joke")\nlet data = await res.json()\nconsole.log(data.setup)\nconsole.log(data.punchline)`, [`why was the function sad?`, `it had no return`], `the pretend server answers with a joke object. read the fields like any object.`, LINES),
  predict(`let res = await fetch("${A}/users")\nlet users = await res.json()\nconsole.log(users.length)\nconsole.log(users[0].name)`, [`3`, `Ann`], `the server sends an array of three users. everything you know about arrays works on it.`, LINES),
  say([`the three users on the pretend server are Ann (20), Bo (15) and Cy (31). a single one lives at its own address, like ~/users/2~.`], { mood: 'think' }),
  predict(`let res = await fetch("${A}/users/2")\nlet user = await res.json()\nconsole.log(user.name + " is " + user.age)`, `Bo is 15`, `the address ends in 2, so the server sends user 2.`, OUT),
  predict(`let res = await fetch("${A}/users")\nlet users = await res.json()\nconsole.log(users.filter((u) => u.age >= 18).map((u) => u.name))`, `[ 'Ann', 'Cy' ]`, `data from a server is just arrays and objects. filter and map from unit 6 work as usual.`, OUT),
  term(`fetch ~${A}/joke~, read it as json and show the ~setup~ and then the ~punchline~`, {
    expect: [`why was the function sad?`, `it had no return`],
    rules: [{ test: /await\s+fetch\(/, msg: `ask with: await fetch("...")` }, { test: /\.json\(\s*\)/, msg: `read the body with res.json()` }],
    solution: `let res = await fetch("${A}/joke")\nlet data = await res.json()\nconsole.log(data.setup)\nconsole.log(data.punchline)`,
    hints: [`let res = await fetch(url), then let data = await res.json()`],
    lines: 7,
  }),
  term(`fetch ~${A}/users/3~ and show the name of that user`, {
    expect: [`Cy`],
    rules: [{ test: /await\s+fetch\(/, msg: `ask with: await fetch("...")` }],
    solution: `let res = await fetch("${A}/users/3")\nlet user = await res.json()\nconsole.log(user.name)`,
    hints: [`the address is ${A}/users/3`],
    lines: 6,
  }),
  term(`fetch ~${A}/users~ and show every name on its own line`, {
    expect: [`Ann`, `Bo`, `Cy`],
    rules: [{ test: /await\s+fetch\(/, msg: `ask with: await fetch("...")` }, { test: /for\s*\(|forEach|map/, msg: `loop over the users.` }],
    solution: `let res = await fetch("${A}/users")\nlet users = await res.json()\nfor (const u of users) {\n  console.log(u.name)\n}`,
    hints: [`for (const u of users) { console.log(u.name) }`],
    lines: 8,
  }),
  fix(`~city~ shows ~undefined~ because a step is missing. fix it so it shows ~Rome~`, `let res = await fetch("${A}/weather")\nlet data = res.json()\nconsole.log(data.city)`, {
    expect: [`Rome`],
    rules: [{ test: /await\s+res\.json\(/, msg: `res.json() is a promise too. await it.` }],
    solution: `let res = await fetch("${A}/weather")\nlet data = await res.json()\nconsole.log(data.city)`,
    hints: [`let data = await res.json()`],
  }),
  bug(`this never gets the user's name. which line is wrong?`, [`let res = await fetch("${A}/users/1")`, `let user = await res`, `console.log(user.name)`], 1, `the body has to be read with res.json(). await res alone is just the response, not the data.`),
]);

const STATUS = {
  kind: 'cards',
  items: [
    { title: '200 ok', text: 'it worked, here is what you asked for', tone: 'mint' },
    { title: '201 created', text: 'it worked, and a new thing was made', tone: 'mint' },
    { title: '404 not found', text: 'the server is fine, but there is nothing at that address', tone: 'yellow' },
    { title: '500 server error', text: 'the server broke while trying', tone: 'red' },
  ],
};

const TWO_FAILS = {
  kind: 'cards',
  items: [
    { title: 'the server says no', text: 'a 404 or a 500. fetch still works, so no error is thrown. check res.ok.', code: 'res.ok is false', tone: 'yellow' },
    { title: 'no connection at all', text: 'no internet, or a wrong address. fetch rejects, so catch it.', code: 'fetch throws a TypeError', tone: 'red' },
  ],
};

const GETJSON = `async function getJson(url) {\n  let res = await fetch(url)\n  if (!res.ok) {\n    throw new Error("request failed: " + res.status)\n  }\n  return res.json()\n}`;

const l9 = lesson('u10l9', 'When fetch fails', 'two very different kinds of failure', [
  say([`things go wrong. and there are two quite different ways, which beginners mix up all the time.`], { mood: 'idle', visual: TWO_FAILS }),
  say([`every response has a ~status~, a number that tells you how it went, and ~ok~, which is true for any 2xx number.`], { mood: 'think', visual: STATUS }),
  say([`asking for a user that does not exist is a 404. fetch does not throw. it hands you a normal response with a bad status.`], {
    mood: 'happy',
    demo: { code: `let res = await fetch("${A}/users/99")\nconsole.log(res.status)\nconsole.log(res.ok)`, out: [`404`, `false`] },
  }),
  predict(`let res = await fetch("${A}/broken")\nconsole.log(res.status)\nconsole.log(res.ok)`, [`500`, `false`], `the pretend server's /broken address always answers 500, a server error.`, LINES),
  predict(`let res = await fetch("${A}/users/1")\nconsole.log(res.status)\nconsole.log(res.ok)`, [`200`, `true`], `user 1 exists, so it is a normal 200.`, LINES),
  mc(`the server answers 404. does ~fetch~ throw an error?`, `no, you get a response with ok set to false`, [`yes, always`, `only on mobile`, `only for 500`], `fetch only throws when the request itself cannot be made. a 404 still counts as an answer.`),
  say([`the other failure: no connection at all, or an address that goes nowhere. then fetch itself fails, and you catch it.`], {
    mood: 'think',
    demo: { code: `try {\n  await fetch("https://nowhere.example/data")\n} catch (e) {\n  console.log("no connection: " + e.name)\n}`, out: [`no connection: TypeError`] },
  }),
  mc(`the internet is off. what happens to ~fetch~?`, `it rejects, and you can catch it`, [`it returns status 404`, `it waits forever quietly`, `it returns an empty object`], `no answer at all is a failure of the request itself, so the promise rejects.`),
  say([`a tidy pattern: one small helper that does the fetch, checks ok, and throws on a bad answer. every other function can then use it with a single try and catch.`], { mood: 'excited', demo: { code: `${GETJSON}\ntry {\n  let u = await getJson("${A}/users/99")\n  console.log(u.name)\n} catch (e) {\n  console.log(e.message)\n}`, out: [`request failed: 404`] } }),
  predict(`${GETJSON}\ntry {\n  let u = await getJson("${A}/users/2")\n  console.log(u.name)\n} catch (e) {\n  console.log(e.message)\n}`, `Bo`, `user 2 exists, so no error is thrown.`, OUT),
  predict(`${GETJSON}\ntry {\n  await getJson("${A}/broken")\n  console.log("fine")\n} catch (e) {\n  console.log(e.message)\n}`, `request failed: 500`, `the helper throws for any bad status, and the catch shows its message.`, OUT),
  term(`write the helper ~getJson(url)~: fetch it, throw ~new Error("request failed: " + res.status)~ if ~res.ok~ is false, else return the json. then show the ~name~ of ~${A}/users/1~`, {
    expect: [`Ann`],
    rules: [{ test: /async\s+function\s+getJson\s*\(\s*url\s*\)/, msg: `start with: async function getJson(url) {` }, { test: /res\.ok/, msg: `check res.ok` }],
    solution: `${GETJSON}\nlet u = await getJson("${A}/users/1")\nconsole.log(u.name)`,
    hints: [`if (!res.ok) { throw new Error("request failed: " + res.status) }`],
    lines: 14,
  }),
  term(`use ~getJson~ to ask for ~${A}/users/99~ inside a ~try~. show ~not found~ when it fails`, {
    starter: `${GETJSON}\n`,
    expect: [`not found`],
    rules: [{ test: /try\s*\{/, msg: `use try and catch.` }, { test: /catch\s*(\(\s*\w*\s*\))?\s*\{/, msg: `add: catch (e) {` }],
    solution: `${GETJSON}\ntry {\n  await getJson("${A}/users/99")\n} catch (e) {\n  console.log("not found")\n}`,
    hints: [`try { await getJson(...) } catch (e) { console.log("not found") }`],
    lines: 16,
  }),
  term(`show ~loading~, then the name of user ~2~ (use ~getJson~), then ~done~. the ~done~ must always show, even if the request fails, so use ~finally~`, {
    starter: `${GETJSON}\n`,
    expect: [`loading`, `Bo`, `done`],
    rules: [{ test: /finally\s*\{/, msg: `end with finally { ... }` }],
    solution: `${GETJSON}\nconsole.log("loading")\ntry {\n  let u = await getJson("${A}/users/2")\n  console.log(u.name)\n} catch (e) {\n  console.log(e.message)\n} finally {\n  console.log("done")\n}`,
    hints: [`console.log("loading") first, then try { ... } catch (e) { ... } finally { console.log("done") }`],
    lines: 20,
  }),
  predict(`async function getName(id) {\n  let res = await fetch("${A}/users/" + id)\n  let data = await res.json()\n  return data.name\n}\nconsole.log(await getName(99))`, `undefined`, `an ai wrote this. it never checks res.ok, so the 404 error body has no name and the result is undefined, with no warning.`, AI_OUT),
  fix(`the ai's ~getName~ hides a 404. make it throw, so the catch shows ~request failed: 404~`, `async function getName(id) {\n  let res = await fetch("${A}/users/" + id)\n  let data = await res.json()\n  return data.name\n}\ntry {\n  console.log(await getName(99))\n} catch (e) {\n  console.log(e.message)\n}`, {
    title: `ai-wrote-this.js`,
    expect: [`request failed: 404`],
    rules: [{ test: /res\.ok/, msg: `check res.ok before reading the data.` }],
    solution: `async function getName(id) {\n  let res = await fetch("${A}/users/" + id)\n  if (!res.ok) {\n    throw new Error("request failed: " + res.status)\n  }\n  let data = await res.json()\n  return data.name\n}\ntry {\n  console.log(await getName(99))\n} catch (e) {\n  console.log(e.message)\n}`,
    hints: [`add if (!res.ok) { throw new Error("request failed: " + res.status) } after the fetch.`],
  }),
]);

const POST_FLOW = {
  kind: 'flow',
  nodes: [
    { title: 'your app', sub: 'POST /users with a body', lines: ['{ "name": "Dee", "age": 22 }'], tone: 'mint' },
    { title: 'the server', sub: 'saves it and gives it an id', tone: 'cyan' },
    { title: 'your app', sub: '201 created, and the new user', lines: ['{ id: 4, name: "Dee", age: 22 }'], tone: 'mint' },
  ],
  labels: ['request', 'response'],
};

const POST_PARTS = {
  kind: 'cards',
  items: [
    { title: 'method', text: 'what you want to do. GET reads, POST sends something new.', code: 'method: "POST"', tone: 'cyan' },
    { title: 'headers', text: 'a note about the body, so the server knows how to read it.', code: 'headers: { "Content-Type": "application/json" }', tone: 'cyan' },
    { title: 'body', text: 'the data itself, as text.', code: 'body: JSON.stringify({ name: "Dee" })', tone: 'mint' },
  ],
};

const l10 = lesson('u10l10', 'Sending data', 'post it to the server', [
  say([`so far you only asked questions. to send something to a server, like a new account or a new message, you make a ~POST~ request with a body.`], { mood: 'idle', visual: POST_FLOW }),
  say([`a body has to be plain text. objects must be turned into text first with ~JSON.stringify~, and back with ~JSON.parse~. that text format is called json, and it looks almost like the objects you know.`], {
    mood: 'think',
    demo: { code: `let user = { name: "Dee", age: 22 }\nlet text = JSON.stringify(user)\nconsole.log(text)\nconsole.log(typeof text)\nlet back = JSON.parse(text)\nconsole.log(back.name)`, out: [`{"name":"Dee","age":22}`, `string`, `Dee`] },
  }),
  predict(`console.log(JSON.stringify({ a: 1, b: [1, 2] }))`, `{"a":1,"b":[1,2]}`, `stringify writes everything as text, with double quotes around the keys and no spaces.`, OUT),
  predict(`let obj = JSON.parse('{"score": 7}')\nconsole.log(obj.score + 1)`, `8`, `parse turns the text back into an object, so score is the number 7.`, OUT),
  say([`and a bad piece of json text throws, like in unit 8. so wrap parse in a try when the text comes from outside.`], { mood: 'happy' }),
  predict(`try {\n  JSON.parse("{name: Dee}")\n} catch (e) {\n  console.log(e.name)\n}`, `SyntaxError`, `json needs double quotes around the keys. this text is not valid json.`, OUT),
  say([`a post request has three extra parts.`], { mood: 'think', visual: POST_PARTS }),
  say([`the pretend server accepts a new user and gives it the next id.`], {
    mood: 'excited',
    demo: { code: `let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Dee", age: 22 })\n})\nconsole.log(res.status)\nlet user = await res.json()\nconsole.log(user)`, out: [`201`, `{ id: 4, name: 'Dee', age: 22 }`] },
  }),
  predict(`let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Eli", age: 40 })\n})\nlet user = await res.json()\nconsole.log(user.name + " #" + user.id)`, `Eli #4`, `the server adds an id of 4 to the user you sent.`, OUT),
  mc(`what does status ~201~ mean?`, `created, a new thing was made`, [`not found`, `server error`, `nothing happened`], `201 is the special success for "I made it".`),
  mc(`why do you wrap the body in ~JSON.stringify~?`, `a body has to be text`, [`to make it faster`, `to hide it`, `it is optional`], `objects cannot travel as they are. text can.`),
  mc(`what is the ~Content-Type~ header for?`, `it tells the server the body is json`, [`it sets the colour`, `it names the file`, `it speeds up the request`], `without it, the server does not know how to read the body.`),
  term(`send a ~POST~ to ~${A}/users~ with the body ~{ name: "Dee", age: 22 }~ (as json) and show the ~id~ the server gives back`, {
    expect: [`4`],
    rules: [{ test: /method\s*:\s*["']POST["']/, msg: `set method: "POST"` }, { test: /JSON\.stringify\(/, msg: `turn the body into text with JSON.stringify(...)` }],
    solution: `let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Dee", age: 22 })\n})\nlet user = await res.json()\nconsole.log(user.id)`,
    hints: [`fetch(url, { method: "POST", headers: ..., body: JSON.stringify(...) })`],
    lines: 12,
  }),
  term(`write ~addUser(name, age)~ that posts a new user and returns the user the server sends back. show ~(await addUser("Fay", 30)).name~`, {
    expect: [`Fay`],
    rules: [{ test: /async\s+function\s+addUser\s*\(\s*name\s*,\s*age\s*\)/, msg: `start with: async function addUser(name, age) {` }, { test: /JSON\.stringify\(/, msg: `turn the body into text with JSON.stringify(...)` }],
    solution: `async function addUser(name, age) {\n  let res = await fetch("${A}/users", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ name: name, age: age })\n  })\n  return res.json()\n}\nconsole.log((await addUser("Fay", 30)).name)`,
    hints: [`copy the post from before, but use the name and age parameters in the body.`],
    lines: 14,
  }),
  predict(`let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: { name: "Gus" }\n})\nconsole.log(res.status)`, `400`, `an ai wrote this. the body is an object, not text, so the server cannot read it and answers 400, bad request.`, AI_OUT),
  fix(`the ai's post fails with a ~400~. fix it so it shows ~201~`, `let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: { name: "Gus" }\n})\nconsole.log(res.status)`, {
    title: `ai-wrote-this.js`,
    expect: [`201`],
    rules: [{ test: /JSON\.stringify\(/, msg: `the body must be text: JSON.stringify({ ... })` }],
    solution: `let res = await fetch("${A}/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Gus" })\n})\nconsole.log(res.status)`,
    hints: [`body: JSON.stringify({ name: "Gus" })`],
  }),
  say([`one honest note. this pretend server forgets everything. if you post a user and then ask for the list, you still get the original three. a real server would remember.`], { mood: 'happy' }),
]);

const D1 = `const API = "${A}"\n${GETJSON}`;
const D2 = `${D1}\nasync function adults() {\n  let users = await getJson(API + "/users")\n  return users.filter((u) => u.age >= 18).map((u) => u.name)\n}`;
const D3 = `${D2}\nasync function board(base) {\n  let results = await Promise.all([getJson(base + "/weather"), getJson(base + "/users")])\n  let weather = results[0]\n  let users = results[1]\n  return weather.city + " " + weather.temp + ", users: " + users.length\n}`;
const D4 = `${D3}\nasync function safeBoard(base) {\n  try {\n    return await board(base)\n  } catch (e) {\n    return "offline"\n  }\n}`;

const l11 = lesson('u10l11', 'Mini project: dashboard', 'weather and users in one go', [
  say([`mini project. a small dashboard that pulls weather and users from the server, loads both at the same time, and shows ~offline~ instead of crashing when something goes wrong.`, `everything from this unit in one place: fetch, async, await, Promise.all, try and catch.`], { mood: 'excited' }),
  term(`write the helper ~getJson(url)~ (throw ~new Error("request failed: " + res.status)~ when ~res.ok~ is false). the address is saved in ~API~. show the ~city~ of ~API + "/weather"~`, {
    starter: `const API = "${A}"\n`,
    expect: [`Rome`],
    rules: [{ test: /async\s+function\s+getJson\s*\(\s*url\s*\)/, msg: `add: async function getJson(url) {` }, { test: /res\.ok/, msg: `check res.ok` }],
    solution: `${D1}\nlet w = await getJson(API + "/weather")\nconsole.log(w.city)`,
    hints: [`fetch, check res.ok, then return res.json().`],
    lines: 14,
  }),
  term(`add ~adults()~: an async function that gets the users with ~getJson~ and returns the names of everyone aged ~18~ or more. show ~await adults()~`, {
    starter: `${D1}\n`,
    expect: [`[ 'Ann', 'Cy' ]`],
    rules: [{ test: /async\s+function\s+adults\s*\(\s*\)/, msg: `add: async function adults() {` }, { test: /\.filter\(/, msg: `keep the adults with filter.` }],
    solution: `${D2}\nconsole.log(await adults())`,
    hints: [`users.filter((u) => u.age >= 18).map((u) => u.name)`],
    lines: 20,
  }),
  term(`add ~board(base)~. it loads ~base + "/weather"~ and ~base + "/users"~ at the same time with ~Promise.all~, and returns a text like ~Rome 21, users: 3~. show ~await board(API)~`, {
    starter: `${D2}\n`,
    expect: [`Rome 21, users: 3`],
    rules: [{ test: /async\s+function\s+board\s*\(\s*base\s*\)/, msg: `add: async function board(base) {` }, { test: /Promise\.all\(/, msg: `load both together with Promise.all([...])` }],
    solution: `${D3}\nconsole.log(await board(API))`,
    hints: [`let results = await Promise.all([getJson(...), getJson(...)]) then results[0] and results[1].`],
    lines: 26,
  }),
  term(`add ~safeBoard(base)~ that returns ~await board(base)~ but returns ~"offline"~ if anything fails. show ~await safeBoard(API)~ and then ~await safeBoard("https://nowhere.example")~`, {
    starter: `${D3}\n`,
    expect: [`Rome 21, users: 3`, `offline`],
    rules: [{ test: /async\s+function\s+safeBoard\s*\(\s*base\s*\)/, msg: `add: async function safeBoard(base) {` }, { test: /try\s*\{/, msg: `use try and catch.` }],
    solution: `${D4}\nconsole.log(await safeBoard(API))\nconsole.log(await safeBoard("https://nowhere.example"))`,
    hints: [`try { return await board(base) } catch (e) { return "offline" }`],
    lines: 34,
  }),
  predict(`${D4}\nconsole.log(await safeBoard(API + "/nothing"))`, `offline`, `the address does not exist, so getJson throws a 404. the catch turns that into offline.`, LINES),
  say([`done. you can now read the data of the world: ask, wait, check, handle failure. every app you use does this many times a minute.`], { mood: 'happy' }),
]);

const l12 = lesson('u10l12', 'Checkpoint', 'waiting, promises and fetch', [
  say([`last stretch. a mix of timers, promises, async and fetch.`], { mood: 'excited' }),
  predict(`setTimeout(() => console.log("b"), 200)\nsetTimeout(() => console.log("a"), 100)\nconsole.log("c")`, [`c`, `a`, `b`], `c now, then by time: a at 100, b at 200.`, LINES),
  predict(`Promise.resolve(4)\n  .then((n) => n * n)\n  .then((n) => console.log(n))`, `16`, `4 times 4 is 16, passed to the next step.`, OUT),
  predict(`${WAIT}\nasync function main() {\n  console.log("x")\n  await wait(50)\n  console.log("y")\n}\nmain()\nconsole.log("z")`, [`x`, `z`, `y`], `main pauses at the await, so z comes before y.`, LINES),
  mc(`~fetch~ gets a 404 back. what happens?`, `no error is thrown, res.ok is false`, [`fetch throws a TypeError`, `the program stops`, `it retries by itself`], `a 404 is still an answer. check res.ok yourself.`),
  mc(`which one starts three jobs at the same time and waits for all?`, `Promise.all`, [`Promise.race`, `three awaits in a row`, `setInterval`], `Promise.all takes the list and finishes when every job is done.`, { mono: true }),
  bug(`this should show the name but shows undefined. which line is wrong?`, [`async function main() {`, `  let res = await fetch("${A}/users/1")`, `  let user = res.json()`, `  console.log(user.name)`, `}`], 2, `res.json() is a promise. without await, user is the promise, not the data.`),
  term(`write ~async function getName(id)~ that fetches ~${A}/users/~ plus the id, and returns the ~name~. show ~await getName(2)~`, {
    expect: [`Bo`],
    rules: [{ test: /async\s+function\s+getName\s*\(\s*id\s*\)/, msg: `start with: async function getName(id) {` }, { test: /await\s+fetch\(/, msg: `ask with: await fetch(...)` }],
    solution: `async function getName(id) {\n  let res = await fetch("${A}/users/" + id)\n  let user = await res.json()\n  return user.name\n}\nconsole.log(await getName(2))`,
    hints: [`fetch("${A}/users/" + id), then await res.json()`],
    lines: 10,
  }),
  fix(`~finally~ should always show. fix it so the output is ~oops~ then ~done~`, `async function main() {\n  try {\n    await Promise.reject(new Error("x"))\n  } catch (e) {\n    console.log("oops")\n  }\n  console.log("done")\n}\nmain()`, {
    expect: [`oops`, `done`],
    solution: `async function main() {\n  try {\n    await Promise.reject(new Error("x"))\n  } catch (e) {\n    console.log("oops")\n  } finally {\n    console.log("done")\n  }\n}\nmain()`,
    hints: [`move the done log into a finally block.`],
    rules: [{ test: /finally\s*\{/, msg: `use a finally block.` }],
  }),
  say([`that's unit 10. you can now write real javascript: variables, logic, functions, arrays, objects, errors, classes and code that talks to servers.`, `one last test to go, then you build a whole thing from scratch.`], { mood: 'excited' }),
]);

export const unit10 = {
  id: 'u10',
  title: 'Unit 10',
  subtitle: 'Async and Fetch',
  color: '#8bd450',
  dark: '#5ea32a',
  icon: 'arrow',
  lessons: [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12],
};
