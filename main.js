import { Command } from "commander";
import http from "http";
import fs from "fs";
import path from "path";

const program = new Command();

program
  .requiredOption("-h, --host <string>", "адреса сервера (host)")
  .requiredOption("-p, --port <number>", "порт сервера (port)")
  .requiredOption("-c, --cache <string>", "шлях до директорії кешу (cache)")
   
program.parse(process.argv);
const options = program.opts();


const cacheDir = path.resolve(options.cache);
if (!fs.existsSync(cacheDir)) {
  console.log(`Директорія кешу не знайдена. Створюю: ${cacheDir}`);
  fs.mkdirSync(cacheDir, { recursive: true });
} else {
  console.log(`Кеш-директорія існує: ${cacheDir}`);
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Сервер працює!\n");
});

server.listen(options.port, options.host, () => {
  console.log(`Сервер запущено на http://${options.host}:${options.port}`);
});