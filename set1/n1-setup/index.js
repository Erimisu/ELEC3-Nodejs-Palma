//Name: ERICKA JOY C. PALMA
//Section: IV-BSIT B
//Activity: N1 - Project Setup and Package Management
//Date: November 2026

// Import the Lodash package: variable name | package importer | package
const _ = require("lodash");

//Store the student's name
const studentName = "ERICKA JOY C. PALMA";

//Display a welcome message
console.log("===========================================");
console.log("            NODE.JS SET 1 - N1");
console.log("===========================================");
console.log(`HI! My name is ${studentName}`);
console.log("My Node.js project is successfully running!");

// Use Lodash to format a message

//Use Lodash
const message = _.startCase("project setup completed");
console.log(message);
console.log("==========================================");



//startCase() is a Lodash function that converts text into title-style words.