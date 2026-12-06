import './style.css'
import { setupHiDpiCanvas, drawBoardBackground } from './renderer.js'

const canvas = document.getElementById('omokCanvas');
const ctx = setupHiDpiCanvas(canvas);
drawBoardBackground(ctx);