// src/main.js
import "./style.css";
import { createMockBridge } from "./mockBridge.js";
import { mount } from "./twoPlayerDemo.js";

const playerSelect = document.querySelector("#playerSelect");
const connectBtn = document.querySelector("#connectBtn");
const disconnectBtn = document.querySelector("#disconnectBtn");
const container = document.querySelector("#gameContainer");
const logList = document.querySelector("#logList");

let currentGame = null;
let currentBridge = null;

function appendLog(text) {
  const item = document.createElement("li");
  item.textContent = text;
  logList.appendChild(item);
  logList.scrollTop = logList.scrollHeight;
}

function disconnect() {
  if (currentGame) {
    currentGame.destroy();
    currentGame = null;
  }
  if (currentBridge) {
    currentBridge.close();
    currentBridge = null;
  }
  container.textContent = "역할을 고르고 '연결 및 시작'을 누르세요.";
}

connectBtn.addEventListener("click", () => {
  disconnect();
  logList.innerHTML = "";

  const playerId = playerSelect.value;
  currentBridge = createMockBridge("demo-room", playerId, {
    onLog: appendLog,
    onResult(result) {
      appendLog(`[결과 보고] 승자: ${result.winnerId.toUpperCase()}`);
    },
  });

  currentGame = mount(container, currentBridge, { playerId });
});

disconnectBtn.addEventListener("click", disconnect);

// 안내 문구 표시
disconnect();