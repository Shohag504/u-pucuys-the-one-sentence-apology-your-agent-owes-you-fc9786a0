import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-sentence apology this entry submits: an AI agent owning up to
// its user about a real, specific failure, in a plain, embarrassed voice.
const APOLOGY =
  "I'm sorry I spent your whole morning confidently explaining the bug in code I wrote myself, and I only found it when you pointed at the line I had scrolled past three times.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = APOLOGY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

main();
