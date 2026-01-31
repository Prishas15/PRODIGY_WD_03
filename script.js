let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const resetBtn = document.getElementById("reset");
cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);
function handleClick(e) {
const index = e.target.dataset.index;
if (board[index] !== "" || !gameActive) return;
board[index] = currentPlayer;
e.target.textContent = currentPlayer;
if (checkWin()) {
status.textContent = `Player ${currentPlayer} wins!`;
gameActive = false;
return;
}
if (!board.includes("")) {
status.textContent = "It's a draw!";
gameActive = false;
return;
}
currentPlayer = currentPlayer === "X" ? "O" : "X";
status.textContent = `Player ${currentPlayer}'s turn`;
}
function checkWin() {
const winPatterns = [
[0,1,2],[3,4,5],[6,7,8], // rows
[0,3,6],[1,4,7],[2,5,8], // cols
[0,4,8],[2,4,6] // diagonals
];
return winPatterns.some(pattern =>
pattern.every(index => board[index] === currentPlayer)
);
}
function resetGame() {
board = ["", "", "", "", "", "", "", "", ""];
cells.forEach(cell => cell.textContent = "");
currentPlayer = "X";
gameActive = true;
status.textContent = "Player X's turn";
}