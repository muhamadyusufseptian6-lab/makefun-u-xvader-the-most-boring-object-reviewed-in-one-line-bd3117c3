// The Most Boring Object, Reviewed in One Line.
// Writes one funny, true review of a tea towel to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, deterministic: the same run always writes
// the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 154 characters: a tea towel that has never absorbed a drop,
// yet hangs on the oven handle like it pays rent.
const ENTRY =
  "My tea towel has absorbed exactly nothing since 2019, yet it still hangs on the oven handle like it pays rent. Five stars for confidence, zero for drying.";

// The kit gate only accepts UTF-8 text of 1-200 characters, so enforce
// that here and fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

// Resolve the repository directory from this script's own location,
// never from the working directory.
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
