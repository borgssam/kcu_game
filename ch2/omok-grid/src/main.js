import "./style.css";
import {setupHIDpiCanvas, drawBoardBackground} from "./renderer.js";

const canvas = document.querySelector("#omokCanvas");
const ctx = setupHIDpiCanvas(canvas);
drawBoardBackground(ctx);