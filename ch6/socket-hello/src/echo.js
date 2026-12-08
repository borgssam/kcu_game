// src/echo.js
import { Server } from "socket.io";
import { createHtmlServer } from "./htmlServer.js";

const PORT = 3000;
const httpServer = createHtmlServer("echo.html");
const io = new Server(httpServer);

// 브라우저 하나가 연결될 때마다 이 함수가 한 번 실행된다
io.on("connection", (socket) => {
  console.log(`연결됨: ${socket.id}`);

  // 브라우저가 "ping:send" 이벤트를 보내면 받는다
  socket.on("ping:send", (text) => {
    console.log(`받음(${socket.id}): ${text}`);
    // 보낸 브라우저에게만 "ping:reply" 이벤트로 돌려준다
    socket.emit("ping:reply", `서버가 받은 글자: ${text}`);
  });

  socket.on("disconnect", () => {
    console.log(`끊김: ${socket.id}`);
  });
});

httpServer.listen(PORT, () => {
  console.log(`에코 서버 실행 중: http://localhost:${PORT}`);
});

