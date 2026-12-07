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
      (roomId)=>{
        if(room) socket.leave(room);

        room = roomId;
        socket.join(room);
        socket.emit("note",`[${name}] ${room}에 들어왔나.`);
      }


    );

    
    //같은 메시지를 네가지 대상에게 보내본다.
    socket.on("send:me", 
      ()=> {
        socket.emit("note", `${name}: socket.emit ->나에게만`);;
      }
    );
    //같은 메시지를 모두에게 보내본다.
    socket.on("send:all", 
      ()=> {
        io.emit("note", `${name}: io.emit ->서버에 연결된 모두에게`);
      }
    );

    //같은 메시지를 방사람 모두에게 보내본다.
    socket.on("send:room", 
      ()=> {
        if(!room) return;
        io.to(room).emit("note", `${name}: io.to(${room}).emit ->방전원에게`);
      }
    );

    socket.on("send:others",
      ()=>{
        if(!room) return;
        socket.to(room).emit("note", `${name}: socket.to(${room}).emit -> 나빼고 방사람에게`);
      }
    );


  }
);

httpServer.listen(PORT,()=>{
  console.log(`대상 비교 서버실행중:http://localhost:${PORT}`);
});