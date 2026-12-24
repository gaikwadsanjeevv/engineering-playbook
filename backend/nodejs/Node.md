REPL in Node.  
<img width="1011" height="425" alt="image" src="https://github.com/user-attachments/assets/420b4a68-972e-476e-9cae-01481fc8c6b4" />  
to enter REPL we type node in cmd/vs code terminal if we have installed node js. we can run javascript logics outside browsers and can exit by Ctrl c / .exit.  
- underscore stores the result of previous expression.
<img width="1102" height="292" alt="image" src="https://github.com/user-attachments/assets/e69b9b71-f59e-4605-977a-834b55103273" />  
- we dont have any built in function in node js to read inputs from terminal we use the modules given by node.
- we need 'readline' module to import a module we can use 'require' and we pass inside it like a string as below.
require('readline') //this will return an object so lets store it in a variable.
  const readline = require('readline'); //this readline module provides an interface to read inputs from terminal.
  after that we will create the interface we have method createInterface and have 2 inputs as below.
  let r1 be the interface and question is a method.  

  ```nodejs
  const readline = require('readline');
 const r1=  readline.createInterface({
  intput: process.stdin,
  output: process.stdout
  });
  r1.question("Please enter your name: ", (name) =>
  {console.log("You entered: "+name)};
  r1.close();
  })
  r1.on('close', () =>{console.log("Interface closed");
  process.exit(0);
  })  //on method listens to the event to when an event stops we can provoke for any next required activity or event. basically () => is a call back function.  

  ```

So basically first the interface event hapenned and then it got closed and i listen to the event by on method and and executed logic. It is used to ask the user for input via the command line .question() is a method provided by the readline.Interface class in Node.js.
  Because .question() is asynchronous — it doesn't return the input immediately.  

Instead, it:  

Displays the prompt: "Please enter your name: "    

Waits for the user to type something and press Enter    

Then calls the callback function with the input value

To read and write files node js provides some API. we havde a module called as file system - 'fs'

code to read the file.
```nodejs
const readline = require('readline');
const fs = require('fs');  //first thing to do to start with file system

let textIn = fs.readFileSync('./Files/input.txt', 'utf-8');
console.log(textIn)
```
Use Sync when:  
The word "Sync" means the code will block further execution until the file is completely read.  
You need to read a file before anything else runs.  
You're writing simple scripts or command-line tools.  
Blocking is acceptable (like in startup logic or configuration files). 

#### When to use fs.reaFile (asynchronous)  
```nodejs
fs.readFile('./Files/input.txt', 'utf-8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

```
 Use Async when:  
You're building a web server, API, or performance-sensitive app.  
You don’t want to block the event loop (i.e., while file is reading, other tasks can continue).  
You're dealing with multiple files or large files.  

 3. Why specify 'utf-8'?  
'utf-8' tells Node.js to read the file as a string (text), not as a binary buffer. 
Without 'utf-8', Node returns a Buffer (raw binary data), which looks like gibberish if printed.
utf-8 is Default & most common (multilingual support)
ascii does only basic english only.

- JavaScript is single threaded read code and execute line by line which is Sync it might effect the application so we have asyncronous also.
- how to write to a file.
let content = 'Data read fron input.txt: ${textIn} \n Date created ${new Date()}'
fs.writeFileSync('./files/output.txt', content);


