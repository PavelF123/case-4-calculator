document.addEventListener("DOMContentLoaded", function () {
  const input1 = document.getElementById("num1");
  const input2 = document.getElementById("num2");
  const resultWindow = document.getElementById("result");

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

  function calculate(operation, isDivision) {
    const val1 = input1.value.trim().replace(",", ".");
    const val2 = input2.value.trim().replace(",", ".");

    if (val1 === "" || val2 === "" || isNaN(Number(val1)) || isNaN(Number(val2))) {
      resultWindow.textContent = "Ошибка: введите в оба поля только числа.";
      resultWindow.classList.add("error");
      return;
    }

    const a = Number(val1);
    const b = Number(val2);
    const res = operation(a, b);

    if (isDivision && res === null) {
      resultWindow.textContent = "Ошибка: деление на ноль невозможно.";
      resultWindow.classList.add("error");
      return;
    }

    resultWindow.classList.remove("error");
    resultWindow.textContent = Number.isInteger(res) ? res : Number(res.toFixed(6));
  }

  document.getElementById("btn-sum").addEventListener("click", function () {
    calculate(sum, false);
  });

  document.getElementById("btn-sub").addEventListener("click", function () {
    calculate(subtract, false);
  });

  document.getElementById("btn-mul").addEventListener("click", function () {
    calculate(multiply, false);
  });

  document.getElementById("btn-div").addEventListener("click", function () {
    calculate(divide, true);
  });
});
