// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N2 - Modular Calculator
// Date: NOVEMBER 2026

//Import modules
const os = require("os"); //built-in nodejs module that provides information about the os
const operations = require("./operations"); //gets everything from operations.js and access its functions
const { formatResult } = require("./formatter"); // gets the formatResult function from formatter.js

// Get command-line arguments
const operation = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

//Validate input
if (!operation || Number.isNaN(a) || Number.isNaN(b)) //this checks whether the user provided valid input. ex. node index.js add hello world and display correct usage
    {
    console.log("Usage: node index.js <operation> <number1> <number2>");
    console.log("Example: node index.js add 12 8");
    process.exit(1);
}

try {
    let result;
    
    switch (operation) {
        case "add":
            result = operations.add(a, b);
            break;

        case "subtract":
            result = operations.subtract(a, b);
            break;

        case "multiply":
            result = operations.multiply(a, b);
            break;

        case "divide":
            result = operations.divide(a, b);
            break;

        case "average":
            result = operations.average(a, b);
            break;

        default:
            console.log(`Unknown operation: ${operation}`);
            console.log("Available operations: add, subtract, multiply, divide, average");
            process.exit(1);
    }

    console.log(`Platform: ${os.platform()}`);
    console.log(formatResult(operation, a, b, result));

} catch (error) {
    console.log(`Error: ${error.message}`);
}

//catch (error) = handles error: if user input zero, the error gets caught here and display error message without crash.
// process.argv : node gives the program access to the command-line arguments