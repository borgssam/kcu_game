// src/manifest.js
// 8.2절 lib/games/manifest.ts와 같은 구조를 JavaScript로 줄인 것
export const GAME_MANIFESTS = [
  { id: "omok", title: "오목", engine: "Vanilla Canvas", loader: () => import("./games/omok.js") },
  { id: "board-draw", title: "함께 그림그리기", engine: "Konva.js", loader: () => import("./games/board-draw.js") },
  { id: "yutnori", title: "윷놀이", engine: "Konva.js", loader: () => import("./games/yutnori.js") },
  { id: "raccoon", title: "대결 너구리", engine: "Phaser 3", loader: () => import("./games/raccoon.js") },
];

export function findGameManifest(gameId) {
  return GAME_MANIFESTS.find((item) => item.id === gameId);
}

export function getGameRoleForSeat(gameId, seat) {
  if (gameId === "omok") return seat === "p1" ? "black" : "white";
  if (gameId === "yutnori") return seat === "p1" ? "blue" : "red";
  return seat;
}
