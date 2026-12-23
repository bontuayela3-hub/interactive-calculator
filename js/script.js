const form = document.getElementById("calculator");
const result = document.getElementById("result");

const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const operatorInput = document.getElementById("operator");


form.addEventListener("submit", function (event) {
    event.preventDefault();
});
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const first = firstInput.value;
    const second = secondInput.value;
    const operator = operatorInput.value;

    console.log(first, second, operator);
    if (first === "" || second === "") {
    result.textContent = "Please enter both numbers.";
    return;
}
});
if (operator === "") {
    result.textContent = "Please select an operator.";
    return;
}
const a = Number(first);
const b = Number(second);
let answer;
if (operator === "+") {
    answer = a + b;
}
else if (operator === "-") {
    answer = a - b;
}
else if (operator === "/") {
    answer = a / b;
}
else if (operator === "/") {
    if (b === 0) {
        result.textContent = "Cannot divide by zero.";
        return;
    }

    answer = a / b;
}
else if (operator === "%") {
    if (b === 0) {
        result.textContent = "Cannot divide by zero.";
        return;
    }

    answer = a % b;
}
else if (operator === "^") {
    answer = a ** b;
}
else {
    result.textContent = "Invalid operator.";
    return;
}

if (!Number.isFinite(answer)) {
    result.textContent = "Invalid calculation result.";
    return;
}

const rounded = Number(answer.toPrecision(12));
result.textContent = "Result: " + rounded;

function showMessage(message, isError = false) {
    result.textContent = message;
    result.classList.toggle("error", isError);
}
firstInput.addEventListener("input", function () {
    showMessage("");
});

secondInput.addEventListener("input", function () {
    showMessage("");
});
operatorInput.addEventListener("change", function () {
    showMessage("");
});
form.addEventListener("reset", function () {
    showMessage("");
});
if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage("Please enter valid numbers.", true);
    return;
}