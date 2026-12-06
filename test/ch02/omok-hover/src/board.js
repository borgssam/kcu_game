export const BOARD_SIZE = 15;
export const EMPTY  = 0;
export const BLACK  = 1;
export const WHITE  = 2;


export const PADDING = 40;
export const CELL_SIZE = 36;
export const CANVAS_SIZE = PADDING * 2 + CELL_SIZE * (BOARD_SIZE - 1); //584px;
export const COL_LABELS = "ABCDEFGHIJKLMNO";

//화점(천원과 네귀)
export const STAR_POINTS = [
  [3,3], [3,11], [7,7], [11,3], [11,11]
];

export function createBoard() {
  const board = [];
  for(let row = 0; row < BOARD_SIZE; row++) {
    const line = [];
    for(let col = 0; col <BOARD_SIZE; col++) {
      line.push(EMPTY);
    }
    board.push(line);
  }
  
  return board;
}


export function createGameState() {
  return {
    board: createBoard(),
    turn: BLACK,
    history: [],
    hover: null,
  };
}

export function isInside(row,col) {
  return row>=0 && row<BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}


export function formatCoord(row,col) {
  return `${COL_LABELS[col]}${row+1}`;
}


//캔버스 픽셀좌표 (x,y)를 가장 가까운 교차점
export function pixelToIntersection(x,y) {
  const col = Math.round((x-PADDING) / CELL_SIZE);
  const row = Math.round((y-PADDING) / CELL_SIZE);

  if(!isInside(row,col)) {
    return null;
  }

  //교차점 중심에서 너무 멀리 떨어져 잇으면 선택하지하지 않는다.

  const centerX = PADDING + col * CELL_SIZE;
  const centerY = PADDING + row * CELL_SIZE;
  const distance = Math.hypot( x-centerX, y-centerY);
  const maxSnapDistance = CELL_SIZE * 0.45;

  if(distance > maxSnapDistance) {
    return null;
  }

  return {row, col};

}

//빈 교차점에 현재 턴의 돌을 놓고 턴을 넘긴다.
export function placeStone(state, row, col) {
  if(!isInside(row,col)) {return false;}
  if(state.board[row][col] !== EMPTY) { return false; }

  const stone = state.turn;
  state.board[row][col] = stone;
  state.history.push({row,col,stone});
  state.turn = stone === BLACK? WHITE:BLACK;
  return true;
}

// 마지막 한 수를 무른다.
export function undoMove(state) {
  alert('here1');
  if(state.history.length === 0) { return false; }
  const last = state.history.pop();
  state.board[last.row][last.col] = EMPTY;
  state.turn = last.stone;
  return true;
}

export function getStoneName(stone) {
  return stone === BLACK?"흑돌":"백돌";
}