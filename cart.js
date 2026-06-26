/* CART PAGE */

const cartList =
document.getElementById("cart-list");

const totalPrice =
document.getElementById("cart-total");

if(cartList){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach((item,index)=>{

total += Number(item.price);

const div =
document.createElement("div");

div.className="cart-item";

div.innerHTML=`

<h3>${item.name}</h3>

<p>$${item.price}</p>

<button class="remove-btn">

Remove

</button>

`;

div
.querySelector(".remove-btn")
.addEventListener("click",()=>{

cart.splice(index,1);

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

location.reload();

});

cartList.appendChild(div);

});

if(totalPrice){

totalPrice.innerText=total;

}

}

const checkoutBtn =
document.getElementById("checkout-btn");

if(checkoutBtn){

checkoutBtn
.addEventListener("click",()=>{

window.location.href=
"checkout.html";

});

}