// src/registry.js
import { GAME_MANIFESTS, findGameManifest, getGameRoleForSeat } from "./manifest.js";

console.log("1) 카탈로그 홈(/)에 카드 그리기");
for (const game of GAME_MANIFESTS) {
  console.log(`  ${game.title} (${game.engine})`);
}

console.log("2) 오목 카드의 [런처로 실행] 클릭 → /play/omok");
const omok = findGameManifest("omok");
const mod = await omok.loader();
const instance = mod.mount(null, null, { role: getGameRoleForSeat("omok", "p2") });
instance.destroy();

console.log("3) 없는 주소 /play/tetris:", findGameManifest("tetris"));

console.log("4) 자리(p1/p2) → 게임 역할");
for (const game of GAME_MANIFESTS) {
  console.log(`  ${game.id}: p1=${getGameRoleForSeat(game.id, "p1")}, p2=${getGameRoleForSeat(game.id, "p2")}`);
}
