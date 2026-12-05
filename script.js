let humanScore = 0;
let computerScore = 0;
const buttons = document.querySelectorAll('.play');
const roundText = document.querySelector('.round-text');
const roundPara = document.createElement('p');
const winnerDiv = document.querySelector('.winner');
roundText.appendChild(roundPara);

const scoreBoard = document.querySelector('.score');
let score = document.createElement('p');

scoreBoard.appendChild(score);

const result = document.querySelector('.result');
let resultText = document.createElement('p');
result.appendChild(resultText);

let winnerPara = document.createElement('p');
winnerDiv.appendChild(winnerPara);

const resetBtn = document.createElement('button');
resetBtn.textContent = 'Reset';

let buttonText = '';



function getComputerChoice() { 
    let randomNum = Math.floor(Math.random() * 3) + 1;
    if(randomNum === 1) {
        return 'Rock';
    } else if( randomNum === 2) {
        return 'Paper';
    } else {
        return 'Scissor';
    }
};

function getHumanChoice(text) {
    if(text === 'Rock') {
        return 'Rock';
    } else if(text === 'Paper') {
        return 'Paper';
    } else if(text === 'Scissor') {
        return 'Scissor';
    } else {
        return ''
    }
};

function playRound(humanChoice, ComputerChoice) {
    if(humanChoice === ComputerChoice) {
         return `You both chose ${humanChoice}, it's a draw!`;
    } else if((humanChoice === 'Rock' && ComputerChoice === 'Scissor')
            || (humanChoice === 'Paper' && ComputerChoice === 'Rock')
            || (humanChoice === 'Scissor' && ComputerChoice === 'Paper')) {

                humanScore++
                return `${humanChoice} beats ${ComputerChoice}, you win!`;

    } else if((ComputerChoice === 'Rock' && humanChoice === 'Scissor')
            || (ComputerChoice === 'Paper' && humanChoice === 'Rock')
            || (ComputerChoice === 'Scissor' && humanChoice === 'Paper')){

            computerScore++
            return `${ComputerChoice} beats ${humanChoice}, computer wins!`
    }
};

function winner() {
    if(humanScore === 5 || computerScore === 5){
        if(humanScore === computerScore) {
            return winnerPara.textContent ='it\'s a draw.'
        } else if(humanScore > computerScore) {
                winnerPara.textContent = `Your score is ${humanScore}, computer's score is ${computerScore} you win.`;
                winnerDiv.appendChild(resetBtn);
        }else {
                winnerPara.textContent =`Computer's score is ${computerScore}, your score is ${humanScore} computer wins.`;
                winnerDiv.appendChild(resetBtn);
        } 
    }
};



buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        buttonText = event.currentTarget.textContent;
        let humanSelection = getHumanChoice(buttonText);
        let computerSelection = getComputerChoice();
        roundPara.textContent = playRound(humanSelection, computerSelection)
        scoreBoard.textContent = `HUMAN: ${humanScore}  ||  COMPUTER: ${computerScore}`;
        winner();
       
        }) 
});

resetBtn.addEventListener('click',() => {
    roundPara.textContent = '';
    scoreBoard.textContent = '';
    resultText.textContent = '';
    score.textContent = '';
    winnerPara.textContent = '';
    resetBtn.style.display = 'none';
});



