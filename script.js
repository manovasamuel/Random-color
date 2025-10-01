"use strict";

// Selecting the container & btns & elemets
const container = document.querySelector(".container");
const gradientContainer = document.querySelector(".radient-container");
const colorContainer = document.querySelector(".color-container");
const rgbContainer = document.querySelector(".rgb-color-container");
const gradientBtn = document.querySelector(".r-btn");
const colorBtn = document.querySelector(".c-btn");
const rgbBtn = document.querySelector(".rgb-btn");
const gradientCode = document.querySelector(".r-code");
const colorCode = document.querySelector(".c-code");
const rgbCode = document.querySelector(".rgb-code");

// random Color Function

const randomHexColor1 = () =>
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");
const randomHexColor2 = () =>
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");
const hexColor = () =>
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
const randomRGBColor = () =>
  `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`;

// color functions

const gradient = () => {
  const hexColor1 = randomHexColor1();
  const hexColor2 = randomHexColor2();

  const gradientString = `linear-gradient(#${hexColor1}, #${hexColor2})`;
  gradientContainer.style.backgroundImage = gradientString;
  gradientCode.textContent = `Gradient Hex Code: #${hexColor1},#${hexColor2}`;
};

const color = () => {
  const hexcolor = hexColor();
  colorContainer.style.backgroundColor = `#${hexcolor}`;
  colorCode.textContent = `Hex Code: #${hexcolor}`;
};

const rgb = () => {
  const rgbColor = randomRGBColor();
  rgbContainer.style.backgroundColor = rgbColor;
  rgbCode.textContent = `RGB Code: ${rgbColor}`;
};

// event handlers
gradientBtn.addEventListener("click", gradient);
colorBtn.addEventListener("click", color);
rgbBtn.addEventListener("click", rgb);
