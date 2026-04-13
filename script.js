const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let mode = "";

let xScore = 0;
let oScore = 0;

const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function setMode(m) {
    mode = m;
    restartGame();
    gameActive = true;
    statusText.textContent = "Player X Turn";
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        let index = cell.dataset.index;

        if (board[index] || !gameActive) return;

        makeMove(index, currentPlayer);

        if (mode === "ai" && currentPlayer === "O" && gameActive) {
            setTimeout(aiMove, 300);
        }
    });
});

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;

    if (checkWinner(player)) {
        highlightWin(player);
        statusText.textContent = `${player} Wins!`;
        updateScore(player);
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

function checkWinner(player) {
    return winConditions.some(cond => 
        cond.every(i => board[i] === player)
    );
}

function highlightWin(player) {
    winConditions.forEach(cond => {
        if (cond.every(i => board[i] === player)) {
            cond.forEach(i => cells[i].classList.add("win"));
        }
    });
}

function updateScore(player) {
    if (player === "X") {
        xScore++;
        document.getElementById("xScore").textContent = xScore;
    } else {
        oScore++;
        document.getElementById("oScore").textContent = oScore;
    }
}

// 🔥 MINIMAX AI
function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";
            let score = minimax(board, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    makeMove(move, "O");
}

function minimax(board, isMaximizing) {
    if (checkWinner("O")) return 1;
    if (checkWinner("X")) return -1;
    if (!board.includes("")) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = "O";
                let score = minimax(board, false);
                board[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = "X";
                let score = minimax(board, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function restartGame() {
    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameActive = false;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });

    statusText.textContent = "Choose Mode";
}