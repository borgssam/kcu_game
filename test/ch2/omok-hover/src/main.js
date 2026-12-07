// src/main.js
import "./style.css";
import {
  pixelToIntersection,
  formatCoord,
  createGameState,
  placeStone,
  undoMove,
  CANVAS_SIZE,
} from "./board.js";
import { setupHiDpiCanvas, drawBoard } from "./renderer.js";

const canvas = document.querySelector("#omokCanvas");
const turnText = document.querySelector("#turnText");
const undoBtn = document.querySelector("#undoBtn");
const resetBtn = document.querySelector("#resetBtn");

const ctx = setupHiDpiCanvas(canvas);
let state = createGameState();

let hoverPoint = null;

function render() {
  drawBoard(ctx, state, hoverPoint);
  if(hoverPoint) {
    const label = formatCoord(hoverPoint.row, hoverPoint.col);
    turnText.textContent = `현재 위치: ${label} (${hoverPoint.row},${hoverPoint.col})`;

  } else {
    turnText.textContent = "현재 위치: 바둑판 밖";
  }

}

undoBtn.addEventListener("click", () => {
  alert('here2');
  if (undoMove(state)) {
  alert('here3');
    render();
  }
});

resetBtn.addEventListener("click", () => {
  state = createGameState();

  render();
});

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * CANVAS_SIZE / rect.width,
    y: (event.clientY - rect.top) * CANVAS_SIZE / rect.height,
  };
}

canvas.addEventListener("mousemove", (event) => {
  const point = getCanvasPoint(event);
  hoverPoint = pixelToIntersection(point.x, point.y);
  render();
});

canvas.addEventListener("mouseleave", () => {
  hoverPoint = null;
  render();
});

canvas.addEventListener("click", (event) => {
  const point = getCanvasPoint(event);
  const pos = pixelToIntersection(point.x, point.y);
  if (!pos) return;

  if (placeStone(state, pos.row, pos.col)) {
    render();
  }
});

render();