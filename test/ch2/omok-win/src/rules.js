// src/rules.js
import { BOARD_SIZE, EMPTY, isInside } from "./board.js";

// 가로, 세로, 오른쪽 아래 대각선, 왼쪽 아래 대각선 4개 축
const DIRECTIONS = [
  [0, 1],  // 가로 (→)
  [1, 0],  // 세로 (↓)
  [1, 1],  // 대각선 (↘)
  [1, -1], // 대각선 (↙)
];

// 한쪽 방향(dr, dc)으로 같은 색 돌이 몇 개 이어지는지 좌표 목록을 모아 돌려준다
function collectOneSide(board, startRow, startCol, dr, dc, stone) {
  const cells = [];
  let row = startRow + dr;
  let col = startCol + dc;

  while (isInside(row, col) && board[row][col] === stone) {
    cells.push({ row, col });
    row = row + dr;
    col = col + dc;
  }

  return cells;
}

// 방금 착수한 (row, col) 기준으로 5목이 완성되었는지 검사한다
export function checkWin(board, row, col, stone, exactFive = false) {
  for (const dir of DIRECTIONS) {
    const dr = dir[0];
    const dc = dir[1];

    const forward = collectOneSide(board, row, col, dr, dc, stone);
    const backward = collectOneSide(board, row, col, -dr, -dc, stone);

    // 반대쪽 + 방금 둔 돌 + 정방향을 합쳐 한 줄을 만든다
    const line = [...backward.reverse(), { row, col }, ...forward];

    const isWin = exactFive ? line.length === 5 : line.length >= 5;
    if (isWin) {
      return { won: true, line };
    }
  }

  return { won: false, line: [] };
}

// 바둑판 225칸이 모두 찼는지 확인한다 (무승부 판정)
export function isBoardFull(board) {
  for (let row = 0; row < BOARD_SIZE; row = row + 1) {
    for (let col = 0; col < BOARD_SIZE; col = col + 1) {
      if (board[row][col] === EMPTY) {
        return false;
      }
    }
  }
  return true;
}
