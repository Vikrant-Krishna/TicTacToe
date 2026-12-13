const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset");
const newGameBtn = document.querySelector("#start");

const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } 
        else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        count++;

        checkWinner();
    });
});


const checkWinner = () => {

    for (let pattern of winPatterns) {

        const pos1 = boxes[pattern[0]].innerText;
        const pos2 = boxes[pattern[1]].innerText;
        const pos3 = boxes[pattern[2]].innerText;

        if (
            pos1 !== "" &&
            pos2 !== "" &&
            pos3 !== ""
        ) {

            if (
                pos1 === pos2 &&
                pos2 === pos3
            ) {

                showWinner(pos1);
                return;
            }
        }
    }

    if (count === 9) {
        showDraw();
    }
};


const showWinner = (winner) => {

    msg.innerText = `Congratulations! Winner is ${winner}`;
    // msg.innerText =`Vikrant, is winner`;
    msgContainer.classList.remove("hide");

    disableBoxes();
};

const showDraw = () => {

    msg.innerText = "Game Draw!";

    msgContainer.classList.remove("hide");

    disableBoxes();
};


const disableBoxes = () => {

    boxes.forEach((box) => {
        box.disabled = true;
    });
};


const enableBoxes = () => {

    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};


// -------------------------
// Reset Game
// -------------------------

const resetGame = () => {

    turnO = true;
    count = 0;

    enableBoxes();

    msgContainer.classList.add("hide");
};

resetBtn.addEventListener("click", resetGame);

newGameBtn.addEventListener("click", resetGame);