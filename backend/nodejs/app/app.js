const readline = require('readline');

const r1 = readline.createInterface({
  input: process.stdin,   // fixed typo: "intput" → "input"
  output: process.stdout
});

r1.question("Please enter your name: ", (name) => {
  console.log("You entered: " + name);
  r1.close(); // moved inside the callback block and fixed semicolon
});

r1.on('close', () => {
  console.log(10+67+9+32+56);
  process.exit(0);
});

const readline=required('readline');

const  r2 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
