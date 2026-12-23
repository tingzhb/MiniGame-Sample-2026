// Variables
const letterBank = ["a", "b", "c", "d", "e", "f", "g"];
let chosenLetter;

let pointsPerAnswer = 100;
let pointsPenalty = 10;
let playerScore = 0;

let roundsPerGame = 5;
let roundsCompleted = 0;

// DOM
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedbackText = document.getElementById("feedbackText");
const score = document.getElementById("score");

const playerNameInput = document.getElementById("playerName");
const submitButton = document.getElementById("submitScore");

// Event Listeners
guessButton.addEventListener("click", () => {
  checkGuess(guessInput.value, chosenLetter);
});

submitButton.addEventListener("click", () => {
  submitScore();
})


// Page Loads
selectNewLetter();
playerNameInput.hidden = true;
submitButton.hidden = true;


// Functions
function selectNewLetter() {
  let randomNumber = Math.floor(Math.random() * letterBank.length);
  chosenLetter = letterBank[randomNumber];
}

function checkGuess(letter1, letter2) {
  if (letter1 === letter2) {
    feedbackText.innerText = "Well Done! Correct letter was " + letter2 + ". +" + pointsPerAnswer + " points. Guess Again!";
    increasePlayerScore();
    selectNewLetter();
    roundsCompleted++;

    if (roundsCompleted >= roundsPerGame) {
      feedbackText.innerText = "Well Done! Correct letter was " + letter2 + ". Game Over!";
      guessInput.hidden = true;
      guessButton.hidden = true;
      playerNameInput.hidden = false;
      submitButton.hidden = false;
    }
  } else {
    feedbackText.innerText = "You guessed " + letter1 + ". -" + pointsPenalty + " points. Try Again!";
    decreasePlayerScore();
  }
}

function increasePlayerScore() {
  playerScore += pointsPerAnswer;
  score.innerText = "Score: " + playerScore;
}

function decreasePlayerScore() {
  playerScore -= pointsPenalty;
  score.innerText = "Score: " + playerScore;
}

function submitScore() {
  console.log("Player Name: " + playerNameInput.value);
  console.log("Player Score: " + playerScore);

  // TODO: Connect to API Endpoint for score submission.
}

// TODO: Get Scoreboard?
