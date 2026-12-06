// src/board.test.js
import test from "node:test";
import assert from "node:assert/strict";
import {
  PADDING,
  CELL_SIZE,
  BLACK,
  WHITE,
  createGameState,
  pixelToIntersection,
  placeStone,
} from "./board.js";

test("교차점 정중앙과 근처 좌표는 해당 (row, col)로 스냅된다", () => {
  // (0, 0) 정중앙: (40, 40)
  assert.deepEqual(pixelToIntersection(PADDING, PADDING), { row: 0, col: 0 });

  // (7, 7) 천원 근처: 약간 비켜서 클릭해도 (7, 7)로 잡힌다
  const center = PADDING + 7 * CELL_SIZE;
  assert.deepEqual(pixelToIntersection(center + 8, center - 6), { row: 7, col: 7 });
});

test("교차점에서 너무 멀거나 바둑판 바깥이면 null을 돌려준다", () => {
  // 네 교차점의 정가운데(대각선 거리 약 25.4px > 16.2px)
  const mid = PADDING + CELL_SIZE / 2;
  assert.equal(pixelToIntersection(mid, mid), null);

  // 바둑판 바깥
  assert.equal(pixelToIntersection(5, 5), null);
});

test("빈 교차점에 착수하면 돌을 놓고 턴을 바꾼다", () => {
  const state = createGameState();

  assert.equal(placeStone(state, 7, 7), true);
  assert.equal(state.board[7][7], BLACK);
  assert.equal(state.turn, WHITE);
  assert.equal(placeStone(state, 7, 7), false);
  assert.equal(state.history.length, 1);
});
