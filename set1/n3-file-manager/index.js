// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N3 - File Manager
// Date: NOVEMBER 2026

//Import two built-in nodejs modules
const fs = require("fs");
const path = require("path");

//'files' path
const filesDir = path.join(__dirname, "files"); //filesDir represents the files folder

// make sure 'files' existe
if (!fs.existsSync(filesDir)) { //checks if file folder exist
    fs.mkdirSync(filesDir); //if it doesn't exist? creates the folder
}

// helper function for file paths
function getFilePath(fileName) {
    return path.join(filesDir, fileName);
}

// 'create' command
function createFile(fileName, content) {
    const filePath = getFilePath(fileName);

    if (fs.existsSync(filePath)) {
        console.log(`Error: File "${fileName}" already exists.`);
        return;
    }

    fs.writeFileSync(filePath, content); //writes content to a file

    console.log(`File created: ${filePath}`);
}

// 'read' command
function readFile(fileName) {
    const filePath = getFilePath(fileName); //handles errors without program srash

    if (!fs.existsSync(filePath)) {
        console.log(`Error: File "${fileName}" does not exist.`);
        return;
    }

    const content = fs.readFileSync(filePath, "utf8"); //reads the contents of the file

    console.log(`\n--- ${fileName} ---`);
    console.log(content);
}

// 'update' command
function updateFile(fileName, content) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
        console.log(`Error: File "${fileName}" does not exist.`);
        return;
    }

    fs.appendFileSync(filePath, `\n${content}`);//adds new content to the end of the existing file

    console.log(`File updated: ${filePath}`);
}

// 'delete' command
function deleteFile(fileName) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) { //check if the files exists first
        console.log(`Error: File "${fileName}" does not exist.`);
        return;
    }

    fs.unlinkSync(filePath); //deletes the file

    console.log(`File deleted: ${filePath}`);
}

// 'list' command
function listFiles() {
    const files = fs.readdirSync(filesDir); //find files inside the files folder

    if (files.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("\n=== Files ===");

    files.forEach((fileName) => {
        const filePath = path.join(filesDir, fileName); //builds the complete path
        const extension = path.extname(filePath); //gets extension
        const baseName = path.basename(filePath); //gets file name
        const content = fs.readFileSync(filePath, "utf8"); //gets the contents

        console.log(`\nFull path: ${filePath}`);
        console.log(`File name: ${baseName}`);
        console.log(`Extension: ${extension}`);
        console.log(`Contents: ${content}`);
    });
}

/* LIST COMMANDS

fs.readdirSync() gets or finds files
path.join() builds complete path
path.basename() gets file name 'notes.txt'
path.extname() gets extension 'txt'
fs.readFileSync() get contents
*/

//Read the command-line arguments
const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv.slice(4).join(" ");

switch (command) {
    case "create":
        if (!fileName || !content) {
            console.log("Usage: node index.js create <filename> <content>");
            break;
        }

        createFile(fileName, content);
        break;

    case "read":
        if (!fileName) {
            console.log("Usage: node index.js read <filename>");
            break;
        }

        readFile(fileName);
        break;

    case "update":
        if (!fileName || !content) {
            console.log("Usage: node index.js update <filename> <content>");
            break;
        }

        updateFile(fileName, content);
        break;

    case "delete":
        if (!fileName) {
            console.log("Usage: node index.js delete <filename>");
            break;
        }

        deleteFile(fileName);
        break;

    case "list":
        listFiles();
        break;

    default:
        console.log("Unknown command.");
        console.log("Available commands: create, read, update, delete, list");
}


/*
process.argv - tell program what user want
fs - built-in nodejs module that allows program to do crud. perform file oper
path - built-in nodejs provide utils to work with files & directory. help locate files

writeFileSync() - writes content to the file. Create
appendFileSync() - adds new content to the end of an existing file. Update
*/