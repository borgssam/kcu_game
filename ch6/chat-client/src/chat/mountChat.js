import { MAX_CHAT_LENGTH, validateMessage, canSendNow, formatTime } from "./chatRules.js";

export function mountChat(container, socket, options = {}) {
  const roomId = options.roomId || "room-1";
  const nickname = options.nickname || "익명";

  const root = document.createElement("div");
  root.className = "chat-root";
  root.innerHTML = `
    <div class="chat-messages" data-role="list"></div>
    <button type="button" class="unread-btn" data-role="unreadBtn">새 메시지 ↓</button>
    <form class="chat-form" data-role="form">
      <input
        type="text"
        data-role="input"
        maxlength="${MAX_CHAT_LENGTH}"
        placeholder="메시지 입력 (Enter 전송, Esc 게임 복귀)"
        autocomplete="off"
      />
      <button type="submit" data-role="sendBtn">전송</button>
    </form>
    <div class="chat-footer">
      <span class="chat-error" data-role="error"></span>
      <span data-role="counter">0 / ${MAX_CHAT_LENGTH}</span>
    </div>
  `;

  container.innerHTML = "";
  container.appendChild(root);

  const listEl = root.querySelector('[data-role="list"]');
  const unreadBtn = root.querySelector('[data-role="unreadBtn"]');
  const formEl = root.querySelector('[data-role="form"]');
  const inputEl = root.querySelector('[data-role="input"]');
  const sendBtn = root.querySelector('[data-role="sendBtn"]');
  const errorEl = root.querySelector('[data-role="error"]');
  const counterEl = root.querySelector('[data-role="counter"]');

  let unreadCount = 0;
  let lastSentAt = 0;
  let isDestroyed = false;

  function onConnect() {
    inputEl.disabled = false;
    sendBtn.disabled = false;
    socket.emit("chat:join", {roomId, nickname});
  }
  socket.on("connect", onConnect);

  function onDisconnect(){
    inputEl.disabled = true;
    sendBtn.disabled = true;    
  }
  socket.on("disconnect", onDisconnect);


  // 스크롤이 맨 아래에서 40px 이내인지 확인한다
  function isNearBottom() {
    return listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight < 40;
  }

  function hideUnread() {
    unreadCount = 0;
    unreadBtn.style.display = "none";
  }

  function scrollToBottom() {
    listEl.scrollTop = listEl.scrollHeight;
    hideUnread();
  }

  // 버튼을 누르거나 직접 맨 아래까지 내리면 "새 메시지" 버튼을 숨긴다
  unreadBtn.addEventListener("click", scrollToBottom);
  listEl.addEventListener("scroll", () => {
    if (isNearBottom()) hideUnread();
  });

  // XSS를 막기 위해 모든 텍스트는 innerHTML이 아니라 textContent로 출력한다
  function renderMessage(msg) {
    const shouldStick = isNearBottom() || msg.senderId === socket.id;
    const row = document.createElement("div");

    if (msg.type === "system") {
      row.className = "msg-row system";
      const pill = document.createElement("span");
      pill.className = `msg-system-pill ${msg.level || ""}`.trim();
      pill.textContent = `[${formatTime(msg.timestamp)}] ${msg.text}`;
      row.appendChild(pill);
    } else {
      const isMine = msg.senderId === socket.id;
      row.className = isMine ? "msg-row mine" : "msg-row";

      const meta = document.createElement("div");
      meta.className = "msg-meta";
      meta.textContent = `${msg.nickname} · ${formatTime(msg.timestamp)}`;

      const bubble = document.createElement("div");
      bubble.className = "msg-bubble";
      bubble.textContent = msg.text;

      row.appendChild(meta);
      row.appendChild(bubble);
    }

    listEl.appendChild(row);

    if (shouldStick) {
      scrollToBottom();
    } else {
      unreadCount = unreadCount + 1;
      unreadBtn.textContent = `새 메시지 ${unreadCount}건 ↓`;
      unreadBtn.style.display = "block";
    }
  }


  function onServerMessage(msg){
    renderMessage(msg);
  }
  socket.on("chat:message", onServerMessage);

  function onServerError(err) {
    errorEl.textContent = err.message || "전송오류발생";
  }
  socket.on("chat:error", onServerError);

  function onSubmit(event) {
    event.preventDefault();
    if(!socket.connected) {
      errorEl.textContent = "서버와 연결이 끊어 졌습니다.";
      return;
    }

    const now = Date.now();
    if(!canSendNow(lastSentAt, now)) {
      errorEl.textContent = "잠시후 다시보내세요";
      return;
    }
    const check = validateMessage(inputEl.value);
    if(!check.ok) {
      errorEl.textContent = check.reason;
      return;
    }

    lastSentAt = now;
    socket.emit("chat:send", {roomId, text:check.text});
    inputEl.value = "";
    counterEl.textContent = `0/${MAX_CHAT_LENGTH}`;
    errorEl.textContent = "";
    


  }

  formEl.addEventListener("submit",onSubmit);
  return {
    destory(){},
  };
}