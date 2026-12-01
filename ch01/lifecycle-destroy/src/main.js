// src/main.js
import "./style.css";
import { mount, getActiveLoopCount } from "./dodgeGame.js";

const container = document.querySelector("#gameContainer");
const mountBtn = document.querySelector("#mountBtn");
const unmountBtn = document.querySelector("#unmountBtn");
const lockBtn = document.querySelector("#lockBtn");
const loopCountEl = document.querySelector("#loopCount");

let currentGame = null;
let inputLocked = false;

function updateLoopBadge(count) {
  loopCountEl.textContent = `실행 중인 루프: ${count}개`;
}

function mountGame() {
  // 이미 떠 있는 게임이 있으면 먼저 깨끗이 정리한다
  if (currentGame) {
    currentGame.destroy();
    currentGame = null;
  }

  currentGame = mount(container, {
    onLoopChange: updateLoopBadge,
  });

  // [임시 주석처리] dodgeGame.js의 mount()가 아직 객체를 return하지 않아
  // currentGame이 undefined → "Cannot read properties of undefined (reading 'setInputEnabled')" 에러 발생.
  // mount()가 { destroy, setInputEnabled }를 반환하도록 구현한 뒤 주석을 해제할 것.
  // currentGame.setInputEnabled(!inputLocked);
}

mountBtn.addEventListener("click", mountGame);

unmountBtn.addEventListener("click", () => {
  if (currentGame) {
    currentGame.destroy();
    currentGame = null;
  }
  container.textContent = "게임이 언마운트되었습니다. '게임 마운트' 버튼을 눌러 다시 시작하세요.";
  updateLoopBadge(getActiveLoopCount());
});

lockBtn.addEventListener("click", () => {
  inputLocked = !inputLocked;
  lockBtn.textContent = inputLocked ? "키 입력 잠금: 잠김" : "키 입력 잠금: 해제됨";
  if (currentGame) {
    currentGame.setInputEnabled(!inputLocked);
  }
});

// 처음 열면 바로 마운트해 보여 준다
mountGame();
