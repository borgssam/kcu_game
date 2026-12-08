import {Server} from "socket.io";
import {createHtmlServer} from "./htmlServer.js";

const PORT = 3000;

const httpServer = createHtmlServer("targets.html");
const io = new Server(httpServer);

io.on("connection", 
  (socket)=>{
    let room = null;
    const name = socket.id.slice(0,4);
    socket.on("room:join",
      (roomId)  => {
        if(room) socket.leave(room);
        room  = roomId;
        socket.join(room);
        socket.emit("note", `[${name}] ${room}에 들어왔다.`);

      }
    );

    socket.on("send:me", () => {
      socket.emit("note", `${name}: socket.emit → 나에게만`);
    });

    socket.on("send:all", () => {
      io.emit("note", `${name}: socket.emit → 모두에게`);
    });

    socket.on("send:room",
      ()=>{
        if(!room) return;
        io.to(room).emit("note", `${name}: io.to(${room}).emit -> 방정원`);
      }
    );

    socket.on("send:others",
      ()=>{
        if(!room) return;
        socket.to(room).emit("note", `${name}: io.to(${room}).emit -> 나빼고`);
      }

    );


  }
);

httpServer.listen(PORT, ()=>{
  console.log(`Server is listening on port ${PORT}`);
});