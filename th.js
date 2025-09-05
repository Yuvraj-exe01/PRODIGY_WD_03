const cells = Array(9).fill(null);
const board = document.getElementById("gameBoard");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const modeRadios = document.querySelectorAll("input[name='mode']");

let currentPlayer = "X";
let gameActive = true;
let mode = "2p"; // default mode

// Winning combinations
const winConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Create the board dynamically
function createBoard() {
  board.innerHTML = "";
  cells.fill(null);
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleCellClick);
    board.appendChild(cell);
  }
}

function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (cells[index] || !gameActive) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell)) {
    statusText.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;

  // If AI mode and it's AI's turn
  if (mode === "ai" && currentPlayer === "O" && gameActive) {
    setTimeout(aiMove, 500); // small delay for realism
  }
}

function aiMove() {
  // AI picks a random empty cell
  let emptyIndices = cells
    .map((val, idx) => (val === null ? idx : null))
    .filter(v => v !== null);

  if (emptyIndices.length === 0) return;

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

  cells[randomIndex] = "O";
  const cellDiv = document.querySelector(`[data-index='${randomIndex}']`);
  cellDiv.textContent = "O";

  if (checkWin()) {
    statusText.textContent = "AI Wins! 🤖";
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell)) {
    statusText.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = "X";
  statusText.textContent = `Player X's Turn`;
}

function checkWin() {
  return winConditions.some(condition => {
    return condition.every(index => cells[index] === currentPlayer);
  });
}

restartBtn.addEventListener("click", () => {
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player X's Turn`;
  createBoard();
});

// Mode selection event
modeRadios.forEach(radio => {
  radio.addEventListener("change", (e) => {
    mode = e.target.value;
    restartBtn.click(); // restart game when mode changes
  });
});

// Initialize game
createBoard();
