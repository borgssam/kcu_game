// src/server.js
import http from "node:http";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import { validateMessage, canSendNow } from "./chatRules.js";
import { timeStamp } from "node:console";


const PORT = Number(process.env.PORT) || 4000;

const app = express();
// 개발용: 모든 출처 허용. 배포할 때는 11.4절처럼 내 웹 주소만 허용한다
app.use(cors());

app.get("/health",
  (_req,res) => {
     res.json({ok:true, service:"kcu-game-chat-server", time: Date.now()});
  }
);

const httpServer = http.createServer(app);
const io = new Server( httpServer,
  {
    cors:{origin:"*"},
  }
);

let msgSeq = 0;

function createSystemMessage(text, level = "info") {
  msgSeq = msgSeq + 1;
  return {
    id: `sys-${msgSeq}`,
    type:"system",
    level,
    text,
    timeStamp:Date.now(),
  };
}

io.on( "connection",
  (socket)=>{
    let currentRoom = null;
    let currentNickname = "익명";
    let lastSentAt = 0;

    socket.on( "chat:join",
      (payload = {}) =>{
        const roomId = String(payload.roomId || "lobby").trim() || "lobby";
        const nickname = String(payload.nickname || "익명").trim().slice(0,20) || "익명";

        if(currentRoom) {
          socket.leave(currentRoom);
        }

        currentRoom = roomId;
        currentNickname = nickname;
        socket.join(roomId);

        io.to(roomId).emit(
          "chat:message",
          createSystemMessage(`${currentNickname}님이 입장했습니다.`)
        );
      }

    );


    socket.on("chat:send", 
      (payload = {} ) => {
        if(!currentRoom) return;

        const now =  Date.now();
        if(!canSendNow(lastSentAt, now)) {
          socket.emit("chat:error",{ message: "너무 빠르게 입력했습니다. 잠시후에 다시 보내세요."});
          return;
        }

        const check = validateMessage(payload.text);
        if(!check.ok) {
          socket.emit("chat:error", {message:check.reason});
          return;
        }

        lastSentAt = now;
        msgSeq = msgSeq + 1;

        io.to(currentRoom).emit("chat:message",{
          id: `msg-${msgSeq}`,
          type:"chat",
          senderId: socket.id,
          nickname: currentNickname,
          text: check.text,
          timestamp: now,
        });

      }

    );

    socket.on("disconnect",()=>{
      if(currentRoom) {
        io.to(currentRoom).emit(
          "chat:message",
          createSystemMessage(`${currentNickname}님이 퇴장 했습니다.`)
        );
      }
    });

  }


);

httpServer.listen(PORT, () => {
  console.log(`실시간 서버 실행중: http://localhost:${PORT}`);
});