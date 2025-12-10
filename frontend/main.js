const cells = Array.from(document.querySelectorAll(".cell"));
const statusLabel = document.getElementById("status");
const resetBtn = document.getElementById("reset-btn");
const winModal = document.getElementById("win-modal");
const resultModal = document.getElementById("result-modal");
const promoCodeEl = document.getElementById("promo-code");
const playAgainWinBtn = document.getElementById("play-again-win");
const playAgainBtn = document.getElementById("play-again");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");

const state = {
  board: Array(9).fill(null),
  gameOver: false,
};

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function renderBoard() {
  cells.forEach((cell, idx) => {
    const value = state.board[idx];
    cell.innerHTML = "";
    if (value === "X") {
      cell.innerHTML = `<img src="assets/icons/cross.svg" alt="X">`;
    } else if (value === "O") {
      cell.innerHTML = `<img src="assets/icons/circle.svg" alt="O">`;
    }
  });
}

function setStatus(text) {
  statusLabel.textContent = text;
}

function checkWinner() {
  for (const [a, b, c] of winningLines) {
    if (state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]) {
      return state.board[a];
    }
  }

  if (state.board.every(Boolean)) {
    return "draw";
  }
  return null;
}

function handleCellClick(event) {
  const idx = Number(event.currentTarget.dataset.index);
  if (state.gameOver || state.board[idx]) return;

  state.board[idx] = "X";
  renderBoard();

  const result = checkWinner();
  if (result) {
    return endGame(result);
  }

  setStatus("Ход компьютера…");
  setTimeout(computerMove, 500);
}

function computerMove() {
  const available = state.board
    .map((value, idx) => (value ? null : idx))
    .filter((v) => v !== null);

  if (!available.length) {
    return endGame("draw");
  }

  const choice = available[Math.floor(Math.random() * available.length)];
  state.board[choice] = "O";
  renderBoard();

  const result = checkWinner();
  if (result) {
    endGame(result);
  } else {
    setStatus("Ваш ход");
  }
}

async function endGame(result) {
  state.gameOver = true;

  if (result === "X") {
    setStatus("Победа! Получаем промокод…");
    await sendWin();
  } else if (result === "O") {
    setStatus("Компьютер победил");
    await sendLose("Компьютер был удачлив. Попробуйте реванш!");
  } else {
    setStatus("Ничья");
    await sendLose("Ничья. Сыграем ещё?");
  }
}

async function sendWin() {
  try {
    const res = await fetch("/api/win", { method: "POST" });
    if (!res.ok) throw new Error("Failed request");
    const data = await res.json();
    promoCodeEl.textContent = data.code || "XXXXX";
  } catch (err) {
    promoCodeEl.textContent = "XXXXX";
    console.error("Win request failed", err);
  } finally {
    winModal.classList.remove("hidden");
  }
}

async function sendLose(message) {
  try {
    await fetch("/api/lose", { method: "POST" });
  } catch (err) {
    console.error("Lose request failed", err);
  } finally {
    resultTitle.textContent = message.includes("Ничья") ? "Ничья" : "Попробуйте снова";
    resultMessage.textContent = message;
    resultModal.classList.remove("hidden");
  }
}

function resetGame() {
  state.board = Array(9).fill(null);
  state.gameOver = false;
  renderBoard();
  setStatus("Ваш ход");
  winModal.classList.add("hidden");
  resultModal.classList.add("hidden");
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);
playAgainWinBtn.addEventListener("click", resetGame);

renderBoard();

