const hands = { rock: "✊", paper: "✋", scissors: "✌️" };
const beats = { rock: "scissors", paper: "rock", scissors: "paper" };

const arena = document.querySelector(".arena");
const youHand = document.getElementById("youHand");
const cpuHand = document.getElementById("cpuHand");
const result = document.getElementById("result");
const youScore = document.getElementById("you");
const cpuScore = document.getElementById("cpu");
const buttons = document.querySelectorAll(".choices button");
const reset = document.getElementById("reset");

let you = 0;
let cpu = 0;

function setBusy(busy) {
  buttons.forEach(b => (b.disabled = busy));
  reset.disabled = busy;
}

function play(move) {
  const moves = Object.keys(hands);
  const cpuMove = moves[Math.floor(Math.random() * moves.length)];

  setBusy(true);
  youHand.textContent = cpuHand.textContent = hands.rock;
  result.textContent = "Rock, paper, scissors…";
  arena.classList.add("shake");

  setTimeout(() => {
    arena.classList.remove("shake");
    youHand.textContent = hands[move];
    cpuHand.textContent = hands[cpuMove];

    if (move === cpuMove) {
      result.textContent = "It’s a tie";
    } else if (beats[move] === cpuMove) {
      you++;
      result.textContent = `You win: ${move} beats ${cpuMove}`;
    } else {
      cpu++;
      result.textContent = `You lose: ${cpuMove} beats ${move}`;
    }

    youScore.textContent = you;
    cpuScore.textContent = cpu;
    setBusy(false);
  }, 600);
}

buttons.forEach(b => b.addEventListener("click", () => play(b.dataset.move)));

reset.addEventListener("click", () => {
  you = cpu = 0;
  youScore.textContent = cpuScore.textContent = 0;
  youHand.textContent = cpuHand.textContent = hands.rock;
  result.textContent = "Pick your move";
});
