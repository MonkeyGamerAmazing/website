let currentNumber = 0
const targetText = document.getElementById("h1")
const targetAdd = document.getElementById("btn1");
const targetSub = document.getElementById("btn2");
const targetReset = document.getElementById("btn3");
const targetRandom = document.getElementById("btn4");

targetAdd.onclick = function addNumber() {
    currentNumber += 1;
    targetText.textContent = currentNumber;
}

targetSub.onclick = function subNumber() {
    currentNumber -= 1;
    targetText.textContent = currentNumber;
}

targetReset.onclick = function resetNumber() {
    currentNumber = 0;
    targetText.textContent = currentNumber;
}

targetRandom.onclick = function randomNumber() {
    currentNumber = Math.floor(Math.random() * 100) + 1;
    targetText.textContent = currentNumber;
}