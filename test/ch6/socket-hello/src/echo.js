import {Server} from "socket.io";
import {createHtmlServer} from "./htmlServer.js";

const PORT = 3000;
const httpServer = createHtmlServer("echo.html");
const io = new Server(httpServer);


io.on("connection", 
  (socket) => {
    console.log(`연결된 : ${socket.id}`);

    socket.on("ping:send", 
      (text) => {
        console.log(`받음(${socket.id}): ${text}`);
        socket.emit("ping:reply", `(서버의답장)서버가 받은 글자: ${text}`);
      }
    );

    socket.on("disconnect", 
      ()=>{
        console.log(`끊김: ${socket.id}`);
      }
    );
  }
);

httpServer.listen(PORT,
  ()=>{
    console.log(`에코 서버 실행중: http://localhost:${PORT}`)
  }

);