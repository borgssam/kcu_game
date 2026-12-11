import { createSocketBridge } from "./socketBridge.js";
import { createFakeSocket } from "./fakeSocket.js";

function finishOmok(bridge) {
  bridge.emitLog("흑돌이 H8에 착수했습니다.");
  bridge.emitLog("흑돌 5목 완성! 승리했습니다.!","win");

 
}

const harnessList = [];
finishOmok({emitLog:(text,level = "info") => harnessList.push(`[${level}] ${text}`)});
console.log("하네스목록", harnessList.join("/"));

const socket = createFakeSocket();
//             createSocketBridge
finishOmok(createSocketBridge(socket,"room-1", "p1"));
for(const {event, data} of socket.emitted) {
  console.log("서버로:", event, JSON.stringify(data));

}