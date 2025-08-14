// parent.js
// Goal: start a child process, send it some text to process, and keep doing other work meanwhile.

const { fork } = require("child_process");

console.log("Parent PID:", process.pid);

// Start the child process (runs child.js in a separate OS process)
const child = fork("./child.js");

// When the child sends us a message, print it
child.on("message", (msg) => {
    const min = 1;
    const max = 50;

    console.log(`Child PID (${msg.pid}) processed range`, `[${min}...${max}]`);

    let oddcount = 0;
    let count = 0
    let oddSum = 0;
    let odd = [];
    for (let i = min; i <= max; i++) {
        if (i % 2 == 1) {
            count+=1;
            odd.push(i);
        }
    }

    for (let j = min; j <= max; j++) {
        if (j % 2 == 1) {
            oddcount += j;
        }
        oddSum = oddcount;
    }
    console.log(`Odd numbers: `,odd.join(", "))
    console.log(`Count :`,count, ` | `, `Sum :`,oddSum);
});

// If the child exits, let's know how it finished
child.on("exit", (code) => {
    console.log("Child exited with code: ", code);
});

// Send some text to the child to "process"
child.send("hello, world");

// meanwhile, the parent keeps doing other work (showing they don't block each other)
let ticks = 0;
const timer = setInterval(() => {
    ticks++;
    console.log("Parent still responsive...", ticks);
    if (ticks === 5) clearInterval(timer);
}, 300);