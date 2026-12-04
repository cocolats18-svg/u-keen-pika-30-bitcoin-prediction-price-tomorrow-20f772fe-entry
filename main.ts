import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin closes Sunday 6 December 2026 at $53,480.
const entry = `Bitcoin closes Sunday 6 December 2026 at $53,480. After this week's slide to $53,000, dip-buyers defend the round-number level and short-covering lifts price back toward $53,500, but thin weekend liquidity caps the bounce. Wrong if $52,000 breaks — then $51,500 follows fast.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
