// Variables
const letterBank = ["a", "b", "c", "d", "e", "f"];
let chosenLetter;

let pointsPerAnswer = 100;
let playerScore = 0;

// DOM
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedbackText = document.getElementById("feedbackText");
const score = document.getElementById("score");

// Event Listeners
guessButton.addEventListener("click", () => {
  checkGuess(guessInput.value, chosenLetter);
});


// Page Loads
selectNewLetter();

// Functions
function selectNewLetter() {
  let randomNumber = Math.floor(Math.random() * letterBank.length);
  chosenLetter = letterBank[randomNumber];
}

function checkGuess(letter1, letter2) {
  if (letter1 === letter2) {
    feedbackText.innerText = "Well Done! Correct letter was " + letter2 + ". Guess Again!";
    increasePlayerScore();
    selectNewLetter();
  } else {
    feedbackText.innerText = "You guessed " + letter1 + ". Try Again!";
  }
}

function increasePlayerScore() {
  playerScore += pointsPerAnswer;
  score.innerText = "Score: " + playerScore;
}

