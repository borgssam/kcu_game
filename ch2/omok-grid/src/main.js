import "./style.css";
import {setupHIDpiCanvas, drawBoardBackground} from "./renderer.js";
import {pixelToIntersection} from "./board.js";

const canvas = document.querySelector("#omokCanvas");
const ctx = setupHIDpiCanvas(canvas);
let hoverPoint = null;

//마우스이벤트 켄버스안에서 마우스 이동시
canvas.addEventListener("mousemove",
  (event) =>{
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    hoverPoint = pixelToIntersection(x,y);
    render();

  }
);

//마우스이벤트 캔버스 밖으로 마우스 이동시
canvas.addEventListener("mouseleave",
  (event) =>{
    hoverPoint = null;
    render();
  }
);


function render() {
  drawBoardBackground(ctx,hoverPoint);
}

render();