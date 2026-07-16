const cells = Array.from(document.querySelectorAll('.cell'));
const statusElement = document.getElementById('status');
const restartButton = document.getElementById('restartBtn');
const xScoreElement = document.getElementById('x-score');
const oScoreElement = document.getElementById('o-score');
const drawScoreElement = document.getElementById('draw-score');

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
let winningLine = [];
let scores = {
  X: 0,
  O: 0,
  draws: 0
};

function updateStatus(message) {
  statusElement.textContent = message;
}

function updateScoreboard() {
  xScoreElement.textContent = scores.X;
  oScoreElement.textContent = scores.O;
  drawScoreElement.textContent = scores.draws;
}

function setBoardEnabled(enabled) {
  cells.forEach((cell) => {
    cell.disabled = !enabled;
  });
}

function highlightWinningCells(line) {
  line.forEach((index) => {
    cells[index].classList.add('winning');
  });
}

function checkForWinner(player) {
  const matchingLine = winningCombinations.find((combination) =>
    combination.every((index) => board[index] === player)
  );

  if (matchingLine) {
    winningLine = matchingLine;
    return true;
  }

  winningLine = [];
  return false;
}

function switchPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function endGame(winner) {
  gameActive = false;
  setBoardEnabled(false);

  if (winner === 'draw') {
    updateStatus("It's a draw!");
    scores.draws += 1;
  } else {
    updateStatus(`Player ${winner} wins!`);
    scores[winner] += 1;
    highlightWinningCells(winningLine);
  }

  updateScoreboard();
}

function resetBoard() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  winningLine = [];

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.classList.remove('filled', 'winning');
    cell.dataset.value = '';
  });

  setBoardEnabled(true);
  updateStatus("Player X's turn");
}

function handleCellClick(event) {
  if (!gameActive) {
    return;
  }

  const clickedCell = event.currentTarget;
  const cellIndex = Number(clickedCell.dataset.index);

  if (board[cellIndex] !== '') {
    return;
  }

  board[cellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.classList.add('filled');
  clickedCell.dataset.value = currentPlayer;

  if (checkForWinner(currentPlayer)) {
    endGame(currentPlayer);
    return;
  }

  if (board.every((value) => value !== '')) {
    endGame('draw');
    return;
  }

  switchPlayer();
}

cells.forEach((cell) => {
  cell.addEventListener('click', handleCellClick);
});

restartButton.addEventListener('click', resetBoard);

updateScoreboard();
updateStatus("Player X's turn");
