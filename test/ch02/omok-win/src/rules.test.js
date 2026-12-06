// src/rules.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { BLACK, WHITE, createBoard } from "./board.js";
import { checkWin, isBoardFull } from "./rules.js";

test("가로 5목이 이어지면 승리한다", () => {
  const board = createBoard();
  for (let c = 3; c <= 7; c = c + 1) {
    board[7][c] = BLACK;
  }

  const result = checkWin(board, 7, 5, BLACK);
  assert.equal(result.won, true);
  assert.equal(result.line.length, 5);
});

test("세로 5목과 양방향 대각선 5목을 모두 판정한다", () => {
  // 세로 5목
  const vertical = createBoard();
  for (let r = 2; r <= 6; r = r + 1) {
    vertical[r][4] = WHITE;
  }
  assert.equal(checkWin(vertical, 6, 4, WHITE).won, true);

  // ↘ 대각선 5목
  const diagDown = createBoard();
  for (let i = 0; i < 5; i = i + 1) {
    diagDown[3 + i][3 + i] = BLACK;
  }
  assert.equal(checkWin(diagDown, 5, 5, BLACK).won, true);

  // ↙ 대각선 5목
  const diagUp = createBoard();
  for (let i = 0; i < 5; i = i + 1) {
    diagUp[2 + i][10 - i] = WHITE;
  }
  assert.equal(checkWin(diagUp, 4, 8, WHITE).won, true);
});

test("4목은 승리하지 않으며, exactFive 옵션이 켜지면 6목(장목)은 승리하지 않는다", () => {
  const four = createBoard();
  for (let c = 0; c < 4; c = c + 1) {
    four[0][c] = BLACK;
  }
  assert.equal(checkWin(four, 0, 3, BLACK).won, false);

  const six = createBoard();
  for (let c = 0; c < 6; c = c + 1) {
    six[0][c] = BLACK;
  }
  assert.equal(checkWin(six, 0, 2, BLACK, false).won, true);
  assert.equal(checkWin(six, 0, 2, BLACK, true).won, false);
});

test("빈 칸이 없으면 보드가 가득 찬 것으로 판정한다", () => {
  const board = createBoard();
  assert.equal(isBoardFull(board), false);

  for (let r = 0; r < 15; r = r + 1) {
    for (let c = 0; c < 15; c = c + 1) {
      board[r][c] = BLACK;
    }
  }
  assert.equal(isBoardFull(board), true);
});

