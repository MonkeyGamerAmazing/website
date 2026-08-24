const display = document.getElementById("display")
setInterval(showTime, 1000)

function showTime() {
    const date = new Date();
    display.textContent = (date.toLocaleTimeString())
}