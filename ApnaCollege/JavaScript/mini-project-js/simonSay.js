let gameSeq = [];
let userSeq = [];

let btns = ['red', 'yellow', 'green', 'purple'];
let started = false;
let level = 0;

let h2 = document.querySelector('h2');
document.addEventListener('keypress', function() {
    if (started == false) {
        console.log("Game is started.");
        started = true;

        levelup();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 200);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 200);
}

function levelup() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    //random btn choose
    let randInx = Math.floor(Math.random() * 3);
    let randColor = btns[randInx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq)
    gameFlash(randBtn);
};


function checkAns(idx) {
    // let idx = level - 1;
    if (gameSeq[idx] === userSeq[idx]) {
        if (gameSeq.length == userSeq.length) {
            setTimeout(levelup(), 1000);
        }
    } else {
        h2.innerHTML = `Game Over!! Your score is ${level} Press any key to start again`;
        document.querySelector("body").style.background = 'red'
        setTimeout(function() {
            document.querySelector("body").style.background = 'whiten'
        }, 150);

        reSet();
    }
}

function btnPress() {
    console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
};

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}


function reSet() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
};