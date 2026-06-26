// PRELOADER

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.display = "none";
  }
});

// THEME TOGGLE

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
  });
}

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// CART SYSTEM

let cart = [];
let shoecart = 0;

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

document.querySelectorAll(".add-cart").forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    cart.push({
      name,
      price
    });

    total += price;

    if (cartCount) {
      cartCount.innerText = cart.length;
    }

    if (cartItems) {
      const li = document.createElement("li");
      li.innerText = `${name} - $${price}`;
      cartItems.appendChild(li);
    }

    if (cartTotal) {
      cartTotal.innerText = total;
    }

  });

});

// CLEAR CART

const clearCart = document.getElementById("clear-cart");

if (clearCart) {

  clearCart.addEventListener("click", () => {

    cart = [];
    total = 0;

    if (cartItems) {
      cartItems.innerHTML = "";
    }

    if (cartCount) {
      cartCount.innerText = "0";
    }

    if (cartTotal) {
      cartTotal.innerText = "0";
    }

  });

}

// PRODUCT SEARCH

const searchInput = document.getElementById("product-search");

if (searchInput) {

  searchInput.addEventListener("keyup", () => {

    const value =
      searchInput.value.toLowerCase();

    document
      .querySelectorAll(".product-card")
      .forEach(card => {

        const title =
          card.querySelector("h3")
          .innerText
          .toLowerCase();

        card.style.display =
          title.includes(value)
          ? "block"
          : "none";

      });

  });

}

// CATEGORY FILTER

document.querySelectorAll(".filter-btn")
.forEach(btn => {

  btn.addEventListener("click", () => {

    const filter =
      btn.dataset.filter;

    document
      .querySelectorAll(".product-card")
      .forEach(card => {

        if (
          filter === "all" ||
          card.dataset.category === filter
        ) {

          card.style.display = "block";

        } else {

          card.style.display = "none";

        }

      });

  });

});

// LOGIN POPUP

const openAuth =
document.getElementById("open-auth");

const authPopup =
document.getElementById("auth-popup");

const closeAuth =
document.getElementById("close-auth");

if (openAuth && authPopup) {

  openAuth.addEventListener("click", () => {
    authPopup.style.display = "flex";
  });

}

if (closeAuth && authPopup) {

  closeAuth.addEventListener("click", () => {
    authPopup.style.display = "none";
  });

}

// NEWSLETTER

const subscribeBtn =
document.getElementById("subscribe-btn");

if (subscribeBtn) {

  subscribeBtn.addEventListener("click", () => {

    const msg =
      document.getElementById(
        "newsletter-message"
      );

    if (msg) {
      msg.innerHTML =
        "✅ Subscription Successful";
    }

  });

}

// CONTACT FORM

const sendBtn =
document.getElementById("send-message");

if (sendBtn) {

  sendBtn.addEventListener("click", () => {

    const status =
      document.getElementById(
        "contact-status"
      );

    if (status) {
      status.innerHTML =
        "✅ Message Sent Successfully";
    }

  });

}

// CHECKOUT

const placeOrderBtn =
document.getElementById("place-order");

if (placeOrderBtn) {

  placeOrderBtn.addEventListener("click", () => {

    const name =
      document.getElementById(
        "customer-name"
      ).value;

    const payment =
      document.getElementById(
        "payment-method"
      ).value;

    const status =
      document.getElementById(
        "order-status"
      );

    if (!name || !payment) {

      status.innerHTML =
        "❌ Fill Required Fields";

      return;
    }

    const orderId =
      "ORD" +
      Math.floor(
        100000 +
        Math.random() * 900000
      );

    localStorage.setItem(
      "orderId",
      orderId
    );

    status.innerHTML =
      "✅ Order Placed : " +
      orderId;

  });

}

// TRACK ORDER

const trackBtn =
document.getElementById("track-order");

if (trackBtn) {

  trackBtn.addEventListener("click", () => {

    const entered =
      document.getElementById(
        "tracking-id"
      ).value;

    const saved =
      localStorage.getItem(
        "orderId"
      );

    const result =
      document.getElementById(
        "tracking-result"
      );

    if (entered === saved) {

      result.innerHTML =
        "📦 Order Processing";

    } else {

      result.innerHTML =
        "❌ Order Not Found";

    }

  });

}

// BACK TO TOP

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (!topBtn) return;

  if (window.scrollY > 300) {

    topBtn.style.display =
      "block";

  } else {

    topBtn.style.display =
      "none";

  }

});

if (topBtn) {

  topBtn.addEventListener(
    "click",
    () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }
  );

}

const buttons = document.querySelectorAll(".card button");

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        shoecart++;

        document.getElementById("cart-count").innerText = shoecart;

        button.innerText = "Added ✓";

        button.style.background = "#00ff66";

        setTimeout(()=>{

            button.innerText="Add To Cart";

            button.style.background="#00e5ff";

        },1000);

    });

});


// Search Function

const search =
 document.getElementById("search");

 if (search) {
  
search.addEventListener("keyup",()=>{

    let value = search.value.toLowerCase();

    let cards =
     document.querySelectorAll(".card");

    cards.forEach(card=>{

        let title =
         card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(value)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

});
 }