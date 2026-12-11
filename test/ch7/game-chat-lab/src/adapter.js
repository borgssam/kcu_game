import { createMockBridge } from "./mockBridge.js";
import { createSocketBridge } from "./socketBridge.js";
import { createFakeSocket } from "./fakeSocket.js";

const mock = createMockBridge("room-1", "p1");
const socketBridge = createSocketBridge(createFakeSocket(), "room-1", "p1");
console.log("Mock  :", Object.keys(mock).join(", "));
console.log("Socket:", Object.keys(socketBridge).join(", "));
mock.close();
socketBridge.close();


//게임코드: 어떤 브리지를 받든 sendAction과 onAction만쓴다.
function joinOmok(bridge, name){
  bridge.onAction(
    (type,payload,senderId)=>{
      console.log(` ${name} 받음: ${type} (${payload.row}, ${payload.col}) from ${senderId}`);
    }
  );
  return (row, col)=>{
    bridge.sendAction("place", {row, col});
  }
}

//Mock Bridge 테스트
  console.log("2. Mock Bridge로 착수")
  const mockP1 = createMockBridge("room-1", "p1");
  const mockP2 = createMockBridge("room-1", "p2");
  const placeByMockP1 = joinOmok(mockP1, "P1");
  joinOmok(mockP2,"P2");
  placeByMockP1(7, 7);
  await new Promise((resolve)=>setTimeout(resolve,3000));
  mockP1.close();
  mockP2.close();



//Socket Bridge 테스트
console.log("3.Socket Bridge로 착수");
const socketP1 = createFakeSocket();
const socketP2 = createFakeSocket();
const placeBySocketP1 = joinOmok(createSocketBridge(socketP1, "room-1", "p1"), "P1");
joinOmok(createSocketBridge(socketP2, "room-1", "p2"), "P2");
placeBySocketP1(7,7);
const sent = socketP1.emitted[0];
console.log("  서버로 보냄:", sent.event, JSON.stringify(sent.data));
socketP2.trigger(sent.event, sent.data);