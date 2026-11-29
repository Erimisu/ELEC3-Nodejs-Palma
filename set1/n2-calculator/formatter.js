// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N2 - Modular Calculator
// Date: NOVEMBER 2026

// This file FORMATS a result for display (ex. 12 + 8 = 20)

function formatResult(operation, a, b, result) {
    let symbol;

    switch (operation) {
        case "add":
            symbol = "+";
            break;
        case "subtract":
            symbol = "-";
            break;
        case "multiply":
            symbol = "×";
            break;
        case "divide":
            symbol = "÷";
            break;
        case "average":
            symbol = "average of";
            break;
        default:
            symbol = "?";
    }

    if (operation === "average") {
        return `Average of ${a} and ${b} = ${result}`;
    }

    return `${a} ${symbol} ${b} = ${result}`;
}

module.exports = {
    formatResult
};