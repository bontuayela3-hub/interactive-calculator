const form = document.getElementById("calculator");
const result = document.getElementById("result");

const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const operatorInput = document.getElementById("operator");


form.addEventListener("submit", function (event) {
    event.preventDefault();
});