function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const operator = document.getElementById("operator").value;
  const num2 = parseFloat(document.getElementById("num2").value);
  let result = 0;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "Error (divide by 0)";
      break;
  }

  document.getElementById("result").textContent = "Result: " + result;
}