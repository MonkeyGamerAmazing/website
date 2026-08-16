let cart = [];
const cartButton = document.querySelector("#addtocart");

function renderCart() {
    document.getElementById("cart-items").innerHTML = "";
    let totalPrice = 0;
    cart.forEach(function(item) {
        totalPrice += item.price * item.quantity;
        document.createElement("li").innerHTML = item.carimage, item.carname, item.price, item.quantity;
        document.getElementById("cart-items").appendChild();
    })
    document.getElementById("pricetotal") = totalPrice;
}

function addToCart(event) {
    const button = event.target;
    const cardItem = button.closest(".item");
    cardItem.querySelector(".carname").textcontent;
    const priceText = cardItem.querySelector(".price").textcontent;
    parseInt(priceText, 10);
    cardItem.querySelector(".carimage").src;
    const existingItem = cart.find(item => item.name === carname);
    if(existingItem) {
        existingItem += 1;
    } else {
        cart.push({
            name: carname,
            price: price,
            img: carimage,
            quantity: 1
        });
    }
    renderCart()
}

cartButton.forEach(function(button) {
    button.addEventListener("click", addToCart)
})