//현재 살아있는 게임 루프 개수를 확인 하기위한 카운터
let activeLoopCount = 0;  //2가 되면 안됨

export function getActiveLoopCount() {
  return activeLoopCount;
}

// 게임영역(container)에 새게임을 생성하고 연결해줌.
export function mount(container, options = {} ){
  
  const WIDTH  = 560;
  const HEIGHT = 320;

  //dom객체 생성
  const canvas = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 1;
  canvas.window = WIDTH  * dpr;
  canvas.height = HEIGHT * dpr;

  canvas.style.width = `${WIDTH}px`;
  canvas.style.height = `${HEIGHT}px`;

  canvas.style.border = "2px solid #cbd5e1";
  canvas.style.borderRadius = "8px";

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr,0,0,dpr,0,0);

  const startBtn = document.createElement("button");
  startBtn.textContent = "게임 시작 (Space)";
  startBtn.style.marginTop = " 10px";

  container.innerHTML = "";
  container.appendChild(canvas);
  container.appendChild(startBtn);


  //2.게임 상태관리 객체 (게임 한판의 정보)
  const state = {
    phase : "idle", // idle, playing, paused, ended
    inputEnabled: true, // true: 입력 가능, false: 입력 불가능
    
    score: 0,
    player:{x:WIDTH/2-20, y:HEIGHT-40, w:40, h:24, speed: 280},
    balls:[],
    spawnTimer:0,
  };

  const pressedKeys = new Set();
  let rafld = 0; // rafld = requestAnimationFrame을 받고, 나중에  cancelAnimationFrame(rafId)을 호출하기 위한 변수
  let lastTime = 0; // 마지막으로 requestAnimationFrame이 호출된 시간=> 다른 화면이동시 일시정지효과
  let isDestroyed = false; //객체파과여부를 표시

  function startGame()  {
    //게임상태상태 변경

    state.phase = "playing";// : "idle", // idle, playing, paused, ended
    
    state.score = 0;
    state.player.x = WIDTH/2 -20;
    state.balls = [];
    state.spawnTimer = 0;
    startBtn.textContent = "일시정지 (p)";
   }

   function togglePause() {
    if(state.phase === "playing") {

      state.phase = "paused";
      startBtn.textContent = "계속하기 (p)";

    } else if(state.phase === "paused") {
      state.phase = "playing";
      startBtn.textContent = "일시정지 (P)";
    }
   }


   //3.이벤트 연결
   function onStartClick(){
    if( state.phase === "idle" || state.phase === "ended") {
      startGame();
    } else {
      togglePause();
    }
    
   }

   startBtn.addEventListener("click", onStartClick);





}