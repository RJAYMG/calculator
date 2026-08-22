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
    let justCalculated = false;

    // operate function
    function operate(a, operator, b) {
        if (operator === "+") {
            return add(a, b);
        }
        else if (operator === "-") {
            return sub(a, b);
        }
        else if (operator === "×") {
            return mult(a, b);
        }
        else if (operator === "÷") {
            if (b == 0) {
                return "Cannot divide by zero";
            }
            else {
                return div(a, b);
            }
        }
    }

    // display
    const display = document.querySelector("#display");
    function insertToDisplay (value) {
        display.value += value;
    }
    function clearDisplay () {
        display.value = "";
    }
    function clearVar() {
        firstNum = 0; secondNum = 0; firstNumStr = ""; secondNumStr = ""; operator = ""; isFirstNum = true; justCalculated = false;
    }
    // event listener
    const parent = document.querySelector(".container");

    parent.addEventListener("click", (event) => {
        const numberButton = event.target.closest(".number");
        const operatorButton = event.target.closest(".operator");
        const resultButton = event.target.closest(".result");
        const clearButton = event.target.closest(".clear");

        // check if numberButton was pressed and just calculated
        // if not then continue with normal updating
        if (numberButton && justCalculated) {
            clearDisplay();
            clearVar();
            firstNumStr += numberButton.textContent.trim();
            insertToDisplay(numberButton.textContent.trim());
            justCalculated = false;
        }
        else if (numberButton && isFirstNum) {
            firstNumStr += numberButton.textContent.trim();
            insertToDisplay(numberButton.textContent.trim());
        }
        else if (numberButton && !(isFirstNum)) {
            secondNumStr += numberButton.textContent.trim();
            insertToDisplay(numberButton.textContent.trim());
        }
        
        // store and display operator.
        // convert firstNumStr to firstNum
        // check if justCalculated to reset to a new expression after pressing a number
        // check if secondNumStr has been moved to secondNum
        if (operatorButton && justCalculated) {
            insertToDisplay(operatorButton.textContent.trim());
            operator = operatorButton.textContent.trim();
            isFirstNum = false;
            justCalculated = false;
        }
        else if (operatorButton && secondNumStr === "" && operator === "") {
            insertToDisplay(operatorButton.textContent.trim());
            operator = operatorButton.textContent.trim();
            firstNum = Number(firstNumStr);
            isFirstNum = false;
            justCalculated = false;
        }
        else if (operatorButton && !(secondNumStr === "")) {
            insertToDisplay(operatorButton.textContent.trim())
            secondNum = Number(secondNumStr);
            firstNum = operate(firstNum, operator, secondNum);
            operator = operatorButton.textContent.trim();
            secondNumStr = "";
            isFirstNum = false;
        }
        
        // aftere pressing result we should store the result in the firstNum so it can be reused to evaluate another expression
        if (resultButton && (secondNumStr === "")) {
            clearDisplay();
            insertToDisplay("Expression not valid yo.");
            justCalculated = true;
        }
        else if (resultButton && !(secondNumStr === "")){
            console.log(firstNum, firstNumStr, operator, secondNum, secondNumStr);
            secondNum = Number(secondNumStr);
            console.log(operate(firstNum, operator, secondNum));
            firstNum = operate(firstNum, operator, secondNum);
            firstNumStr = String(firstNum);
            secondNumStr = "";
            justCalculated = true;
            clearDisplay();
            insertToDisplay(firstNum);
        }
        
        // clear the display input and reset the variables
        if (clearButton) {
            clearDisplay();
            clearVar();
        }
    })