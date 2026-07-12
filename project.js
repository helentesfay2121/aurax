let humanScore=0;
let computerScore=0;
function getComputerChoice(){
    let computerChoice=Math.floor(Math.random() *3);
    if(computerChoice===0){
        return "rock";}
    else if(computerChoice===1){
        return "paper";}
        else{
            return "scissors";}
}

function getHumanChoice(){
    let humanChoice=prompt("enter rock,paper,scissors");
    if (humanChoice===null){
        return null;
    }
    humanChoice=humanChoice.toLowerCase();
    return humanChoice;
}
function playRound(humanChoice,computerChoice){
    if(humanChoice===computerChoice){
        console.log("It is tie!")
    }
    else if (humanChoice==="rock"&& computerChoice==="scissors"){
        console.log("you win! rock beats secissors")
        humanScore++;
     }
   else if (humanChoice==="scissors"&& computerChoice==="paper"){
        console.log("you win! scissors beats paper")
        humanScore++;
   }
   else if (humanChoice==="paper"&& computerChoice==="rock"){
        console.log("you win! paper beats rock")
        humanScore++;
    }
    else{
        console.log("sorry, you lose!")
        computerScore++;
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        console.log("Round: " + (i + 1));
        console.log("Human:", humanSelection);
        console.log("Computer:", computerSelection);

        playRound(humanSelection, computerSelection);
    }

    console.log("Final Score:");
    console.log("Human:", humanScore);
    console.log("Computer:", computerScore);

    if (humanScore > computerScore) {
        console.log("🎉 Congratulations! You win the game!");
    } else if (computerScore > humanScore) {
        console.log("😢 Sorry! The computer wins the game.");
    } else {
        console.log("🤝 The game is a tie!");
    }
}
playGame();