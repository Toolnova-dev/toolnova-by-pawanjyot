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
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }
});

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML="☀️";
}
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".tool-card, .section-title, .founder-section").forEach((el)=>{
    el.classList.add("hidden");
    observer.observe(el);
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(() => console.log("Service Worker Registered"))
      .catch(err => console.log(err));
  });
}
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = "inline-block";
});

installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
        console.log("App Installed");
    }

    deferredPrompt = null;
    installBtn.style.display = "none";
});
/* LOADER */

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

showToast("🎉 Welcome to ToolNova");

},1200);

});

/* TOAST */

function showToast(message){

const toast=document.getElementById("toast");

toast.innerHTML=message;

toast.className="show";

setTimeout(()=>{

toast.className=toast.className.replace("show","");

},3500);

}

/* INSTALL */

let deferredPrompt;

const popup=document.getElementById("installPopup");

const installBtn=document.getElementById("installNow");

const closeBtn=document.getElementById("closePopup");

window.addEventListener("beforeinstallprompt",(e)=>{

e.preventDefault();

deferredPrompt=e;

popup.style.display="flex";

});

installBtn.addEventListener("click",async()=>{

popup.style.display="none";

if(deferredPrompt){

deferredPrompt.prompt();

await deferredPrompt.userChoice;

deferredPrompt=null;

}

});

closeBtn.addEventListener("click",()=>{

popup.style.display="none";

});