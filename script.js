let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.getElementById("msg");

const userScoreMsg = document.getElementById("user-score");
const compScoreMsg = document.getElementById("comp-score");

const genCompChoice = () => {
    let options = ["rock" , "paper" , "scissors"];
    const idx = Math.floor(Math.random() * 3);
    return options[idx];
}

const drawGame = () => {
    console.log("Game was draw.");
    msg.innerText = "Game was draw :/";
    msg.style.backgroundColor = "grey";
}

const showWinner = (userWin) => {
    if (userWin) {
        console.log("You win.");
        msg.innerText = `You win :)`;
        msg.style.backgroundColor = "green";
        userScore++;
        userScoreMsg.innerText = userScore;
    }
    else {
        console.log("You lose.");
        msg.innerText = `You lose :(`;
        msg.style.backgroundColor = "red";
        compScore++;
        compScoreMsg.innerText = compScore;
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    console.log(`User choice was ${userChoice}.`);
    console.log(`Comp choice was ${compChoice}.`);

    if (userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "rock") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner (userWin);
    }
};

choices.forEach ((choice) => {
    choice.addEventListener ("click" , () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
})