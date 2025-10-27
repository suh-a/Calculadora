let currentInput = "0";
let previousInput = "";
let operator = null;
let resetNext = false;

function updateDisplay() {
  document.getElementById("result").value = currentInput;
}

function appendNumber(num) {
  if (resetNext) {
    currentInput = "";
    resetNext = false;
  }
  if (currentInput === "0" && num !== ".") currentInput = "";
  currentInput += num;
  updateDisplay();
}

function appendDot() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  updateDisplay();
}

function clearEntry() {
  currentInput = "0";
  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  updateDisplay();
}

function backspace() {
  currentInput = currentInput.slice(0, -1) || "0";
  updateDisplay();
}

function changeSign() {
  currentInput = (parseFloat(currentInput) * -1).toString();
  updateDisplay();
}

function operate(op) {
  if (operator !== null) calculate();
  previousInput = currentInput;
  operator = op;
  resetNext = true;
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(curr)) return;

  switch (operator) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "*":
      result = prev * curr;
      break;
    case "/":
      result = curr === 0 ? "Erro" : prev / curr;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = "";
  updateDisplay();
}

function reciprocal() {
  currentInput = (1 / parseFloat(currentInput)).toString();
  updateDisplay();
}

function square() {
  currentInput = (Math.pow(parseFloat(currentInput), 2)).toString();
  updateDisplay();
}

function sqrt() {
  currentInput = (Math.sqrt(parseFloat(currentInput))).toString();
  updateDisplay();
}
