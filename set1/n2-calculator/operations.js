// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N2 - Modular Calculator
// Date: NOVEMBER 2026

// This file CALCULATES add, subtract, multiply, divide, average
// used module.exports to make functions available sa ibang files.

//each functions receive two numbers and then returns a result.
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero.");//to avoid producing wrong result kapag dinivide sa 0
    }

    return a / b;
}

function average(a, b) {
    return (a + b) / 2;
}

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};