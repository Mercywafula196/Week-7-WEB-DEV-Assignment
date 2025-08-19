// Global variable example
let colors = ["tomato", "skyblue", "limegreen", "orange"];

// Part 2: Function with parameters and return value
function getRandomColor(colorArray) {
  let index = Math.floor(Math.random() * colorArray.length);
  return colorArray[index]; // returns a value
}

// Function demonstrating local vs global scope
function changeBoxColor() {
  let box = document.getElementById("colorBox"); // local scope
  let newColor = getRandomColor(colors);
  box.style.backgroundColor = newColor;
}

// Event listener for color change
document.getElementById("changeColorBtn").addEventListener("click", changeBoxColor);

// Part 3: Combine CSS + JS
let box = document.getElementById("colorBox");

function animateBox() {
  box.classList.toggle("animate"); // toggles CSS keyframe animation
}

document.getElementById("animateBtn").addEventListener("click", animateBox);

// Modal functions
let modal = document.getElementById("modal");
let showModalBtn = document.getElementById("showModalBtn");
let closeModalBtn = document.getElementById("closeModalBtn");

function showModal() {
  modal.style.display = "flex"; // show modal
}

function closeModal() {
  modal.style.display = "none"; // hide modal
}

// Event listeners
showModalBtn.addEventListener("click", showModal);
closeModalBtn.addEventListener("click", closeModal);
