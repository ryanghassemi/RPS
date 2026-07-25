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
    let humanScore = 0;
    let computerScore = 0;
function playGame() {
    humanScore = 0;
    computerScore = 0;
    function playRound(computerChoice, humanChoice) {

        if (computerChoice === humanChoice) {
            results.textContent = `TIE`;
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;
        }

        if (computerChoice === "ROCK" && humanChoice === "PAPER") {
            humanScore += 1;
            results.textContent = `PAPER BEATS ROCK`; 
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        } else if (computerChoice === "ROCK") {
            computerScore += 1;
            results.textContent = `SCISSORS LOSES TO ROCK`; 
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        }

        if (computerChoice === "PAPER" && humanChoice === "SCISSORS") {
            humanScore += 1;
            results.textContent = `SCISSORS BEATS PAPER`;
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        } else if (computerChoice === "PAPER") {
            computerScore += 1;
            results.textContent = `ROCK LOSES TO PAPER`;
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        }

        if (computerChoice === "SCISSORS" && humanChoice === "ROCK") {
            humanScore += 1;
            results.textContent = `ROCK BEATS SCISSORS`;
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        } else if (computerChoice === "SCISSORS") {
            computerScore += 1;
            results.textContent = `PAPER LOSES TO SCISSORS`;
            score.textContent = `COMPUTER: ${computerScore} PLAYER: ${humanScore}`;

        }

        if (humanScore >= 5) {
            results.textContent = `YOU WIN:D`;
        } else if (computerScore >= 5) {
            results.textContent = `YOU LOSE:(`;
        }  
        
    }
    

    const rockBtn = document.querySelector(`#rock`);
    const paperBtn = document.querySelector(`#paper`);
    const scissorsBtn = document.querySelector(`#scissors`);
    const results = document.querySelector(`#results`);
    const score = document.querySelector(`#score`);
    
    rockBtn.addEventListener(`click`, () => playRound(getComputerChoice(), `ROCK`));
    paperBtn.addEventListener(`click`, () => playRound(getComputerChoice(), `PAPER`));
    scissorsBtn.addEventListener(`click`, () => playRound(getComputerChoice(), `SCISSORS`));

  

  
    
}
playGame()
function endGame() {

}
