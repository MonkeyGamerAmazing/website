let userName;
function greettheuser() {
    const greetingText = document.getElementById("greeting");
    userName = prompt("What is your Name?:");
    if (userName === null || userName == "") {
        greetingText.textContent = `This is your money 'Guest'`;
    } else {
        greetingText.textContent = `This is your money ${userName}`;
}}
greettheuser();

const moneyDisplay = document.getElementById("moneyDisplay");
const addBtn = document.getElementById("add");
const subBtn = document.getElementById("sub");
const autoBtn = document.getElementById("auto");
const stopAutoBtn = document.getElementById("stopAuto");
const randomBtn = document.getElementById("random");
let money = 0;

function log(text) {
  document.getElementById("log").innerHTML = text + "<br>" + document.getElementById("log").innerHTML;
}

addBtn.onclick = function addMoney() {
    money += 60;
    moneyDisplay.textContent = `${money}$`;
    log(`You worked for an hour ${userName}, now you have ${money}$`);
}

subBtn.onclick = function subMoney() {
    money -= 20;
    moneyDisplay.textContent = `${money}$`;
    log(`You spended your money to buy some food, now you have a total of ${money}$`);
}

let company;
let haveACompany = false;
let yourCompany;

autoBtn.onclick = function autoMoney() {
    if(!haveACompany) {
        company = setInterval(function() {
            money += 100;
            haveACompany = true;
            moneyDisplay.textContent = `${money}$`;
        }, 1000)
    }
    yourCompany = prompt("What is your company name?");
    log(`Your title is officially CEO of ${yourCompany}, Mr.${userName}!`);
}

stopAutoBtn.onclick = function stopAutoMoney() {
    if(haveACompany) {
        clearInterval(company);
        haveACompany = false;
        moneyDisplay.textContent = `${money}$`;
    }
    log("You are no longer a CEO");
}

randomBtn.onclick = function randomMoney () {
    if(money > 100) {
        money = Math.floor(Math.random() / 10);
        moneyDisplay.textContent = `${money}$`;
        log("Well.... You lost your money, don't gamble next time!")
    } else {
        money = Math.floor(Math.random() * 100);
        moneyDisplay.textContent = `${money}$`;
        log("i would not continue gambling if i were you")
    }
}