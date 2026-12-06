// src/renderer.js
import {
  BOARD_SIZE,
  EMPTY,
  BLACK,
  PADDING,
  CELL_SIZE,
  CANVAS_SIZE,
  COL_LABELS,
  STAR_POINTS,
} from "./board.js";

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

function drawStone(ctx, row, col, stone, isPreview = false) {
  const x = PADDING + col * CELL_SIZE;
  const y = PADDING + row * CELL_SIZE;
  const radius  = CELL_SIZE * 0.44;

  ctx.save();
  ctx.globalAlpha = isPreview ? 0.45 : 1;
  const grad = ctx.createRadialGradient(
    x - radius * 0.35,
    y - radius * 0.35,
    radius * 0.05,
    x,
    y,
    radius
  );

  if (stone === BLACK) {
    grad.addColorStop(0, "#52525b");
    grad.addColorStop(1, "#09090b");
  } else {
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#cbd5e1");
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

}

export function drawBoard(ctx, state, hoverPoint) {
  ctx.fillStyle = "#e6be7a";
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  ctx.strokeStyle = "#8c5a2b";
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, CANVAS_SIZE - 8, CANVAS_SIZE - 8);

  const start = PADDING;
  const end = PADDING + CELL_SIZE * (BOARD_SIZE - 1);

  ctx.strokeStyle = "#5c3d1e";
  ctx.lineWidth = 1;
  for (let i = 0; i < BOARD_SIZE; i = i + 1) {
    const pos = PADDING + i * CELL_SIZE;
    ctx.beginPath();
    ctx.moveTo(start, pos);
    ctx.lineTo(end, pos);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(pos, start);
    ctx.lineTo(pos, end);
    ctx.stroke();
  }

  ctx.fillStyle = "#3b2610";
  for (const point of STAR_POINTS) {
    const x = PADDING + point[1] * CELL_SIZE;
    const y = PADDING + point[0] * CELL_SIZE;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#5c3d1e";
  ctx.font = "12px Malgun Gothic, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < BOARD_SIZE; i = i + 1) {
    const pos = PADDING + i * CELL_SIZE;
    ctx.fillText(COL_LABELS[i], pos, 20);
    ctx.fillText(String(i + 1), 18, pos);
  }
  
  // 2. 놓인 돌 모두 그리기
  for (let row = 0; row < BOARD_SIZE; row = row + 1) {
    for (let col = 0; col < BOARD_SIZE; col = col + 1) {
      const stone = state.board[row][col];
      if (stone !== EMPTY) {
        drawStone(ctx, row, col, stone);
      }
    }
  }
  // 3. 마지막 착수 지점에 빨간 점 표시
  if (state.history.length > 0) {
    const last = state.history[state.history.length - 1];
    const x = PADDING + last.col * CELL_SIZE;
    const y = PADDING + last.row * CELL_SIZE;
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }


  // 마우스가 올라간 빈 교차점에 현재 턴의 돌을 미리보기로 그린다.
  if (hoverPoint && state.board[hoverPoint.row][hoverPoint.col] === EMPTY) {
    drawStone(ctx, hoverPoint.row, hoverPoint.col, state.turn, true);
  }
}
