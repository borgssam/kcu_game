import {validateMessage, canSendNow} from "./chatRules.js";

let lastSentAt = 0;
let msgSeq = 0;


// 서버의 chat:send 처리 순서: 쿨다운 검사 → 내용 검사 → 통과하면 id를 붙여 방 전체에 중계
function handleSend(rawText, now) {
  if(!canSendNow(lastSentAt, now)) {
    return "거절(chat:error): 너무 빠르게 입력했습니다. 잠시 후 다시 보내세요.";
  }
}