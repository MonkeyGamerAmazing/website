const btn = document.getElementById("btn")
const img = document.getElementById("main")
let night = false

function changeBg() {
    night = !night;
    img.classList.add("fade-out");
    img.classList.remove("fade-in");
    setTimeout(function() {
        if(night) {
        img.src = "assets/night.jpg"
    }
    else if(!night) {
        img.src = "assets/day.jpg"
    }
    img.classList.remove("fade-out");
    img.classList.add("fade-in");
    }, 1000);
}

btn.onclick = changeBg