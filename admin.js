/* ===========================
   ADMIN PANEL
=========================== */

const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

// Products Load
let products = JSON.parse(localStorage.getItem("products"));

if (!products) {

products = [

{
name:"Premium T-Shirt",
price:35,
image:"images/tshirt1.jpg"
},

{
name:"Luxury Shirt",
price:45,
image:"images/shirt1.jpg"
},

{
name:"Blue Jeans",
price:60,
image:"images/jeans1.jpg"
},

{
name:"Black Hoodie",
price:75,
image:"images/hoodie1.jpg"
},

{
name:"Leather Jacket",
price:120,
image:"images/jacket1.jpg"
},

{
name:"Sports Shoes",
price:90,
image:"images/shoes1.jpg"
},

{
name:"Ladies Dress",
price:95,
image:"images/dress1.jpg"
}

];

localStorage.setItem("products", JSON.stringify(products));

}

// Display Products
function displayProducts() {

    productList.innerHTML = "";

    products.forEach((product, index) => {

        const item = document.createElement("div");

        item.className = "product-item";

        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div>
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
            </div>

            <button class="delete-btn" onclick="deleteProduct(${index})">
                Delete
            </button>
        `;

        productList.appendChild(item);

    });

}

// Add Product

if (productForm) {

    productForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("productName").value.trim();
        const price = document.getElementById("productPrice").value.trim();
        const image = document.getElementById("productImage").value.trim();

        if(name === "" || price === "" || image === ""){

            alert("Please fill all fields.");
            return;

        }

        products.push({

            name: name,
            price: price,
            image: image

        });

        localStorage.setItem("products", JSON.stringify(products));

        productForm.reset();

        displayProducts();

        alert("Product Added Successfully!");

    });

}

// Delete Product

function deleteProduct(index){

    if(confirm("Delete this product?")){

        products.splice(index,1);

        localStorage.setItem("products", JSON.stringify(products));

        displayProducts();

    }

}

// First Load

displayProducts();