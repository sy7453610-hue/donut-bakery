let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push({item, price});
    total += price;

    document.getElementById("cart-count").innerText = cart.length;
}

function viewCart() {
    const cartSection = document.getElementById("cart-section");
    const cartItems = document.getElementById("cart-items");

    cartSection.classList.toggle("hidden");
    cartItems.innerHTML = "";

    cart.forEach(product => {
        let li = document.createElement("li");
        li.innerText = product.item + " - ₹" + product.price;
        cartItems.appendChild(li);
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully 🎉");
    cart = [];
    total = 0;

    document.getElementById("cart-count").innerText = 0;
    document.getElementById("cart-items").innerHTML = "";
    document.getElementById("total").innerText = "";
}