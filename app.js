let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let allBtns = document.querySelectorAll(".btn");
let h3 = document.querySelector("h3");

let highestScore = localStorage.getItem("highestScore") || 0;
h3.innerText = `Highest Score : ${highestScore}`;

document.addEventListener("keypress", () => {
    if (!started) {
        // console.log("Game Started");
        started = !started;

        levelUp();
    }
});

const gameFlash = (btn) => {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 200);
}

const userFlash = (btn) => {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 200);
}

const levelUp = () => {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);

    gameSeq.push(randomColor);
    console.log("Game Sequence : ", gameSeq);

    gameFlash(randomBtn);
}

function reset () {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

function checkSeq (idx) {
    // console.log("current level: ", level);

    if (gameSeq[idx] === userSeq[idx]) {
        if (gameSeq.length === userSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);
        if (highestScore < level) {
            highestScore = level;
            localStorage.setItem("highestScore", highestScore);
        }
        
        h3.innerText = `Highest Score : ${highestScore}`;
        reset();
    }
}

function btnPress () {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    // console.log("User Sequence : ", userSeq);

    checkSeq(userSeq.length - 1);
}

// const btnPress = (e) => {
//     console.log(e.target);
// }

for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}