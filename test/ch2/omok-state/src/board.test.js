// src/board.test.js

import test from "node:test";
import assert from "node:assert/strict";
import {
  BOARD_SIZE,
  EMPTY,
  BLACK,
  createGameState,
  isInside,
  formatCoord,
} from "./board.js";

test("새 게임 상태는 15x15 빈 보드와 흑돌 선공으로 시작한다",
  () =>{
    const state = createGameState();

    assert.equal(state.board.length, BOARD_SIZE);
    assert.equal(state.board[0].length, BOARD_SIZE);
    assert.equal(state.board[7][7], EMPTY);
    assert.equal(state.turn, BLACK);
    assert.equal(state.history.length, 0);
    assert.equal(state.winner, EMPTY);
  }
);

test("보드 경계 검사와 좌표 문자열 변환이 정확하다",
  ()=>{
    assert.equal(isInside(0, 0), true);
    assert.equal(isInside(7, 7), true);
    assert.equal(isInside(14, 14), true);
    assert.equal(isInside(-1, 0), false);
    assert.equal(isInside(0, -1), false);
    assert.equal(isInside(15, 0), false);
    assert.equal(isInside(0, 15), false);

    assert.equal(formatCoord(0, 0), "A1");
    assert.equal(formatCoord(7, 7), "H8");
    assert.equal(formatCoord(14, 14), "O15");
  }
);




