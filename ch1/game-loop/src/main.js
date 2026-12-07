import './style.css';

const WIDTH  = 640;
const HEIGHT = 260;

//그림판 개체 가져오기
const canvas = document.querySelector('#stage');

//해상도 가져오기
const dpr = window.devicePixelRatio || 1;

//캔버스 크기 설정
canvas.width = WIDTH * dpr;
canvas.height = HEIGHT * dpr;

canvas.style.width = `${WIDTH}px`;
canvas.style.height = `${HEIGHT}px`;

const ctx = canvas.getContext("2d");
ctx.setTransform(dpr, 0,0, dpr,0,0);

const toggleBtn = document.querySelector("#toggleBtn");
const resetBtn = document.querySelector("#resetBtn");
const infoText = document.querySelector("#infoText");

//두 공의 상태를 담는 객체 
const state = {
  isPaused:false,
  frameBall: {x:40, y:80, radius:18, vx:3},//프레임당 3px 이동
  deltaBall: {x:40, y:180, radius:18, speed:180}, //180px  
  deltaDir:1,
};

let lastTime = 0;

function update(dt) {
  //1.프레임 기반 공: 모니터 주사울이 다르면 속도가 달라진다.
  state.frameBall.x = state.frameBall.x + state.frameBall.vx;
  if(state.frameBall.x >WIDTH -24 || state.frameBall.x <24) {
    state.frameBall.vx = state.frameBall.vx * -1;    
  }


  //2.deltaTime 기반 공: 어떤 모니터에서도 1초에 180px씩 이동
  const moveDistance = state.deltaBall.speed *dt *state.deltaDir;
  state.deltaBall.x = state.deltaBall.x + moveDistance;

  if( state.deltaBall.x > WIDTH - 24) {
    state.deltaBall.x = WIDTH -24;
    state.deltaDir = -1;
  }
  if( state.deltaBall.x < 24) {
    state.deltaBall.x = 24;
    state.deltaDir = 1;
  }
}

//화면뿌리기
function render() {

  //배경 흰색으로 그리기
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  //중앙에 수평선 그리기
  ctx.strokeStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.moveTo(0,HEIGHT/2);
  ctx.lineTo(WIDTH,HEIGHT/2);
  ctx.stroke();

  //프레임기반 빨강공
  ctx.fillStyle = "#ff0000";
  ctx.beginPath();
  ctx.arc(state.frameBall.x, state.frameBall.y, state.frameBall.radius, 0, Math.PI*2);
  ctx.fill();

  
  ctx.fillStyle = "#334155";
  ctx.font = "14px Malgun Gothic, sans-serif";
  ctx.fillText("프레임 기반 (+3px / frame)", 20, 32);


  //델타기반 파란공

  ctx.fillStyle ="#0000ff";
  ctx.beginPath();
  ctx.arc(state.deltaBall.x, state.deltaBall.y, state.deltaBall.radius, 0, Math.PI*2);
  ctx.fill();

  ctx.fillStyle = "#334155";
  ctx.fillText("deltaTime 기반 (180px / sec)", 20, 152);



}

function gameLoop(now) {
  //첫프레임 lastTime = 현재시간으로
  if( lastTime ===0) {
    lastTime = now;
  }

  //현재와 마지막시간차 (초)
  const rawDt = (now-lastTime)/1000;  //갭
  lastTime = now;

  //
  const dt = Math.min(rawDt, 0.05);

  if(!state.isPaused) {
    update(dt);
  }
  render();

  const fps = rawDt > 0? Math.round(1/rawDt): 0; //주파수 계산
  infoText.textContent = `FPS: ${fps} | dt: ${dt.toFixed(3)}초`;

  requestAnimationFrame(gameLoop);


}

toggleBtn.addEventListener("click", () => {
  state.isPaused = !state.isPaused;
  toggleBtn.textContent = state.isPaused? "다시시작": "일시정리";
});

resetBtn.addEventListener("click", ()=>{
  state.frameBall.x = 40;
  state.frameBall.vx = 3;
  state.deltaBall.x = 40;
  state.deltarDir = 1;
});

requestAnimationFrame(gameLoop);