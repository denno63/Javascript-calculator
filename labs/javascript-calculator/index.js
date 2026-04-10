/**
 * Simple Calculator with History Tracking
 */

// 1. Determine the Design: Track Operation History
const history = [];

function addToHistory(num1, num2, operator, result) {
    const calculationEntry = {
        operands: [num1, num2],
        operator: operator,
        result: result
    };
    history.push(calculationEntry);
}

// 2. Simple Operations
function add(a, b) {
    const result = a + b;
    addToHistory(a, b, '+', result);
    return result;
}

function subtract(a, b) {
    const result = a - b;
    addToHistory(a, b, '-', result);
    return result;
}

function multiply(a, b) {
    const result = a * b;
    addToHistory(a, b, '*', result);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        console.error("Error: Cannot divide by zero. Operation Not Recorded");
        return NaN;
    }
    const result = a / b;
    addToHistory(a, b, '/', result);
    return result;
}

// 3. Display History
function displayHistory() {
    console.log("\n--- history Log ---");

    if (history.length === 0) {
        console.log("history is empty.");
    } else {
          history.forEach((entry, index) => {
            const [n1, n2] = entry.operands;
            console.log(`${index + 1}: ${n1} ${entry.operator} ${n2} = ${entry.result}`);
        });
    }
    console.log("-------------------------------\n");
}

// 4. Test and Refine
// Running various test cases
add(69, 6);
subtract(10, 8);
multiply(3, 3);
divide(80, 0);
displayHistory();