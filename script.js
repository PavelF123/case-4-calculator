document.addEventListener("DOMContentLoaded", () => {
  const inputA = document.getElementById("input-a");
  const inputB = document.getElementById("input-b");
  const resultBox = document.getElementById("result");

  const btnSum = document.getElementById("btn-sum");
  const btnDiff = document.getElementById("btn-diff");
  const btnProd = document.getElementById("btn-prod");
  const btnDiv = document.getElementById("btn-div");

  // 4 функции математических операций
  function sum(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }

  function divide(a, b) {
    if (b === 0) {
      return null;
    }
    return a / b;
  }

  function parseOperands() {
    const rawA = inputA.value.trim().replace(",", ".");
    const rawB = inputB.value.trim().replace(",", ".");
    const numericPattern = /^[+-]?(\d+(\.\d+)?|\.\d+)$/;

    if (!numericPattern.test(rawA) || !numericPattern.test(rawB)) {
      return null;
    }

    const a = Number(rawA);
    const b = Number(rawB);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      return null;
    }

    return { a, b };
  }

  function showResult(value, isError = false) {
    resultBox.textContent = value;
    resultBox.classList.toggle("error", isError);
  }

  function handleOperation(operationFn, isDivision = false) {
    const operands = parseOperands();

    if (!operands) {
      showResult("Ошибка: в инпуты необходимо ввести только цифры (числа).", true);
      return;
    }

    const res = operationFn(operands.a, operands.b);

    if (isDivision && res === null) {
      showResult("Ошибка: деление на ноль невозможно.", true);
      return;
    }

    const formatted = Number.isInteger(res) ? res : Number(res.toFixed(6));
    showResult(formatted, false);
  }

  btnSum.addEventListener("click", () => handleOperation(sum));
  btnDiff.addEventListener("click", () => handleOperation(subtract));
  btnProd.addEventListener("click", () => handleOperation(multiply));
  btnDiv.addEventListener("click", () => handleOperation(divide, true));
});
