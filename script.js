function searchTools() {

let input = document.getElementById("search").value.toLowerCase();

let cards = document.getElementsByClassName("tool-card");

for(let i=0;i<cards.length;i++){

let title = cards[i].getElementsByTagName("h2")[0].innerText.toLowerCase();

if(title.includes(input)){

cards[i].style.display="block";

}else{

cards[i].style.display="none";

}

}

}
// Scroll Reveal Animation
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const height = window.innerHeight;

        if(top < height - 100){
            el.classList.add("active");
        }
    });
});
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.opacity = "0";
        document.getElementById("loader").style.visibility = "hidden";
    }, 1800);
});
function toggleMenu(){

document.querySelector(".menu").classList.toggle("active");

}
// Smooth Page Navigation
document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e){

        const href = this.getAttribute("href");

        if(
            href &&
            !href.startsWith("#") &&
            !this.hasAttribute("target")
        ){

            e.preventDefault();

            document.body.style.opacity = "0";

            setTimeout(()=>{
                window.location.href = href;
            },300);

        }

    });

});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const btn = item.querySelector(".faq-question");

    btn.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});
// Scroll Progress

window.onscroll = function(){

let winScroll =
document.body.scrollTop ||
document.documentElement.scrollTop;

let height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

let scrolled =
(winScroll / height) * 100;

document.getElementById("progressBar").style.width =
scrolled + "%";

// Back To Top

if(winScroll > 300){

document.getElementById("topBtn").style.display="block";

}else{

document.getElementById("topBtn").style.display="none";

}

}

function scrollToTop(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}