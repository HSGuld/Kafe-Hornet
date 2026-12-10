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

if (textSizeButton) {
  textSizeButton.addEventListener("click", function () {
    body.classList.toggle("large-text");
  });
}

const form = document.querySelector("#signup-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const countInput = document.querySelector("#count");
  const dateInput = document.querySelector("#date");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const countError = document.querySelector("#count-error");
  const dateError = document.querySelector("#date-error");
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
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    if (dateInput.value == "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    const count = Number(countInput.value);
    if (count >= 1 && count <= 8) {
      countError.classList.add("hidden");
    } else {
      countError.classList.remove("hidden");
      allOk = false;
    }

    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Ditt bord är bokat den " +
        dateInput.value +
        "! Du får strax en bekräftelse till " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}

// Filterknappar för menyn
const alltButton = document.querySelector(".allt-button");
const kaffeButton = document.querySelector(".kaffe-button");
const bakatButton = document.querySelector(".bakat-button");
const lunchButton = document.querySelector(".lunch-button");

const kaffeSection = document.querySelector(".kaffe-section");
const bakatSection = document.querySelector(".bakat-section");
const lunchSection = document.querySelector(".lunch-section");

if (alltButton) {
  function hideAll() {
    kaffeSection.classList.add("hidden");
    bakatSection.classList.add("hidden");
    lunchSection.classList.add("hidden");

    alltButton.classList.remove("selected");
    kaffeButton.classList.remove("selected");
    bakatButton.classList.remove("selected");
    lunchButton.classList.remove("selected");
  }

  alltButton.addEventListener("click", function () {
    hideAll();
    alltButton.classList.add("selected");
    kaffeSection.classList.remove("hidden");
    bakatSection.classList.remove("hidden");
    lunchSection.classList.remove("hidden");
  });

  kaffeButton.addEventListener("click", function () {
    hideAll();
    kaffeSection.classList.remove("hidden");
    kaffeButton.classList.add("selected");
  });

  bakatButton.addEventListener("click", function () {
    hideAll();
    bakatSection.classList.remove("hidden");
    bakatButton.classList.add("selected");
  });

  lunchButton.addEventListener("click", function () {
    hideAll();
    lunchSection.classList.remove("hidden");
    lunchButton.classList.add("selected");
  });
}
