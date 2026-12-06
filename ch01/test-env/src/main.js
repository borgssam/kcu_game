import "./style.css";
import {addScore, judgeWinner} from "./gameRules.js";

const scoreText = document.querySelector("#scoreText");
const judgeText = document.querySelector("#judgeText");
const p1PlusBtn = document.querySelector("#p1PlusBtn");
const p2PlusBtn = document.querySelector("#p2PlusBtn");
const forceWinBin = document.querySelector("#forceWinBtn");
const resetBtn = document.querySelector("#resetBtn");

const state = {
  p1: 0,
  p2: 0,
};

function render() {
  scoreText.textContent = `1P: ${state.p1}점 | 2P: ${state.p2}점 (목표: 50점)`;

  const result = judgeWinner(state.p1, state.p2, 50);

  if(!result.finished) {
    judgeText.textContent = "게임 진행 중...";
  } else if(result.isDraw) {
    judgeText.textContent = "무승부!";
  } else {
    judgeText.textContent = `${result.winner === "p1" ? "1P" : "2P"} 승리!`;
  } 

}

p1PlusBtn.addEventListener("click", () => {
  state.p1 = addScore(state.p1, 10, 50);
  render();
});

p2PlusBtn.addEventListener("click", () => {
  state.p2 = addScore(state.p2, 10, 50);
  render();
});

forceWinBin.addEventListener("click", () => {
  state.p1 = 40;
  state.p2 = 40;
  render();
});

resetBtn.addEventListener("click", () => {
  state.p1 = 0;
  state.p2 = 0;
  render();
}); 

render();