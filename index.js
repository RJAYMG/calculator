    // operations

function sum(int1, int2) {
    return int1 + int2;
}
function sub(int1, int2) {
    return int1 - int2;
}
function mult(int1, int2) {
    return int1 * int2;
}
function div(int1, int2) {
    return int1 / int2;
}

function operate(firstNum, operator, secondNum) {
    if (operator == "+") {
        return firstNum + secondNum;
    }
    else if (operator == "-") {
        return firstNum - secondNum;
    }
    else if (operator == "x") {
        return firstNum * secondNum;
    }
    else if (operator == "÷") {
        return firstNum / secondNum;
    }
}
    // initial value

    operator = "";
    firstNum = 0;
    secondNum = 0;
    firstNumAppend = "";
    secondNumAppend = "";
    isFirstNumber = true;
    // get display

const display = document.getElementById("display");

function insert_val (input) {
    return display.value += input;
}
function clear_val () {
    return display.value = "";
}
    // get numbers and insert value

const parent = document.querySelector(".container");

parent.addEventListener("click", event => {
    const numberButton = event.target.closest(".number");
    const operatorButton = event.target.closest(".operator");
    const resultButton = event.target.closest(".result");
    const result = operate(firstNum, operator, secondNum);  

    if (numberButton && isFirstNumber) {
        insert_val(numberButton.textContent.trim());
        firstNumAppend += numberButton.textContent.trim();
    }
    else if (operatorButton) {
        insert_val(operatorButton.textContent.trim())
        operator = operatorButton.textContent.trim();
        isFirstNumber = false;
    }
    else if (numberButton && !isFirstNumber) {
        insert_val(numberButton.textContent.trim());
        secondNumAppend += numberButton.textContent.trim();
    }
    else if (resultButton) {
        clear_val();
        insert_val(result);
        secondNum = 0;
        operator = "";
        firstNumAppend = `${result}`;
        secondNumAppend = "";
        isFirstNumber = true;
    }
    firstNum = Number(firstNumAppend);
    secondNum = Number(secondNumAppend);
})
    // get result and output result

const result = document.getElementById("result");
    // clear display
const clearDisplay = document.getElementById("clear");

clearDisplay.addEventListener("click", (event) => {
    clear_val();
})