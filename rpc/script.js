const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissor = document.getElementById("scissor");
const play = document.getElementById("play");

let choices = [
    "Rock",
    "Paper", 
    "Scissor"
]

function playRound(playerChoice) {
   
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    let result;

    if (playerChoice === computerChoice) {
        result = "It's a draw!";
    } 
    else if (
        (playerChoice === "Rock" && computerChoice === "Scissor") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissor" && computerChoice === "Paper")
    ) {
        result = "You win!";
    } 
    else {
        result = "You lose!";
    }

    let counter = 0;

    if (result === "You win!") {
        counter++;
    }
    else {
        counter = 0;
    }

    console.log(counter);

    play.textContent = `You: ${playerChoice} | Computer: ${computerChoice}\n${result}`;
}

rock.addEventListener("click", () => 
    playRound("Rock"));

paper.addEventListener("click", () => 
    playRound("Paper"));

scissor.addEventListener("click", () => 
    playRound("Scissor"));

