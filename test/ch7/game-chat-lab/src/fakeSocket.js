// src/fakeSocket.js
// 서버 없이 Socket.IO 소켓의 on·off·emit을 흉내 내는 가짜 소켓(socketBridge.test.js와 같은 방식)
export function createFakeSocket() {
  const listeners = new Map();
  const emitted = [];

  return {
    emitted,
    on(event, fn) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
    },
    off(event, fn) {
      listeners.get(event)?.delete(fn);
    },
    emit(event, data) {
      emitted.push({ event, data });
    },
    // 서버가 이 소켓으로 이벤트를 보낸 것처럼 리스너를 부른다
    trigger(event, data) {
      for (const fn of listeners.get(event) || []) fn(data);
    },
    listenerCount(event) {
      return listeners.get(event)?.size || 0;
    },
  };
}
