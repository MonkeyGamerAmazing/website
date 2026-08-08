const targetButton = document.getElementById("btn")
let darkMode = false

function changeBg() {
    darkMode = !darkMode;
    if(darkMode) {
        document.body.style.backgroundColor = "black";
        targetButton.style.color = "black"
        targetButton.style.backgroundColor = "white"
        targetButton.textContent = "Light Mode";
    }
    else if(!darkMode) {
        document.body.style.backgroundColor = "White";
        targetButton.style.color = "white"
        targetButton.style.backgroundColor = "black"
        targetButton.textContent = "Dark Mode";
    }
}

targetButton.onclick = changeBg