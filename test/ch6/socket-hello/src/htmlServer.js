import http from "node:http";
import {readFile} from "node:fs/promises";

export function createHtmlServer(fileName) {
  return http.createServer(async (_req, res) => {
    const html = await readFile(new URL(`../public/${fileName}`, import.meta.url));
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  });
}