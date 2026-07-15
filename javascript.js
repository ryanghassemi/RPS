//*for computer choice*
//SET random number btwn 1-3
//CASE random number of
//1: return "ROCK"
//2: return "PAPER"
//3: return "SCISSORS"

function getComputerChoice() {
    let random = Math.floor(Math.random() * 3) + 1
    switch (random) {
        case 1:
            return "ROCK";
            break;
        case 2:
            return "PAPER";
            break;
        case 3:
            return "SCISSORS";
            break;
    }
}

//*for player choice*
//GET player input
//RETURN input

function getHumanChoice() {
    return prompt("CHOOSE ROCK PAPER OR SCISSORS").toUpperCase();
}

//*round logic*
//GET computer choice and player choice
//COMPARE choices to determine winner
//IF computer choice == player choice THEN
//  DISPLAY "it's a tie"
//IF computer choice == rock AND player choice == paper THEN
//  DISPLAY "paper beats rock"
//  INCREMENT human score
//ELSE
//  DISPLAY "scissors loses to rock"
//  INCREMENT computer score
//IF computer choice == paper AND player choice == scissors THEN
//  DISPLAY "scissors beats paper"
//  INCREMENT human score
//ELSE
//  DISPLAY "rock loses to paper"
//  INCREMENT computer score
//IF computer choice == scissors AND player choice == rock THEN
//  DISPLAY "rock beats scissors"
//  INCREMENT human score
//ELSE
//  DISPLAY "paper loses to scissors"
//  INCREMENT computer score



//*game logic*
//play five rounds
//DISPLAY human score and computer score after each round
//after 5 rounds:
//IF human score == computer score THEN
//  DISPLAY "you tied:|"
//ELSE IF human score > computer score THEN
//  DISPLAY "you win:D"
//ELSE DISPLAY "you lose:["

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(computerChoice, humanChoice) {
        if (computerChoice === humanChoice) {
            return console.log("TIE");
        }

        if (computerChoice === "ROCK" && humanChoice === "PAPER") {
            humanScore += 1;
            return console.log("PAPER BEATS ROCK");   
        } else if (computerChoice === "ROCK") {
            computerScore += 1;
            return console.log("SCISSORS LOSES TO ROCK");   
        }

        if (computerChoice === "PAPER" && humanChoice === "SCISSORS") {
            humanScore += 1;
            return console.log("SCISSORS BEATS PAPER");
        } else if (computerChoice === "PAPER") {
            computerScore += 1;
            return console.log("ROCK LOSES TO PAPER");
        }

        if (computerChoice === "SCISSORS" && humanChoice === "ROCK") {
            humanScore += 1;
            return console.log("ROCK BEATS SCISSORS");
        } else if (computerChoice === "SCISSORS") {
            computerScore += 1;
            return console.log("PAPER LOSES TO SCISSORS");
        }
    }
    
    for (let i = 0; i < 5; i++) {
        playRound(getComputerChoice(), getHumanChoice());
        console.log(`YOUR SCORE: ${humanScore} COMPUTER SCORE: ${computerScore}`);
    }

    return humanScore === computerScore ? console.log("IT'S A TIE:|") :
        humanScore > computerScore ? console.log("YOU WIN:D") : console.log("YOU LOSE:[");
}
