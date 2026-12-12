let compScore = 0;
let playerScore = 0;

function getComputerChoice() {
    const num = Math.floor(Math.random() * 3);

    if (num === 0) return "rock";
    else if (num === 1) return "paper";
    else return "scissors";
}

function Score(compChoice, playerChoice) {
    // Prevent further rounds once a player reaches 5 points
    if (compScore >= 5 || playerScore >= 5) return;

    if (compChoice === playerChoice) {
        console.log("It's a draw!");
    } else if (compChoice === "rock" && playerChoice === "paper") {
        playerScore++;
    } else if (compChoice === "paper" && playerChoice === "rock") {
        compScore++;
    } else if (compChoice === "scissors" && playerChoice === "paper") {
        compScore++;
    } else if (compChoice === "paper" && playerChoice === "scissors") {
        playerScore++;
    } else if (compChoice === "rock" && playerChoice === "scissors") {
        compScore++;
    } else if (compChoice === "scissors" && playerChoice === "rock") {
        playerScore++;
    }

    const CScore = document.querySelector("#compScore");
    const PScore = document.querySelector("#playerScore");
    CScore.textContent = `${compScore}`;
    PScore.textContent = `${playerScore}`;

    const choice = document.querySelector("#choices");
    choice.textContent = `Computer Chose: ${compChoice} | Player Chose: ${playerChoice}`;

    // Check for the match winner after each round
    if (compScore >= 5 || playerScore >= 5) {
        const result = document.querySelector("#result");
        result.textContent = `Congratulations!! The winner is ${playerScore >= 5 ? "Player" : "Computer"}`;
    }
}

function playgame() {
    const rock = document.querySelector("#rock");
    rock.addEventListener("click", () => Score(getComputerChoice(), "rock"));

    const scissors = document.querySelector("#scissors");
    scissors.addEventListener("click", () => Score(getComputerChoice(), "scissors"));

    const paper = document.querySelector("#paper");
    paper.addEventListener("click", () => Score(getComputerChoice(), "paper"));
}

playgame();