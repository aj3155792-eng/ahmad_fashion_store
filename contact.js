/* ===========================
CONTACT PAGE
=========================== */

const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const subject =
document.getElementById("subject").value;

const message =
document.getElementById("message").value;

const output =
document.getElementById("contactMessage");

if(
name==="" ||
email==="" ||
subject==="" ||
message===""){

output.innerHTML="❌ Please fill all fields.";
output.style.color="red";
return;

}

output.innerHTML="✅ Message Sent Successfully!";
output.style.color="#22c55e";

contactForm.reset();

});

}