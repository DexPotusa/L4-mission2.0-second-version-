// Declare variables
const yearSpan = document.getElementById("year");
const aboutText = document.querySelector(".about");
const instaButton = document.querySelector(".social-button");
const checkNumbersBtn = document.getElementById("checkNumbersBtn");

// Store original About Me text
const originalAbout = aboutText.textContent;

// Function to update the year automatically
function updateYear() {
  yearSpan.textContent = new Date().getFullYear();
}

// Arithmetic & Comparative Operators Example with toggle
let isShowingResults = false

function arithmeticAndComparison() {
  if (isShowingResults) {
    // Revert to original About Me text
    aboutText.textContent = originalAbout;
    checkNumbersBtn.textContent = "Show Math Demo";
  } else {
    // Show arithmetic and comparative results
    let a = 10;
    let b = 5;

    let sum = a + b;
    let diff = a - b;
    let product = a * b;
    

    let comparison = a > b ? `${a} is greater than ${b}` :
                     a < b ? `${a} is less than ${b}` :
                     `${a} is equal to ${b}`;

    aboutText.textContent = `Sum: ${sum}, Difference: ${diff}, Product: ${product}, ${comparison}`;
    checkNumbersBtn.textContent = "Revert About Me";
  }
  isShowingResults = !isShowingResults; // toggle state
}

//Add event listeners
instaButton.addEventListener("click", () => {
  alert("Opening Instagram profile...");
});

checkNumbersBtn.addEventListener("click", arithmeticAndComparison);

//Call updateYear on page load
updateYear();