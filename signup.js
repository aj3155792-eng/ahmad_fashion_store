/* ===========================
   SIGNUP PAGE
=========================== */

// Show / Hide Password

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && passwordInput) {

    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        } else {

            passwordInput.type = "password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

}

// Signup Form

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!fullname || !email || !phone || !password) {
            alert("Please fill all fields.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        // Save User Data
        const user = {
            fullname: fullname,
            email: email,
            phone: phone,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Account created successfully!");

        // Redirect to Login Page
        window.location.href = "login.html";

    });

}
let cart = 0;

const buttons = document.querySelectorAll(".card button");

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        cart++;

        document.getElementById("cart-count").innerText = cart;

        button.innerText = "Added ✓";

        button.style.background = "#00ff66";

        setTimeout(()=>{

            button.innerText="Add To Cart";

            button.style.background="#00e5ff";

        },1000);

    });

});


// Search Function

const search = document.getElementById("search");

search.addEventListener("keyup",()=>{

    let value = search.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card=>{

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(value)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

});