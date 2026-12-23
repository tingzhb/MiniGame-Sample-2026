// Variables
const letterBank = ["a", "b", "c", "d", "e", "f"];

let chosenLetter;


// DOM
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedbackText = document.getElementById("feedbackText");

// Event Listeners
guessButton.addEventListener("click", () => {
  console.log(guessInput.value);
  checkGuess(guessInput.value, chosenLetter);
});


// Page Loads
selectNewLetter();

// Functions
function selectNewLetter() {
  let randomNumber = Math.floor(Math.random() * letterBank.length);
  chosenLetter = letterBank[randomNumber];
  console.log(chosenLetter);
}

function checkGuess(letter1, letter2) {
  if (letter1 === letter2) {
    feedbackText.innerText = "Well Done!";
  } else {
    feedbackText.innerText = "You Guessed: " + letter1 + " Try Again!";
  }
}
