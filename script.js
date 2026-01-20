const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn, .op, .fn, .eq");

let expression = "";

function updateDisplay(value) {
  display.value = value;
}

// Factorial (simple, for small integers)
function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Main evaluate function
function evaluateExpression(expr) {
  // Replace custom tokens with JavaScript Math.* calls
  let jsExpr = expr;

  // ^ for power
  jsExpr = jsExpr.replace(/\^/g, "**");

  // Functions: sin, cos, tan, log10, ln, sqrt
  jsExpr = jsExpr.replace(/sin\(/g, "Math.sin(");
  jsExpr = jsExpr.replace(/cos\(/g, "Math.cos(");
  jsExpr = jsExpr.replace(/tan\(/g, "Math.tan(");
  jsExpr = jsExpr.replace(/log\(/g, "Math.log10(");
  jsExpr = jsExpr.replace(/ln\(/g, "Math.log(");
  jsExpr = jsExpr.replace(/√\(/g, "Math.sqrt(");

  // Constants
  jsExpr = jsExpr.replace(/π/g, "Math.PI");
  jsExpr = jsExpr.replace(/\be\b/g, "Math.E");

  // Factorial: simple pattern like "5!" or "10!"
  jsExpr = jsExpr.replace(/(\d+)!/g, (_, n) => `factorial(${n})`);

  try {
    // Use Function constructor for slightly safer eval
    // Still do NOT pass untrusted input in real apps.
    // eslint-disable-next-line no-new-func
    const result = Function("factorial", `"use strict"; return (${jsExpr})`)(factorial);
    return result;
  } catch (e) {
    return "Error";
  }
}

// Handle button clicks
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const fn = btn.dataset.fn;

    if (fn) {
      handleFunction(fn);
      return;
    }

    if (value) {
      expression += value;
      updateDisplay(expression);
    }
  });
});

function handleFunction(fn) {
  switch (fn) {
    case "clear":
      expression = "";
      updateDisplay("");
      break;
    case "backspace":
      expression = expression.slice(0, -1);
      updateDisplay(expression);
      break;
    case "sign":
      if (!expression) break;
      if (expression.startsWith("-")) {
        expression = expression.slice(1);
      } else {
        expression = "-" + expression;
      }
      updateDisplay(expression);
      break;
    case "sin":
      expression += "sin(";
      updateDisplay(expression);
      break;
    case "cos":
      expression += "cos(";
      updateDisplay(expression);
      break;
    case "tan":
      expression += "tan(";
      updateDisplay(expression);
      break;
    case "sqrt":
      expression += "√(";
      updateDisplay(expression);
      break;
    case "pow2":
      // Append ^2
      expression += "^2";
      updateDisplay(expression);
      break;
    case "pow":
      // General power, user will type exponent
      expression += "^";
      updateDisplay(expression);
      break;
    case "log":
      expression += "log(";
      updateDisplay(expression);
      break;
    case "ln":
      expression += "ln(";
      updateDisplay(expression);
      break;
    case "fact":
      expression += "!";
      updateDisplay(expression);
      break;
    case "pi":
      expression += "π";
      updateDisplay(expression);
      break;
    case "e":
      expression += "e";
      updateDisplay(expression);
      break;
    case "equals":
      if (!expression) return;
      const result = evaluateExpression(expression);
      expression = String(result);
      updateDisplay(expression);
      break;
  }
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (/\d/.test(key) || key === ".") {
    expression += key;
    updateDisplay(expression);
  } else if (["+","-","*","/","(",")","^"].includes(key)) {
    expression += key;
    updateDisplay(expression);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    if (!expression) return;
    const result = evaluateExpression(expression);
    expression = String(result);
    updateDisplay(expression);
  } else if (key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay(expression);
  } else if (key.toLowerCase() === "c") {
    expression = "";
    updateDisplay("");
  }
});
