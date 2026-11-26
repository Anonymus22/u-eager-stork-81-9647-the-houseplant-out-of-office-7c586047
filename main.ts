import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A neglected fern files its own out-of-office reply: not dead, just
// disappointed — and the cactus handles the mail from now on.
const ENTRY =
  "Out of office: last watered in March. Not dead, just disappointed. Forward all mail to the cactus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate: 1-120 chars, not only whitespace, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`ENTRY must be 1-120 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.error(`entry.txt written: ${ENTRY.length} characters`);
