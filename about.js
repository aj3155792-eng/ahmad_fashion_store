/* ========================= */
/* ABOUT PAGE */
/* ========================= */

const aboutSection = document.querySelector(".about");

if (aboutSection) {

window.addEventListener("scroll", () => {

const position =
aboutSection.getBoundingClientRect().top;

const screen =
window.innerHeight;

if(position < screen - 100){

aboutSection.style.opacity = "1";
aboutSection.style.transform = "translateY(0)";
}

});

aboutSection.style.opacity = "0";
aboutSection.style.transform = "translateY(60px)";
aboutSection.style.transition = "1s";

}