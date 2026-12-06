export const BOARD_SIZE = 15;
export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;

export const PADDING = 40;
export const CELL_SIZE = 36;
export const CANVAS_SIZE = PADDING * 2 + CELL_SIZE * (BOARD_SIZE - 1); //584px;

const COL_LABELS = "ABCDEFGHIJKLMNO";

//15x15 빈 오목판(2차원 배열)을 만든다.
export function createBoard() {
  const board = [];

  for (let row = 0; row < BOARD_SIZE; row++) {
    const line = [];
    for(let col = 0; col < BOARD_SIZE; col++) {
      line.push(EMPTY);
    }
    board.push(line);
  }
  return board;
}

//(row, col)이 15x15 바둑판 안쪽 좌표인지 검사한다.
export function isInside(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

//새 오목 게임 상태 객체를 만든다.
export function createGameState() {
  return {
    board: createBoard(),
    turn: BLACK,        //흑선
    winner: EMPTY,      //0:게임 진행 중, 1:흑승, 2:백승
    history:[],         //착수기록 {row, col,stone}의 배열
    winLine:[],         //승리한 돌 5개의 좌표 {row, col}의 배열
    isDraw: false,      //무승부 여부 ( 더 둘 빈자리가 없는가?)
    hover:null,         //마우스 오버 중인 좌표 {row, col} 또는 null
  };
}

// 좌표(7,7)을 사람이 읽기 쉬운 문자열 "H8"로 변환한다.
export function formatCoord(row, col) {
  const colLetter = COL_LABELS[col];
  const rowNumber = row + 1;
  return `${colLetter}${rowNumber}`;
}

export function getStoneName(stone) {
  return stone === BLACK ? "흑" : stone === WHITE ? "백" : "빈";
}

