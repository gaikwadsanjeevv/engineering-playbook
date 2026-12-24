const readline = require('readline');
const fs = require('fs');

// Read the file
let textIn = fs.readFileSync('./file/input.txt', 'utf-8');
console.log(textIn);

// Write to another file using template literal
let content = `Data read from input.txt: ${textIn} \nDate created: ${new Date()}`;
fs.writeFileSync('./file/output.txt', content);
