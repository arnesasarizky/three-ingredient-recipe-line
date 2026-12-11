import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three cheap ingredients only: cabbage, butter, miso.
// The trick is patience: leave the wedges untouched so the cut faces
// char hard while the centres turn silky, then let the miso melt into
// the hot pan juices as a glossy glaze. No extra seasoning is named,
// because the miso carries the salt and the savoury depth.
const line =
  "Char core-on 2-cm cabbage wedges untouched 6 min in hot foaming butter till black-edged, glaze with 1 tbsp miso melted in pan juices: smoky, silky, steak-like.";

// Gate guard: the entry must stay one line of 1-160 characters, so a
// future wording tweak can never silently produce an invalid entry.
if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be 1-160 characters on one line, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters to entry.txt`);
