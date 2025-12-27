// Get logged-in user
let user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
}

// Create user-specific cart key
let cartKey = `cart_${user.email}`;

// Get references
let cartContainer = document.getElementById("cartContainer");
let totalEl = document.getElementById("total");
let placeOrderBtn = document.getElementById("placeOrder");
let cartCountEl = document.getElementById("cart-count");

// Read USER cart
let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

// Render cart
function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h3>Your cart is empty ☕</h3>";
        totalEl.innerText = "Total: ₹0";
        updateCartCount();
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartContainer.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" />
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <div class="quantity-control">
                <button onclick="decrease(${index})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increase(${index})">+</button>
            </div>
        </div>
        `;
    });

    totalEl.innerText = `Total: ₹${total}`;

    // Save updated cart
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
}

// Increase quantity
function increase(index) {
    cart[index].quantity++;
    renderCart();
}

// Decrease quantity
function decrease(index) {
    cart[index].quantity--;
    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

// Update header cart count
function updateCartCount() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.innerText = count;
}

// Place order
placeOrderBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    alert(`Order placed successfully 🎉
User: ${user.name}`);

    // Clear USER cart
    // window.localStorage.clear();

    localStorage.removeItem(cartKey);
    cart = [];
    renderCart();
});

// Initial render
renderCart();


renderCart();

