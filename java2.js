let humanScore = 0;
let computerScore = 0;

const results = document.getElementById('results');
const score = document.getElementById('score');


function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(player, computer) {
  let message = '';

  if (player === computer) {
    message = "It's a tie!";
  } else if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    humanScore++;
    message = `You win! ${player} beats ${computer}`;
  } else {
    computerScore++;
    message = `You lose! ${computer} beats ${player}`;
  }

  results.textContent = message;
  score.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

  if (humanScore === 5) {
    results.textContent = 'You won the game!';
    disableButtons();
    console.log(message);

  } else if (computerScore === 5) {
    results.textContent = 'Computer won the game!';
    disableButtons();
    console.log(message);
  }
}

function disableButtons() {
  document.getElementById('rock').disabled = true;
  document.getElementById('paper').disabled = true;
  document.getElementById('scissors').disabled = true;
}

document.getElementById('rock').addEventListener('click', () => playRound('rock', getComputerChoice()));
document.getElementById('paper').addEventListener('click', () => playRound('paper', getComputerChoice()));
document.getElementById('scissors').addEventListener('click', () => playRound('scissors', getComputerChoice()));
