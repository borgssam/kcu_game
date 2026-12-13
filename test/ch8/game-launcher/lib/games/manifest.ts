// lib/games/manifest.ts
import type { GameManifest } from "./types";

// Next.js 게임런처에 등록되는 공식 게임 목록(매니페스트)
export const GAME_MANIFESTS: GameManifest[] = [
  {
    id: "omok",
    title: "오목",
    engine: "Vanilla Canvas",
    description: "15×15 바둑판에서 가로·세로·대각선 5목을 먼저 완성하는 전략 대전",
    minPlayers: 2,
    maxPlayers: 2,
    entryFee: 100,
    badgeColor: "bg-amber-100 text-amber-800",
    loader: () => import("@/games/omok/index.js"),
  },
  {
    id: "board-draw",
    title: "함께 그림그리기",
    engine: "Konva.js",
    description: "여러 사람이 자유선·직선·사각형으로 실시간 판서하는 협업 칠판",
    minPlayers: 1,
    maxPlayers: 6,
    entryFee: 0,
    badgeColor: "bg-sky-100 text-sky-800",
    loader: () => import("@/games/board-draw/index.js"),
  },
  {
    id: "yutnori",
    title: "윷놀이",
    engine: "Konva.js",
    description: "도·개·걸·윷·모·빽도, 지름길 분기, 업기·잡기 역전 전통 보드게임",
    minPlayers: 2,
    maxPlayers: 2,
    entryFee: 150,
    badgeColor: "bg-emerald-100 text-emerald-800",
    loader: () => import("@/games/yutnori/index.js"),
  },
  {
    id: "raccoon",
    title: "대결 너구리",
    engine: "Phaser 3",
    description: "60초 아이템 선점 대결! 적에게 죽으면 점수의 절반을 상대에게 빼앗기고 부활",
    minPlayers: 2,
    maxPlayers: 2,
    entryFee: 200,
    badgeColor: "bg-purple-100 text-purple-800",
    loader: () => import("@/games/raccoon/index.js"),
  },
];

export function findGameManifest(gameId: string): GameManifest | undefined {
  return GAME_MANIFESTS.find((item) => item.id === gameId);
}

export function getGameRoleForSeat(gameId: string, seat: "p1" | "p2"): string {
  if (gameId === "omok") return seat === "p1" ? "black" : "white";
  if (gameId === "yutnori") return seat === "p1" ? "blue" : "red";
  return seat;
}
