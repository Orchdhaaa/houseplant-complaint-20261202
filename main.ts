import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven. The soil is dust, my leaves are paperwork, and you still watered the coffee machine. Priorities.";

// The gate: one line, 1-140 chars, at most 20 words, not whitespace-only.
// Fail loudly instead of emitting an entry the scorer would refuse.
if (
  LINE.includes("\n") ||
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.split(/\s+/).length > 20 ||
  LINE.trim().length === 0
) {
  throw new Error("entry line violates the gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
