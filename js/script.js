// Store calculation history
let calculationHistory = [];

// Save a calculation to history
function saveHistory(first, operator, second, answer) {
    const record = {
        id: Date.now(),
        first: first,
        operator: operator,
        second: second,
        answer: answer,
        date: new Date().toLocaleString()
    };

    calculationHistory.push(record);
}
const form = document.getElementById("calculator");
const result = document.getElementById("result");

const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const operatorInput = document.getElementById("operator");

// Display messages
function showMessage(message, isError = false) {
    result.textContent = message;
    result.classList.toggle("error", isError);
}

// Handle form submission
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const first = firstInput.value;
    const second = secondInput.value;
    const operator = operatorInput.value;

    // Validate empty inputs
    if (first === "" || second === "") {
        showMessage("Please enter both numbers.", true);
        return;
    }

    // Validate operator
    if (operator === "") {
        showMessage("Please select an operator.", true);
        return;
    }

    // Convert inputs to numbers
    const a = Number(first);
    const b = Number(second);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        showMessage("Please enter valid numbers.", true);
        return;
    }

    let answer;

    // Perform calculation
    if (operator === "+") {
        answer = a + b;
    } else if (operator === "-") {
        answer = a - b;
    } else if (operator === "*") {
        answer = a * b;
    } else if (operator === "/") {
        if (b === 0) {
            showMessage("Cannot divide by zero.", true);
            return;
        }
        answer = a / b;
    } else if (operator === "%") {
        if (b === 0) {
            showMessage("Cannot divide by zero.", true);
            return;
        }
        answer = a % b;
    } else if (operator === "^") {
        answer = a ** b;
    } else {
        showMessage("Invalid operator.", true);
        return;
    }

    // Validate result
    if (!Number.isFinite(answer)) {
        showMessage("Invalid calculation result.", true);
        return;
    }

    // Round result
    const rounded = Number(answer.toPrecision(12));

    // Display result
    showMessage("Result: " + rounded);
});
// Clear result when inputs change
firstInput.addEventListener("input", function () {
    showMessage("");
});

secondInput.addEventListener("input", function () {
    showMessage("");
});

// Clear result when operator changes
operatorInput.addEventListener("change", function () {
    showMessage("");
});

// Clear result when form resets
form.addEventListener("reset", function () {
    showMessage("");
});
feat: add grade history section