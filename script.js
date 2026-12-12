
let compChoice, playerChoice;

function getComputerChoice() {
    const num = Math.floor(Math.random() * 3);

    if (num === 0) return "rock";
    else if (num === 1) return "paper";
    else return "scissors";
}

function getHumanChoice() {
    const choice = parseInt(
        prompt("Enter the number corresponding to your choice:\n0. Rock\n1. Paper\n2. Scissors")
    );

    if (choice === 0) return "rock";
    else if (choice === 1) return "paper";
    else if (choice === 2) return "scissors";
    else {
        console.log("Invalid choice. Try again.");
        return getHumanChoice();
    }
}

let compScore = 0, playerScore = 0;

function Score() {
    compChoice = getComputerChoice();
    playerChoice = getHumanChoice();

    if (compChoice === playerChoice) {
        console.log("It's a draw!");
    }

    else if (compChoice === "rock" && playerChoice === "paper") {
        playerScore++;
    }

    else if (compChoice === "paper" && playerChoice === "rock") {
        compScore++;
    }

    else if (compChoice === "scissors" && playerChoice === "paper") {
        playerScore++;
    }

    else if (compChoice === "paper" && playerChoice === "scissors") {
        playerScore++;
    }

    else if (compChoice === "rock" && playerChoice === "scissors") {
        compScore++;
    }

    else if (compChoice === "scissors" && playerChoice === "rock") {
        playerScore++;
    }

    console.log(`Computer chose ${compChoice}, you chose ${playerChoice}`);
}

function playgame() {
    for (let i = 0; i < 5; i++) {
        console.log(`Round ${i + 1}`);
        Score();
        console.log(`Player score: ${playerScore} | Computer score: ${compScore}`);
    }

    if (playerScore > compScore) {
        console.log("You win the game!");
    }
    else if (compScore > playerScore) {
        console.log("Computer wins the game!");
    }
    else {
        console.log("The game is a tie!");
    }
}

playgame();
