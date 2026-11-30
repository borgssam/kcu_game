// src/main.js
import "./style.css";
import { setupHiDpiCanvas } from "./canvasHelper.js";


const canvas = document.querySelector("#stage");
const ctx = setupHiDpiCanvas(canvas, 640,380);

ctx.fillStyle = "#f8fafc";
ctx.fillRect(0, 0, 640, 380);

ctx.strokeStyle ="#3b82f6";
ctx.lineWidth = 4;
ctx.strokeRect(30,40,120,80);

ctx.beginPath();
ctx.moveTo(190,40);
ctx.lineTo(310,120);
// ctx.moveTo(310, 200);
// ctx.lineTo(400,200);

ctx.strokeStyle="#0f172a";
ctx.lineWidth = 3;
ctx.stroke();


const grad = ctx.createRadialGradient(410,68,6,420,80,40);
grad.addColorStop(0,"#ffffff");
grad.addColorStop(1,"#ef4444");

ctx.beginPath();
ctx.arc(420,80,40,0, Math.PI*2);
ctx.fillStyle = grad;
ctx.fill();

ctx.save();
ctx.translate(550,80);
ctx.rotate(Math.PI/6);//30도

ctx.fillStyle = "#10b981"
ctx.fillRect(-35,-35,70,70);
ctx.restore();