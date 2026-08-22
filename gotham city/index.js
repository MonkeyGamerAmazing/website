const btn = document.getElementById("btn")
const img = document.getElementById("main")
let night = false

function changeBg() {
    night = !night;
    if(night) {
        img.src = "assets/night.jpg"
    }
    else if(!night) {
        img.src = "assets/day.jpg"
    }
}

btn.onclick = changeBg