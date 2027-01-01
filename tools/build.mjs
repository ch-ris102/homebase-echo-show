// Baut dist/homebase-echo-show.js: setzt die stille MP3 als Data-URL ein
import { readFileSync, writeFileSync } from "node:fs";
const u = (p) => new URL(`../${p}`, import.meta.url);
const mp3 = `data:audio/mpeg;base64,${readFileSync(u("src/stille.mp3")).toString("base64")}`;
writeFileSync(u("dist/homebase-echo-show.js"), readFileSync(u("src/echo.js"), "utf8").replace("__SILENCE__", () => mp3));
