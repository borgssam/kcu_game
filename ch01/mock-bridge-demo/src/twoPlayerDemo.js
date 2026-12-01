export function mount(container, bridge, options) {
  
  //객체 만들기
  const WIDTH = 560;
  const HEIGHT = 320;

  const myId = options.playerId;
  const otherId = myId === "p1"? "p2": "p1";

  const canvas = document.createElement("canvas");
  const dpr = window.devicePixelRatio || 1;
  canvas.width  = WIDTH * dpr;
  canvas.height = HEIGHT * dpr;
  canvas.style.width = `${WIDTH}px`;
  canvas.style.height = `${HEIGHT}px`;
  canvas.style.display = "block";
  canvas.style.borderRadius = "8px";

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);


  // // 1. 사각형 그리기
  // ctx.fillStyle = "#4A90E2"; // 파란색 채우기
  // ctx.fillRect(20, 20, 120, 80); // (x, y, 가로, 세로)
  // // 2. 글씨 쓰기
  // ctx.fillStyle = "#FFFFFF"; // 흰색 글씨
  // ctx.font = "bold 20px sans-serif";
  // ctx.fillText("안녕", 58, 67); // (텍스트, x, y)

  //객체 연결하기
  container.innerHTML = "";
  container.appendChild(canvas);

  //게임상태데이터
  const state = {
    inputEnabled: true,
    players: {
      p1: {x:100, y:150, color:"#2563eb", label:"1P"},
      p2: {x:420, y:150, color:"#f97316", label:"2P"},
    },
    coin: {x: 280, y: 160, radius:14},
    scores:{p1: 0, p2: 0},
    finisehd: false,
  };


  //이벤트 만들고 연결하기
  const pressedKeys = new Set();
  let lastTime = 0;
  let streamTimer = 0;
  let isDestroyed = false;

  function onKeyDown(event){
    if (!state.inputEnabled) {return;}
    //키가 방향키면 기본동작 무시
    if(event.key.startsWith("Arrow")) {
      event.preventDefault();
    }
    pressedKeys.add(event.key.toLowerCase());
  }
  window.addEventListener("keydown", onKeyDown);

  function onKeyUp(event) {
    pressedKeys.delete(event.key.toLowerCase());
  }
  window.addEventListener("keyup", onKeyUp);

  //통신이벤트처리
  const offStream = bridge.onStream(
    // bridge.sendStream("pos", {x:Math.round(me.x), y:Math.round(me.y)});
    (type, payload, senderId) => {
      if(type === "pos" && state.players[senderId]) {

        state.players[senderId].x = payload.x;
        state.players[senderId].y = payload.y;
      }
    }

  );
  //bridge.emitLog(``);

  //게임데이터 업데이트
  function update(dt) {
    if(state.finisehd) { return;}
    // 나의 선수객첵
    const me = state.players[myId];
    const speed = 220;

    if(pressedKeys.has("arrowleft"))  { me.x = me.x - speed*dt;  }
    if(pressedKeys.has("arrowright")) { me.x = me.x + speed*dt;  }
    if(pressedKeys.has("arrowup"))    { me.y = me.y - speed*dt;  }
    if(pressedKeys.has("arrowdown"))  { me.y = me.y + speed*dt;  }

    //화면안에 가두기
    if( me.x < 20 ) { me.x = 20; }
    if( me.x > WIDTH - 20 ) { me.x = WIDTH-20; }
    if( me.y < 20 ) { me.y = 20; }
    if( me.y > HEIGHT - 20 ) { me.y = HEIGHT - 20; }

    //초당 20회 나의 이동좌표 보내기(0.05초마다)
    streamTimer = streamTimer + dt;
    if(streamTimer >= 0.05) {
      streamTimer = 0;
      bridge.sendStream("pos", {x:Math.round(me.x), y:Math.round(me.y)});
    }

  }

  //게임화면 갱신
  function render(){
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = "#dc2626";
    ctx.font = "bold 22px Malgun Gothic, sans-serif";
    ctx.fillText(`id: ${myId} => p1: (${state.players.p1.x.toFixed(0)},${state.players.p1.y.toFixed(0)}) / p2: (${state.players.p2.x.toFixed(0)},${state.players.p2.y.toFixed(0)}) `, 20, HEIGHT-20);


    for( const id of ["p1","p2"]) {
      const player = state.players[id];
      ctx.fillStyle = player.color;
      ctx.beginPath()
      ctx.arc(player.x, player.y, 20,0,Math.PI*2);
      ctx.fill();
    }
/*
    players: {
      p1: {x:100, y:150, color:"#2563eb", label:"1P"},
      p2: {x:420, y:150, color:"#f97316", label:"2P"},
    },
*/


  }

  let rafId = 0;
  //게임동작
  function loop(now) {
    if(isDestroyed) {return;}
    if(lastTime === 0) {lastTime = now;}
    const dt = Math.min((now - lastTime)/1000, 0.05);
    lastTime = now;

    update(dt);
    render();
    
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  //제어반환
  return {
      setInputEnabled(enabled) {

      },
      desctroy() {


      },
  }


}