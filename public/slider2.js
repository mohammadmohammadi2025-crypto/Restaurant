const slider = document.getElementById("hero");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const imageLinks = [
  "../public/assets/sliderimg1.png",
  "../public/assets/sliderimg2.jpg",
  "../public/assets/sliderimg5.jpg",
  "../public/assets/sliderimg4.jpg",
];
let index = 0;
setInterval(() => {
  slider.style.backgroundImage = `url(${imageLinks[index]})`;
  index = (index + 1) % imageLinks.length;
}, 6000);
btnRight.addEventListener("click", () => {
  slider.style.backgroundImage = `url(${imageLinks[index]})`;
  index = (index + 1) % imageLinks.length;
});
btnLeft.addEventListener("click", () => {
  slider.style.backgroundImage = `url(${imageLinks[index]})`;
  index = (index + 1) % imageLinks.length;
});
