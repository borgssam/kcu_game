// src/games/board-draw.js
// 진짜 게임 대신 쓰는 가짜 게임 모듈: 이 파일을 읽는 순간 아래 줄이 찍힌다
console.log("  [파일 읽음] games/board-draw.js");

export function mount(container, bridge, options = {}) {
  console.log("  [mount] 함께 그림그리기 시작 (역할: " + options.role + ")");
  return {
    setInputEnabled() {},
    destroy() {
      console.log("  [destroy] 함께 그림그리기 정리");
    },
  };
}
