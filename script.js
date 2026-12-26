const slides = Array.from(document.querySelectorAll(".campaign-slide"));
const borders = document.querySelector(".map-detail");
const current = borders.cloneNode(true);
current.classList.add("map-current");
borders.after(current);

let activeSlide = 0;

window.setInterval(() => {
  slides[activeSlide].classList.remove("is-active");
  activeSlide = (activeSlide + 1) % slides.length;
  slides[activeSlide].classList.add("is-active");
}, 5500);
