const navbtn = document.querySelector(".nav-btn");
const navscreen = document.querySelector(".nav-screen");
const body = document.body;

navbtn.addEventListener("click", () => {
     navscreen.classList.toggle("show");
     navbtn.classList.toggle("cross");
     body.classList.toggle("off-scroll");
})

const header = document.querySelector(".header");
let hideTimer;

body.addEventListener("mousemove", () => {
     clearTimeout(hideTimer);
     header.classList.add("appear");
     if (header.matches(":hover")) {
          return
     }

     hideTimer = setTimeout(() => {
          header.classList.remove("appear");
     }, 2000);

})

window.addEventListener("scroll", () => {
     clearTimeout(hideTimer);
     header.classList.add("appear");

     hideTimer = setTimeout(() => {
          header.classList.remove("appear");
     }, 2000);

})

//slider work-gallery

const prevBtn = document.querySelector(".prevBtn");
const nextBtn = document.querySelector(".nextBtn");
const Slider = document.querySelector(".observer");
let slidervalueDesktop = 400


prevBtn.addEventListener("click", () => {
     Slider.scrollBy({ left: -slidervalueDesktop, behavior: "smooth" });
})
nextBtn.addEventListener("click", () => {
     Slider.scrollBy({ left: slidervalueDesktop, behavior: "smooth" });
})

const addAnimation = document.querySelectorAll(".animate");
const addAnimationbottom = document.querySelectorAll(".animate-bottom");
const addAnimationtop = document.querySelectorAll(".animate-top");
const addAnimationleft = document.querySelectorAll(".animate-left");
const addAnimationright = document.querySelectorAll(".animate-right");

const observer = new IntersectionObserver((entries) => {
     entries.forEach((entry) => {
          if (entry.isIntersecting) {
               entry.target.classList.add("show");
          } else {
               entry.target.classList.remove("show");
          }
     })
}, {
     threshold: 0.3
})

addAnimation.forEach(function(el) {
     observer.observe(el);
})
addAnimationbottom.forEach(function(el) {
     observer.observe(el);
})
addAnimationtop.forEach(function(el) {
     observer.observe(el);
})
addAnimationleft.forEach(function(el) {
     observer.observe(el);
})
addAnimationright.forEach(function(el) {
     observer.observe(el);
})