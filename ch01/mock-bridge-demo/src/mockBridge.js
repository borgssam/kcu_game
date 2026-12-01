// src/mockBridge.js

// 서버 없이 같은 브라우저의 여러 탭이 통신할 수 있게 해 주는 Mock Bridge
export function createMockBridge(roomId, playerId, callbacks = {}) {
  const channel = new BroadcastChannel(`kcu-game-${roomId}`);
  //여기에 룸아이디 표시해서 보기
  console.log(`[bridge] room=${roomId}, channel=kcu-game-${roomId}, me=${playerId}`);
  const actionHandlers = new Set();
  const streamHandlers = new Set();

  channel.onmessage = (event) => {

    const packet = event.data;
    if(!packet || packet.senderId === playerId){
      //통신데이터가 존재하면서 내가 나한테 보낸거면 무시
      return;
    }
    if(packet.kind === "action"){

    } else if( packet.kind === "stream") {
      for (const  hander of streamHandlers) {
        hander(packet.type, packet.payload, packet.senderId); 
      }
    }

  };

  return {
    sendAction(type,payload) {},
    onAction(handler) {},
    sendStream(type, payload) {
      channel.postMessage({kind:"stream", senderId:playerId, type, payload});
    },
    onStream(handler) {
      streamHandlers.add(handler);
      return() =>streamHandlers.delete(handler);
    },
    emitLog(text, level = "info") {},
    reportResult(result){},
    close(){},
  };

}