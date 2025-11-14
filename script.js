const cells = document.querySelectorAll('[data-cell]');
const gameBoard = document.getElementById('game-board');
let currentPlayer = 'X';
let gameActive = true;
const winningMessageElement = document.createElement('div');
winningMessageElement.id = 'winningMessage';
document.body.appendChild(winningMessageElement);


const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(e) {
    const cell = e.target;

    if (cell.textContent !== '' || !gameActive) {
        return;
    }

    placeMark(cell);
    if (checkWin()) {
        endGame(false);
    } else if (isDraw()) {
        endGame(true);
    } else {
        swapTurns();
    }
}

function endGame(draw) {
    if (draw) {
        winningMessageElement.innerText = 'Draw!';
    } else {
        winningMessageElement.innerText = `${currentPlayer} Wins!`;
    }
    gameActive = false;
}

function isDraw() {
    return [...cells].every(cell => {
        return cell.textContent === 'X' || cell.textContent === 'O';
    });
}

function placeMark(cell) {
    cell.textContent = currentPlayer;
}

function swapTurns() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function checkWin() {
    return winningConditions.some(combination => {
        return combination.every(index => {
            return cells[index].textContent === currentPlayer;
        });
    });
}

cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

const restartButton = document.getElementById('restartButton');
restartButton.addEventListener('click', startGame);

function startGame() {
    cells.forEach(cell => {
        cell.textContent = '';
    });
    winningMessageElement.innerText = '';
    currentPlayer = 'X';
    gameActive = true;
}
