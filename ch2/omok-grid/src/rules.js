// src/rules.js
import { BOARD_SIZE, EMPTY, isInside } from "./board.js";

// 가로 세로 대각선 이동을 위한 방향델타값
const DIRECTIONS = [
  [0, 1],  // 가로 (→)
  [1, 0],  // 세로 (↓)
  [1, 1],  // 대각선 (↘)
  [1, -1], // 대각선 (↙)
];

// 특정방향으로 이동하면서 같은돌이면 배열에 추가하고, 없으면 멈춤
function collectOneSide(board, startRow, startCol, dr, dc, stone) {

}

//방금 착수한 돌의 위치로 5목완성검사 (exactFive : 6목 허용)
export function checkWin(board, row, col, stone, exactFive = false) {

  
}
