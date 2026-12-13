const currentGame = {
  setInputEnabled(enabled) {
    console.log(` -> setInputEnabled(${enabled}): ${enabled ? "게임 조작 복귀" : "게임 키 잠금"}`);
  },
};

function onFocusChange(isChatFocused) {
  if(currentGame) {
    currentGame.setInputEnabled(!isChatFocused);
  }
}

function shouldJumpToChat(key, tag) {
  if(key !== "Enter") return false;
  return !(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON");
}

console.log("채팅 입력창 클릭(focus");
onFocusChange(true);
console.log("Esc로 빠져나옴(blur)");
onFocusChange(false);

console.log("게임 조작 중(BODY)에 Enter:", shouldJumpToChat("Enter", "BODY"));
console.log("버튼을 누른 직후(BUTTON)에 Enter:", shouldJumpToChat("Enter", "BUTTON"));
console.log("게임 조작 중(BODY)에 Space::", shouldJumpToChat(" ", "BODY"));
