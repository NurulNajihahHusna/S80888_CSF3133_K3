// Game state variables
let gameStarted = false;
let currentPlayer = "";
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game
function startGame() {
  const nameInput = document.getElementById("playerName");
  const name = nameInput.value.trim();

  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  currentPlayer = name;
  gameStarted = true;

  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + currentPlayer + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Randomly selects rock, paper, or scissors for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return choices[index];
}

// Plays a single round, updates images, score, colour, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update both choice images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcomeLabel = "";
  let message = "";
  let color = "";

  // Determine winner using if...else
  if (playerChoice === computerChoice) {
    outcomeLabel = "Draw";
    message = "Round " + roundCount + ": It's a Draw! Both chose " + playerChoice + ".";
    color = "grey";
    draws++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcomeLabel = "Win";
    message = "Round " + roundCount + ": " + currentPlayer + " Wins! (" + playerChoice + " beats " + computerChoice + ")";
    color = "green";
    wins++;
  } else {
    outcomeLabel = "Lose";
    message = "Round " + roundCount + ": Computer Wins! (" + computerChoice + " beats " + playerChoice + ")";
    color = "red";
    losses++;
  }

  // Update result text and colour
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = message;
  resultEl.style.color = color;

  // Update scoreboard counts
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Record round outcome in results array
  results.push(outcomeLabel);

  // Append a new row to the history table body
  const tbody = document.querySelector("#history tbody");
  tbody.innerHTML +=
    "<tr>" +
      "<td>" + roundCount + "</td>" +
      "<td>" + playerChoice.toUpperCase() + "</td>" +
      "<td>" + computerChoice.toUpperCase() + "</td>" +
      "<td style='color:" + color + "; font-weight:bold;'>" + outcomeLabel + "</td>" +
    "</tr>";
}

// Calculates and displays total rounds played and rounded win percentage
function showSummary() {
  const totalRounds = results.length;
  let winCount = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const winPercentage = totalRounds > 0 ? Math.round((winCount / totalRounds) * 100) : 0;
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}

// summary
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
  document.querySelector("#history tbody").innerHTML = "";
}