// src/gameRules.js
// DOM이나 Canvas 없이 순수 JavaScript로만 작성한 규칙 함수 모음

export function addScore(currentScore, points, maxScore = 100) {
  const nextScore = currentScore + points;
  if (nextScore > maxScore) {
    return maxScore;
  }
  if (nextScore < 0) {
    return 0;
  }
  return nextScore;
}

export function isCircleHit(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const distance = Math.hypot(dx, dy);
  return distance < a.radius + b.radius;
}

export function judgeWinner(scoreP1, scoreP2, targetScore = 50) {
  if (scoreP1 < targetScore && scoreP2 < targetScore) {
    return { finished: false, winner: null, isDraw: false };
  }
  if (scoreP1 === scoreP2) {
    return { finished: true, winner: null, isDraw: true };
  }
  const winner = scoreP1 > scoreP2 ? "p1" : "p2";
  return { finished: true, winner, isDraw: false };
}