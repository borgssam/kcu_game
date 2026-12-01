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
  canvas.width = WIDTH  * dpr;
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

   //키보드처리
   function onKeyDown(event){
    //pressedKeys에 입력된 키값 누적하기
    if(!state.inputEnabled) {
      //키 입력이 불가상태이면
      return;
    }

    //입력받은 키가 좌우방향키이면 
    if(event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();//방향키의 기본동작을 무시
    }
    //대기와 종료중 스페이스바가 눌리면 게임시작
    if( event.code === "Space" && (state.phase === "idle" || state.phase === "ended")) {
      event.preventDefault(); //스페이스바의 기본동작을 무시     
      startGame();
      return;
    }

    //p를 누르면 토글
    if(event.key.toLowerCase() === "p") {
      togglePause(); return;
    }

    pressedKeys.add(event.key.toLowerCase());
  }

  window.addEventListener("keydown", onKeyDown);

  function onKeyup(event){
    //pressedKeys에 입력된 키값 제거하기
    pressedKeys.delete(event.key.toLowerCase());
  }

  window.addEventListener("keyup", onKeyup);


  // mount() 안, canvas 만든 곳 근처에 한 번만 생성
  const info = document.createElement("div");
  container.appendChild(info);

  //게임 데이터 갱신
  function update(dt) {
    //게임중이 아니면 중지
    if(state.phase != "playing") {return;}
    state.score = state.score + dt * 10;

    if(pressedKeys.has("arrowleft") || pressedKeys.has("a")) {
      state.player.x = state.player.x - state.player.speed * dt;
    }
    if(pressedKeys.has("arrowright") || pressedKeys.has("d")) {
      state.player.x = state.player.x + state.player.speed * dt;
    }

  }

  //갱신된 데이터로 화면표시
  function render() {
    //게임중 상태를 문자료 표시

    info.textContent = `playerX: ${state.player.x.toFixed(1)}, 상태: ${state.phase} / 점수: ${state.score.toFixed(2)}`;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, WIDTH,HEIGHT);

    //player 그리기
    ctx.fillStyle = state.inputEnabled? "#2563eb": "#94a3b8";
    ctx.fillRect(state.player.x, state.player.y, state.player.w, state.player.h);


  }

  //6.게임루프
  function loop(now){
    if(isDestroyed) {return;}
    if(lastTime === 0) {lastTime = now;}
    const dt = Math.min((now-lastTime)/1000, 0.05);
    lastTime = now;

    update(dt);
    render();
    //게임루프 재귀호출

    rafld = requestAnimationFrame(loop);
  }

  rafld = requestAnimationFrame(loop);








}