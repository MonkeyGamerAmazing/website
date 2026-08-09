let list = [];

function displayList() {
    let html = "";
    for (let i = 0; i < list.length; i++) {
        html += "<li>" + list[i] + "<button onclick='removeList(" + i + ")'>x</button></li>"
    }
    document.getElementById("list").innerHTML = html;
}

function addList() {
    let listInput = document.getElementById("input")
    let text = listInput.value;
    if (text == "") {
        return;
    }
    list.push(text);
    listInput.value = "";
    displayList();
}

function removeList(i) {
    list.splice(i, 1);
    displayList();
}