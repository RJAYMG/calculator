// operations
function add (a, b) {
    return a + b;
}
function sub (a, b) {
    return a - b;
}
function mult (a, b) {
    return a * b;
}
function div (a, b) {
    // check if b==0 throw error
    return a / b;
}

// operation variables
let firstNum = 0;
let secondNum = 0;
let firstNumStr = "";
let secondNumStr = "";
let operator = "";
let isFirstNum = true;

// operate function
function operate(a, operator, b) {
    if (operator === "+") {
        return add(a, b);
    }
    else if (operator === "-") {
        return sub(a, b);
    }
    else if (operator === "x") {
        return mult(a, b);
    }
    else if (operator === "÷") {
        return div(a, b);
    }
}

// display
const display = document.querySelector("#display");
function insertToDisplay (value) {
    return display.value += value;
}
function clearDisplay () {
    return display.value = "";
}

// event listener
const parent = document.querySelector(".container");
parent.addEventListener("click", (event) => {
    const numberButton = event.target.closest(".number");
    const operatorButton = event.target.closest(".operator");
    const resultButton = event.target.closest(".result");
    const clearButton = event.target.closest(".clear");

    if (numberButton && isFirstNum) {
        firstNumStr += numberButton.textContent.trim();
        insertToDisplay(numberButton.textContent.trim());
    }
    else if (numberButton && !isFirstNum) {
        secondNumStr += numberButton.textContent.trim();
        insertToDisplay(numberButton.textContent.trim());
    }
    if (operatorButton) {
        isFirstNum = false;
        firstNum = Number(firstNumStr);
        operator = operatorButton.textContent.trim();
        insertToDisplay(operatorButton.textContent.trim());
    }
    if (resultButton) {
        clearDisplay();
        secondNum = Number(secondNumStr);
        insertToDisplay(operate(firstNum, operator, secondNum));
    }
    if (clearButton) {
        clearDisplay();
    }
})