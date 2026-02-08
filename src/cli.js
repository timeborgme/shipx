// Import required modules
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Define variables
let shipXCode = '';
let currentLine = 0;
let linesRead = 0;

// Function to read and execute code line by line
function executeCode() {
  // Read the first line of code from the user's input
  rl.question(`Enter line ${currentLine + 1}: `, (line) => {
    shipXCode += line.trim() + '\n';

    // Check for exit command
    if (line.toLowerCase().includes('exit')) {
      // Save and test the code before exiting
      const lines = shipXCode.split('\n');
      linesRead++;
      executeCode();
    } else if (linesRead > 1) {
      // Split code into individual lines
      const lines = shipXCode.trim().split('\n');

      // Test each line
      for (let i = 0; i < lines.length; i++) {
        testLine(lines[i], `Test Case ${i + 2}`);
      }
    } else {
      console.log("Please enter more code.");
      executeCode();
    }

    // Exit the rl interface
    rl.close();
  });
}

// Function to provide debugging hints and suggestions
function debug(line) {
  // For demonstration purposes, this function will just print a hint
  console.log(`Hint: ${line.trim()}`);
}

// Function to automate testing of lines
function testLine(line, testCaseNumber) {
  // For demonstration purposes, this function will just print a message
  console.log(`Testing Line ${testCaseNumber}: ${line.trim()}`);

  // Simulate some code execution
  const result = eval(line.trim());
  if (result !== undefined) {
    console.log('Test passed!');
  } else {
    debug(line);
  }
}

// Main function to start the CLI
function main() {
  executeCode();
}

main();