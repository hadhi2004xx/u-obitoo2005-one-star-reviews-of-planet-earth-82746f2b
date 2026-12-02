// One-Star Reviews of Planet Earth: a single 1-star review line.
// The joke treats the planet as a rented flat: lovely views, but the
// heating breaks every winter, the roof leaks worse each year, and the
// landlord never answers maintenance. Gate: UTF-8, 1 to 159 characters,
// one line, never blank. Verified this session: writes exactly 147
// characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "1 star. Lovely planet, terrible landlord: ",
  "heating breaks every winter, the roof leaks a little more each year, ",
  "and nobody ever answers maintenance.",
];
const line = parts.join("");
const MAX = 159;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
