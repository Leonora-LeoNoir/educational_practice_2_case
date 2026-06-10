const resultDiv = document.getElementById("result");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const messageDiv = document.getElementById("message");

let count = 0;

function updateDisplay() {
  resultDiv.textContent = count;

  // Смена цвета фона
  if (count > 0) resultDiv.style.backgroundColor = "yellow";
  else if (count < 0) resultDiv.style.backgroundColor = "green";
  else resultDiv.style.backgroundColor = "red";

  // Блокировка кнопок
  plusBtn.disabled = count >= 10;
  minusBtn.disabled = count <= -10;

  // Сообщение
  if (count === 10 || count === -10) {
    messageDiv.textContent = "вы достигли экстремального значения";
  } else {
    messageDiv.textContent = "";
  }
}

plusBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

minusBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});
