const ENTRY = "Bug: the app lost all my unsaved work after I ignored 14 save prompts, declined the backup, and closed it just to see what would happen.";
// Gate guard: the entry must be one non-blank line within the 200-char cap.
if (
  ENTRY.length === 0 ||
  ENTRY.length > 200 ||
  ENTRY !== ENTRY.trim() ||
  /[\n\r\t]/.test(ENTRY)
) {
  console.error("entry failed the gate guard");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "out", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
  }
}

writeEntry();
