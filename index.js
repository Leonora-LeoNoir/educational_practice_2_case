const resultDiv = document.getElementById('result');

let count = 0;

function updateDisplay() {
    resultDiv.textContent = count;

    // Смена цвета фона
    if (count > 0) resultDiv.style.backgroundColor = 'yellow';
    else if (count < 0) resultDiv.style.backgroundColor = 'green';
    else resultDiv.style.backgroundColor = 'red';