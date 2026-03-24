// History tracking
let history = [];

// Function to add a new entry to the history
function addToHistory(num1, num2, operation, result) {
    history.push({ num1, num2, operation, result });
}

// Arithmetic operations

// Addition
function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, 'addition', result);
    return result;
}

// Subtraction
function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, 'subtraction', result);
    return result;
}

// Multiplication
function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, 'multiplication', result);
    return result;
}

// Division
function divide(num1, num2) {
    if (num2 === 0) {
        return new Error("Cannot divide by zero");
    }
    const result = num1 / num2;
    addToHistory(num1, num2, 'division', result);
    return result;
}

// Get History
function getHistory() {
    return history;
}

// Clear History
function clearHistory() {
    history = [];
}

// Test
console.log(add(2, 3)); // 5
console.log(subtract(5, 3)); // 2
console.log(multiply(2, 3)); // 6
console.log(divide(6, 3)); // 2
console.log(getHistory()); // [{ num1: 2, num2: 3, operation: 'addition', result: 5 }, ...]
clearHistory();
console.log(getHistory()); // []