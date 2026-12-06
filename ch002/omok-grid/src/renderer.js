// src/renderer.js
import { 
  BOARD_SIZE,
  PADDING,
  CELL_SIZE,
  CANVAS_SIZE,
  COL_LABELS,
  STAR_POINTS } from "./board.js";


export function setupHiDpiCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = CANVAS_SIZE * dpr;
  canvas.height = CANVAS_SIZE * dpr;
  canvas.style.width = `${CANVAS_SIZE}px`;
  canvas.style.height = `${CANVAS_SIZE}px`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}  
//123
export function drawBoardBackground(ctx) {
  // 1.나무 바둑판 배경
  ctx.fillStyle = "#DEB887"; //버터스카치 색
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // 바깥 테두리 선
  ctx.strockStyle = "#8c5a2b";
  ctx.lineWidth = 3;
  ctx.strokeRect(4,4,CANVAS_SIZE-8,CANVAS_SIZE-8);

  const start = PADDING;
  const end = PADDING + CELL_SIZE * (BOARD_SIZE - 1);

  // 2. 15x15 격자선 그리기
  ctx.strockStyle = "#8c5a2b";
  ctx.lineWidth = 1;

  for(let i = 0; i < BOARD_SIZE; i++) {
    const pos = PADDING + i * CELL_SIZE;
    //가로선
    ctx.beginPath();
    ctx.moveTo(start, pos);
    ctx.lineTo(end, pos);
    ctx.stroke();
    //세로선
    ctx.beginPath();
    ctx.moveTo(pos, start);
    ctx.lineTo(pos, end);
    ctx.stroke();
  }

  // 3. 화점 그리기
  ctx.fillStyle = "#8c5a2b";
  for(const [row, col] of STAR_POINTS) {
    const x = PADDING + col * CELL_SIZE;
    const y = PADDING + row * CELL_SIZE;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. 가로(A~O)와 세로(1~15) 좌표 라벨 그리기
  ctx.fillStyle = "#5c3d1e";
  ctx.font = "12px Malgun Gothic, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for(let i = 0; i < BOARD_SIZE; i++) {
    const pos = PADDING + i * CELL_SIZE;
    ctx.fillText(COL_LABELS[i], pos, 20);
    ctx.fillText(i + 1, 18, pos);
  }


}