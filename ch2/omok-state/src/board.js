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


const COL_LABELS = "ABCDEFGHIJKLMNO";

//오목판 데이터 (15X15)를 2차원 배열로 만드기
export function createBoard(){
  const board = [];
  for(let row = 0; row< BOARD_SIZE; row++) {
    const line = []
    for(let col = 0; col< BOARD_SIZE; col++) {
      line.push(EMPTY);
    }
    board.push(line);
  }

  return board;
}


//오목한판의 정보
export function createGameState() {
  return {
    board: createBoard(),//보드정보
    turn: BLACK, //누가둘차례
    history:[],//기보
    winer:EMPTY, //승자
    winLine : [],//승자의 5목좌표목록
    isDraw: false,//더둘자리가 있닌지 없는지 => 무승부
    hover:null, //오목 둘자리 표시( row, col, 돌색상)
  };
}


//오목좌표를 -> H8, C9 형식으로
export function formatCoord(row,col){
  const colLetter = COL_LABELS[col];
  const rowLetter = row + 1;
  return `${colLetter}${rowLetter}`;
}

//BLACK=>흑돌  WITHE=>백돌
export function getStoneName(stone) {
  return stone === BLACK ? '흑돌' : '백돌';
} 


//오목좌표 15x15 안쪽으로 유효한지( 즉 마우스가 클릭한 곳이 오목판 안쪽인지 확인하는 함수 )
export function isInside(row,col) {
  if(row < 0 || row>=BOARD_SIZE) {return false;}
  if(col < 0 || col>=BOARD_SIZE) {return false;}
  return true;
}
