// src/board.js
// 오목판 그리는 정보, 오목 한판에 경기데이터, 마우스좌표와 오목좌표 변환

export const BOARD_SIZE = 15; //오목판의 크기 15x15
export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;

export const PADDING = 40; //오목판의 여백
export const CELL_SIZE = 36; //오목판 한칸의 크기

// 오목 그림판 사이즈 : 여백*2 + 오목판 한칸의 크기* ( 오목판사이즈 - 1)
export const CANVAS_SIZE = PADDING*2 + CELL_SIZE * (BOARD_SIZE - 1);

export const COL_LABELS = "ABCDEFGHIJKLMNO";

//화점 
export const STAR_POINTS = [
  [3,3] ,  //상단 왼쪽
  [3,11],  //상단 오른쪽
  [7,7],   //천원
  [11,3],  //하단 왼쪽
  [11,11], //하단 오른쪽
];

//캔버스 좌표를 오목좌표계
export function pixelToIntersection(x,y) {
  const col = Math.round((x-PADDING)/CELL_SIZE);
  const row = Math.round((y-PADDING)/CELL_SIZE);
//예외처리
  return {row, col};

}