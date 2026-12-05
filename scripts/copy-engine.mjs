import { mkdir, copyFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const source = resolve("node_modules/stockfish/bin");
const target = resolve("public/vendor");
await mkdir(target, { recursive: true });
for (const file of [
  "stockfish-19-lite-single.js",
  "stockfish-19-lite-single.wasm"
]) {
  await copyFile(resolve(source, file), resolve(target, file));
}
console.log("Stockfish Lite single-threaded copied to public/vendor.");
