// src/gameRules.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { addScore, isCircleHit, judgeWinner } from "./gameRules.js";

test("점수를 더하되 최대 점수(100)를 넘지 않는다", () => {
  assert.equal(addScore(20, 30), 50);
  assert.equal(addScore(90, 25), 100);
  assert.equal(addScore(10, -30), 0);
});

test("두 원의 거리가 반지름 합보다 작으면 충돌한다", () => {
  const player = { x: 100, y: 100, radius: 20 };
  const nearCoin = { x: 125, y: 100, radius: 10 }; // 거리 25 < 30
  const farCoin = { x: 200, y: 100, radius: 10 };  // 거리 100 >= 30

  assert.equal(isCircleHit(player, nearCoin), true);
  assert.equal(isCircleHit(player, farCoin), false);
});

test("목표 점수(50점)에 먼저 도달한 플레이어가 승리한다", () => {
  assert.deepEqual(judgeWinner(20, 30), {
    finished: false,
    winner: null,
    isDraw: false,
  });

  assert.deepEqual(judgeWinner(50, 40), {
    finished: true,
    winner: "p1",
    isDraw: false,
  });

  assert.deepEqual(judgeWinner(50, 50), {
    finished: true,
    winner: null,
    isDraw: true,
  });
});