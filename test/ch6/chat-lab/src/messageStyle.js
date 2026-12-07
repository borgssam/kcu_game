//메시지 한줄을 어떤모양으오 그릴지 저앟낟.

function getMessageStyle(msg, myId) {
  if(msg.type === "system") {
    return "가운데 배지";
  }
  if(msg.senderId === myId) {
    return "오른쪽 파란 말풍선";
  }
  return "왼쪽 홰식 말풍선";
}

const myId = "AbCd1234";
const messages = [
  {type:"chat", senderId:"AbCd1234", nickname:"익명", text:"안녕!"},
  {type:"chat", senderId:"XyZw5678", nickname:"익명", text:"반가워!"},
  {type:"system", text:"흑돌이 H8에 착수했습니다."},

];

for(const msg of messages) {
  console.log(`${getMessageStyle(msg, myId)} | ${msg.text}`);
}