/* ===========================
   PRODUCTS PAGE
=========================== */

// SEARCH

const productSearch = document.getElementById("product-search");

if (productSearch) {

productSearch.addEventListener("keyup", function () {

const value = this.value.toLowerCase();

document.querySelectorAll(".product-card").forEach(card => {

const title = card.querySelector("h3").innerText.toLowerCase();

card.style.display =
title.includes(value) ? "block" : "none";

});

});

}

// CATEGORY FILTER

document.querySelectorAll(".filter-btn").forEach(btn => {

btn.addEventListener("click", function () {

const filter = this.dataset.filter;

document.querySelectorAll(".product-card").forEach(card => {

if (filter === "all") {

card.style.display = "block";

} else {

card.style.display =
card.dataset.category === filter
? "block"
: "none";

}

});

});

});

// CART

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

document.querySelectorAll(".add-cart").forEach(btn => {

btn.addEventListener("click", function () {

const product = {

name: this.dataset.name,

price: this.dataset.price

};

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCartCount();

alert(product.name + " added to cart.");

});

});

function updateCartCount() {

const cartCount =
document.getElementById("cart-count");

if (cartCount) {

cartCount.innerText = cart.length;

}

}

// WISHLIST

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

document.querySelectorAll(".wishlist-btn").forEach(btn => {

btn.addEventListener("click", function () {

const card =
this.closest(".product-card");

const productName =
card.querySelector("h3").innerText;

if (!wishlist.includes(productName)) {

wishlist.push(productName);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert(productName + " added to wishlist ❤️");

} else {

alert("Already in wishlist.");

}

});

});
/* ===========================
   LOAD ADMIN PRODUCTS
=========================== */

const productGrid = document.querySelector(".product-grid");

if (productGrid) {

    const adminProducts =
        JSON.parse(localStorage.getItem("products")) || [];

    adminProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>$${product.price}</p>

            <button class="wishlist-btn">
                ❤️ Wishlist
            </button>

            <button
                class="add-cart"
                data-name="${product.name}"
                data-price="${product.price}">

                Add To Cart

            </button>

        `;

        productGrid.appendChild(card);

    });

}