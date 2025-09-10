let userscore = 0;
let compscore = 0;
let circles = document.querySelectorAll(".circle");
let msg = document.querySelector(".status");
let userScorep = document.querySelector("#u-score");
let compScorep = document.querySelector("#c-score");
let body = document.querySelector("body");

const genCompSel = () => {
    const options = ["rock", "paper", "scissor"];
    const ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
};

const end = () => {
    if (compscore == 5 && userscore<5) {
        console.log("GAME OVER! Computer Beats You 5 Times.");
    }
    else if (userscore == 5 && compscore<5) {
        console.log("CONGRATULATIONS! You beats computer 5 times.");
        let cele=document.createElement("div");
        cele.innerHTML="<i class='fa-regular fa-party-horn'></i>"
    }
};

const playGame = (userselec) => {
    console.log("user choice = ", userselec);
    const compselec = genCompSel();
    console.log("comp choice = ", compselec);
    if (userselec === compselec) {
        console.log("Game was draw. Play Again.");
        msg.innerText = ("Draw! You both selected the same.");
        msg.style.backgroundColor = "rgb(0, 29, 0)";
    }
    else {
        let userWin = true;
        if (userselec === "rock" && compselec === "paper") {
            userWin = false;
            compscore++;
            compScorep.innerText = (compscore);
            console.log("Oops! You Lost This Round.");
            msg.innerText = ("You Lose! Paper beats your rock.");
            msg.style.backgroundColor = "red";
        }
        else if (userselec === "rock" && compselec === "scissor") {
            userWin = true;
            userscore++;
            userScorep.innerText = (userscore);
            console.log("Congratulations! You Won This Round.");
            msg.innerText = ("You Win! your Rock beats Scissor.");
            msg.style.backgroundColor = "green";
        }
        else if (userselec === "paper" && compselec === "rock") {
            userWin = true;
            userscore++;
            userScorep.innerText = (userscore);
            console.log("Congratulations! You Won This Round.");
            msg.innerText = ("You Win! your Paper beats rock.");
            msg.style.backgroundColor = "green";
        }
        else if (userselec === "paper" && compselec === "scissor") {
            userWin = false;
            compscore++;
            compScorep.innerText = (compscore);
            console.log("Oops! You Lost This Round.");
            msg.innerText = ("You Lose! Scissor beats your paper.");
            msg.style.backgroundColor = "red";
        }
        else if (userselec === "scissor" && compselec === "rock") {
            userWin = false;
            compscore++;
            compScorep.innerText = (compscore);
            console.log("Oops! You Lost This Round.");
            msg.innerText = ("You Lose! Rock beats your Scissor.");
            msg.style.backgroundColor = "red";
        }
        else if (userselec === "scissor" && compselec === "paper") {
            userWin = true;
            userscore++;
            userScorep.innerText = (userscore);
            console.log("Congratulations! You Won This Round.");
            msg.innerText = ("You Win! your Scissor beats paper.");
            msg.style.backgroundColor = "green";
        } end();
    }
};
const toPlay= circles.forEach((circle) => {
                circle.addEventListener("click", () => {
                 const userselec = circle.getAttribute("id");
                 playGame(userselec);
    })
});