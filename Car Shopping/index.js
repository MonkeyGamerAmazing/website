let cart = [];
const cartButtons = document.querySelectorAll(".addtocart");

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    let totalPrice = 0;
    cart.forEach(function(item) {
        totalPrice += item.price * item.quantity;
        const newList = document.createElement("li");
        newList.innerHTML = `<img src="${item.img}" height="175"> ${item.name} - $${item.price} x ${item.quantity} <button class="removeBtn">X</button>`
        cartItems.appendChild(newList)
        const removeBtn = newList.querySelector(".removeBtn")
        removeBtn.addEventListener("click", function () {
            const existingItem = cart.find(cartItem => cartItem.name === item.name);
            if (existingItem) {
                existingItem.quantity -= 1;
            } 
            if(existingItem.quantity === 0) {
                cart = cart.filter(cartItem => cartItem.name !== item.name);
            }
            renderCart();
        })
    })
    document.getElementById("pricetotal").textContent = `Total: $${totalPrice}`;
}

function addToCart(event) {
    const button = event.target;
    const cardItem = button.closest(".item");
    const carname = cardItem.querySelector(".carname").textContent;
    const priceText = cardItem.querySelector(".price").textContent;
    const price = parseInt(priceText, 10);
    const carimage = cardItem.querySelector(".carimage").src;
    const existingItem = cart.find(item => item.name === carname);
    if(existingItem) {
        existingItem.quantity += 1;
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

function clearCart() {
    cart = []
    renderCart()
}

cartButtons.forEach(function(button) {
    button.addEventListener("click", addToCart)
})