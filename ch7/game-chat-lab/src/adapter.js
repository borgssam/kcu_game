import { createMockBridge } from "./mockBridge.js";
import {createSocketBridge} from "./socketBridge.js";
import {createFakeSocket} from "./fakeSocket.js";


// 게임 코드: 어떤 브리지를 받든 sendAction과 onAction만 쓴다
function joinOmok(bridge, name) {
  bridge.onAction((type, payload, senderId) => {
    console.log(`  ${name} 받음: ${type} (${payload.row}, ${payload.col}) from ${senderId}`);
  });
  return (row, col) => bridge.sendAction("place", { row, col });
}

// 두브리지 함수 비교
const mock = createMockBridge("room-1", "p1");
const socketBridge = createSocketBridge(createFakeSocket(), "room-1", "p1");

console.log("mock   :", Object.keys(mock).join(", "));
console.log("socket :", Object.keys(socketBridge).join(", "));

mock.close();
socketBridge.close()

// mock브릿지    -> 채널로 전달
console.log("mock 테스트");
const mockP1 = createMockBridge("room-1", "p1");
const mockP2 = createMockBridge("room-1", "p2");
const placeByMockP1 = joinOmok(mockP1, "P1");
joinOmok(mockP2, "P2");
placeByMockP1(7,7);
await new Promise((resolve) => setTimeout(resolve, 50)); 
mockP1.close();
mockP2.close();


// socket브릿지  -> 가짜서버 전달
console.log("socket 테스트");
const socketP1 = createFakeSocket();//("room-1", "p1");
const socketP2 = createFakeSocket();//("room-1", "p2");
const placeBySocketP1 = joinOmok(createSocketBridge(socketP1, "room-1", "p1"), "P1");
joinOmok(createSocketBridge(socketP2, "room-1", "p2"), "P2");
placeBySocketP1(7, 7);
const sent = socketP1.emitted[0];
console.log("  서버로 보냄:", sent.event, JSON.stringify(sent.data));
socketP2.trigger(sent.event, sent.data); // 서버가 P2에게 중계했다고 치자
socketP1.trigger(sent.event, sent.data); // 실수로 P1 자신에게도 왔다고 치자
console.log("  (P1은 자기가 보낸 수를 senderId로 걸러 무시한다)");
