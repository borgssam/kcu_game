// src/main.js
import "./style.css";
import {
  createGameState,
  pixelToIntersection,
  placeStone,
  undoMove,
  getStoneName,
} from "./board.js";
import { setupHiDpiCanvas, renderOmok } from "./renderer.js";


//객체 연결하기
const canvas = document.querySelector("#omokCanvas");
const turnText = document.querySelector("#turnText");
const undoBtn = document.querySelector("#undoBtn");
const resetBtn = document.querySelector("#resetBtn");

const ctx = setupHiDpiCanvas(canvas);
let state = createGameState();//새게임 만들기

function render() {
  renderOmok(ctx,state);
  turnText.textContent = `현재차례: ${getStoneName(state.turn)} (${state.history.length}수)`;
}
//이벤트처리: 한수무르기
undoBtn.addEventListener("click",
  (event) =>{
    if(undoMove(state)) {
      render();
    }

  }

);


//이벤트처리: 다시시작
resetBtn.addEventListener("click",
  (event) =>{
    state = createGameState();
    render();
  }

);


//이벤트처리: 마우스착수
canvas.addEventListener("click",
  (event)=>{
    const p = getCanvasPoint(event);
    const pos = pixelToIntersection(p.x, p.y);
    if(!pos) return;

    if(placeStone(state, pos.row, pos.col)) {
      render();
    }

  }

);

function getCanvasPoint(event){
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };

}

//이벤트처리: 마우스이동
canvas.addEventListener("mousemove",
  (event)=>{
    const p = getCanvasPoint(event);
    state.hover = pixelToIntersection(p.x, p.y);
    render();
  }

);

//이벤트처리: 무우스 오목판 떠나기
canvas.addEventListener("mouseleave",
  (event)=>{
    state.hover = null
    render();
  }

);


render();

