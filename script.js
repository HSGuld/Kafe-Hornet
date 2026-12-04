//Kafé Hörnets skript
const cafeName = "Kafé Hörnet";
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

const infoButton = document.querySelector(".info-button");
const infoText = document.querySelector(".info-text");

if (infoButton) {
  infoButton.addEventListener("click", function () {
    infoText.classList.toggle("hidden");
  });
}

const textSizeButton = document.querySelector(".text-size-button");
const body = document.querySelector("body");

textSizeButton.addEventListener("click", function () {
  body.classList.toggle("large-text");
});

const form = document.querySelector("#signup-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const countInput = document.querySelector("#count");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const countError = document.querySelector("#count-error");
  const confirmation = document.querySelector("#confirmation");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (dateInput)
      if (count >= 1 && count <= 8) {
        countError.classList.remove("hidden");
        allOk = false;
      } else {
        countError.classList.add("hidden");
      }

    if (allOk) {
      confirmation.textContentContent =
        "Tack " +
        nameInput.value.trim() +
        "! Ditt bord är bokat! Du får strax en bekräftelse till " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}

const alltButton = document.querySelector(".allt-button");
const kaffeButton = document.querySelector(".kaffe-button");
const bakatButton = document.querySelector(".bakat-button");
const lunchButton = document.querySelector(".lunch-button");
