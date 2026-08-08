const targetButton = document.getElementById("btn")
let darkMode = false

function changeBg() {
    darkMode = !darkMode;
    if(darkMode) {
        document.body.style.backgroundColor = "black";
        targetButton.textContent = "Light Mode";
    }
    else if(!darkMode) {
        document.body.style.backgroundColor = "White";
        targetButton.textContent = "Dark Mode";
    }
}

targetButton.onclick = changeBg