//  Get logged-in user FIRST
let user = JSON.parse(localStorage.getItem("loggedInUser"));
//! when i want welcome Nilesh(user name) then following code
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
let greet = document.getElementById("greet");
if(loggedInUser){
    greet.innerText = ` ${loggedInUser.name}`;
}

if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
}

//  GLOBAL cartKey (defined ONCE)
let cartKey = `cart_${user.email}`;

// Fetch chai items
let fetchChai = async () => {
    let response = await fetch("http://localhost:3000/chai");
    let chaiData = await response.json();

    let container = document.getElementById("container");

    container.innerHTML = chaiData.map((chai) => `
        <div class="chai-container">
            <img src="${chai.imagechai}"/>
            <span>${chai.name}</span>
            <div class="priceAndCart">
                <h2 class="chai-price">₹${chai.price}</h2>
                <button class="addtocart">Add To Cart</button>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".addtocart").forEach((btn, index) => {
        btn.addEventListener("click", () => {
            addToCart(chaiData[index]);
        });
    });
};

fetchChai();
updateCartCount();

// Add to cart
function addToCart(item) {
    //* here cartKey is acceseed because it has global scope(declared outside the block) let cartKey = `cart_${user.email}`;
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let existingItem = cart.find(c => c.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.imagechai,
            quantity: 1
        });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
}

//  Update cart count
function updateCartCount() {
    //* here cartKey is acceseed because it has global scope(declared outside the block) let cartKey = `cart_${user.email}`;
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").innerText = count;
}

