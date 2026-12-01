//Kafé Hörnets skript
const cafeName = "Kafé Hörnet";

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

// Hitta rubriken och byt dess text
const heading = document.querySelector("h1");
heading.textContent = "Välkommen till " + cafeName;

// Menyknappen: visar och döljer menyn i mobilen
menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Knappen som visar och döljer info som är bra att veta
//const infoButton = document.querySelector(".info-button");
//const infoText = document.querySelector(".info-text");

//infoButton.addEventListener("click", function () {
//  infoText.classList.toggle("hidden");
//});
