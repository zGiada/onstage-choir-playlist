// Scarica da Google Drive solo le tracce delle canzoni presenti nelle scalette di data.js,
// le converte in mp3 leggeri e le salva in audio/<id>.mp3. Rimuove quelle non più usate.
// Uso: node scripts/sync-audio.mjs   (richiede curl e ffmpeg)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const AUDIO = path.join(ROOT, "audio");
const TMP = fs.mkdtempSync("/tmp/omc-");

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"), ctx);
const D = ctx.window.OMC_DATA;

const wanted = new Map(); // id -> "Canzone · Traccia"
for (const sc of D.scalette) {
  for (const songId of sc.canzoni) {
    const song = D.canzoni[songId];
    if (!song) continue;
    for (const t of song.tracce || []) wanted.set(t.id, `${song.titolo} · ${t.nome}`);
  }
}
fs.mkdirSync(AUDIO, { recursive: true });

const ok = {};
const failed = [];
for (const [id, label] of wanted) {
  if (!/^[\w-]+$/.test(id)) { failed.push(`${label} (id non valido)`); continue; }
  const out = path.join(AUDIO, `${id}.mp3`);
  if (fs.existsSync(out) && fs.statSync(out).size > 10000) { ok[id] = 1; continue; }
  const src = path.join(TMP, id);
  try {
    execFileSync("curl", ["-sSL", "--fail", "--retry", "3", "-o", src,
      `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`]);
    const head = fs.readFileSync(src).subarray(0, 64).toString("latin1").toLowerCase();
    if (head.includes("<!doctype html") || head.includes("<html")) throw new Error("Drive ha risposto con una pagina web (file non condiviso?)");
    // mono 96 kbps: più che sufficiente per studiare una parte, ~3 MB per canzone
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", src,
      "-vn", "-map_metadata", "-1", "-ac", "1", "-b:a", "96k", out]);
    ok[id] = 1;
    console.log("✓", label);
  } catch (e) {
    failed.push(`${label}: ${e.message.split("\n")[0]}`);
    try { fs.unlinkSync(out); } catch {}
  } finally {
    try { fs.unlinkSync(src); } catch {}
  }
}

// rimuove gli audio di canzoni non più in scaletta
for (const f of fs.readdirSync(AUDIO)) {
  if (f.endsWith(".mp3") && !wanted.has(f.slice(0, -4))) { fs.unlinkSync(path.join(AUDIO, f)); console.log("− rimosso", f); }
}

const ids = Object.keys(ok).sort();
fs.writeFileSync(path.join(AUDIO, "manifest.js"),
  "/* Generato da scripts/sync-audio.mjs: tracce disponibili in audio/ */\n" +
  "window.OMC_AUDIO = {\n" + ids.map((id) => `  "${id}": 1`).join(",\n") + "\n};\n");

console.log(`\n${ids.length} tracce pronte, ${failed.length} non riuscite.`);
if (failed.length) console.log(failed.map((f) => "✗ " + f).join("\n"));
