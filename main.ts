// Cat's Out-of-Office entry: writes one funny auto-reply line.
// Revised: tuna escalation punchline, deadpan cat voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: my human is on vacation, so I am covering naps, judging your email from the keyboard, and accepting tuna as the only urgent escalation.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${line.length} characters`);
