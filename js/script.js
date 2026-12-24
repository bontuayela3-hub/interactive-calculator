// Store calculation history
let calculationHistory = [];

// Save a calculation to history
// Save calculation to history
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

    localStorage.setItem(
        "calculationHistory",
        JSON.stringify(calculationHistory)
    );
}
// Display calculation history
function renderHistory() {
    historyList.innerHTML = "";

    calculationHistory.forEach(function (record) {
        const li = document.createElement("li");

        li.textContent =
            `${record.first} ${record.operator} ${record.second} = ${record.answer}`;

        historyList.appendChild(li);
    });
}
const form = document.getElementById("calculator");
const result = document.getElementById("result");

const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const operatorInput = document.getElementById("operator");
const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");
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

    
    // Save successful calculation
saveHistory(a, operator, b, rounded);

// Update history display
renderHistory();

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

// Display calculation history with individual delete buttons
function renderHistory() {
    historyList.innerHTML = "";

    if (calculationHistory.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.textContent = "No calculations yet.";
        emptyMessage.classList.add("empty-history");
        historyList.appendChild(emptyMessage);
        return;
    }

    calculationHistory.forEach(function (record) {
        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            `${record.first} ${record.operator} ${record.second} = ${record.answer} (${record.date})`;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-history");
        deleteButton.dataset.id = record.id;

        li.appendChild(details);
        li.appendChild(deleteButton);

        historyList.appendChild(li);
    });
}

// Restore calculation history after refreshing
function loadHistory() {
    const savedHistory = localStorage.getItem("calculationHistory");

    if (savedHistory) {
        try {
            const parsedHistory = JSON.parse(savedHistory);

            calculationHistory = Array.isArray(parsedHistory)
                ? parsedHistory
                : [];
        } catch (error) {
            calculationHistory = [];
        }
    }

    renderHistory();
}

// Save current history
function persistHistory() {
    localStorage.setItem(
        "calculationHistory",
        JSON.stringify(calculationHistory)
    );
}

// Clear all calculation history
function clearHistory() {
    calculationHistory = [];
    persistHistory();
    renderHistory();
}

// Connect clear history button
clearHistoryButton.addEventListener("click", function () {
    clearHistory();
});

// Delete individual history records
historyList.addEventListener("click", function (event) {
    const deleteButton = event.target.closest(".delete-history");

    if (!deleteButton) {
        return;
    }

    const recordId = deleteButton.dataset.id;

    calculationHistory = calculationHistory.filter(function (record) {
        return String(record.id) !== recordId;
    });

    persistHistory();
    renderHistory();
});

// Reset calculator and focus first input
form.addEventListener("reset", function () {
    showMessage("");

    setTimeout(function () {
        firstInput.focus();
    }, 0);
});

// Reset calculator using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        event.preventDefault();
        form.reset();
    }
});

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");

// Apply selected theme
function setTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    themeToggle.textContent =
        theme === "dark" ? "Light mode" : "Dark mode";

    localStorage.setItem("selectedTheme", theme);
}

// Restore saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem("selectedTheme");

    setTheme(savedTheme === "dark" ? "dark" : "light");
}

// Switch between light and dark themes
themeToggle.addEventListener("click", function () {
    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    setTheme(currentTheme === "dark" ? "light" : "dark");
});

// Load saved application data
loadHistory();
loadTheme();
