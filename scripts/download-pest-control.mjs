import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readFileSync } from "node:fs";
const jobs = JSON.parse(readFileSync(new URL("./pc-assets.json", import.meta.url)));
const IMG = join(process.cwd(), "public", "images");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36";
async function get(url, out) {
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(r.status + " " + url);
  const b = Buffer.from(await r.arrayBuffer());
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, b);
  return b.length;
}
let ok = 0;
for (let i = 0; i < jobs.length; i += 4) {
  const s = await Promise.allSettled(jobs.slice(i, i + 4).map(([u, n]) =>
    get(u, join(IMG, n)).then(b => { ok++; console.log("✓", n, (b/1024|0)+"kb"); })));
  s.filter(x=>x.status==="rejected").forEach(x=>console.error("✗", x.reason?.message));
}
console.log(`\n${ok}/${jobs.length} downloaded`);
