// TDD-lite tests for the boring-object review entry.
// Kit requirements: /output/entry.txt is UTF-8 text, 1-200 characters,
// not only whitespace, a single line, deterministic, stdlib-only main.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const mainTs = join(repoDir, "main.ts");

const EXPECTED =
  "My tea towel has absorbed exactly nothing since 2019, yet it still hangs on the oven handle like it pays rent. Five stars for confidence, zero for drying.";

function runMain(outDir) {
  execFileSync("node", ["--experimental-strip-types", mainTs], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"), "utf8");
}

test("main.ts exists and imports only the standard library", () => {
  assert.ok(existsSync(mainTs), "main.ts must exist");
  const src = readFileSync(mainTs, "utf8");
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
  const allowed = new Set(["node:fs", "node:path", "node:url"]);
  for (const imp of imports) {
    assert.ok(allowed.has(imp), `non-stdlib import: ${imp}`);
  }
});

test("entry.txt is 1-200 chars, one line, not only whitespace", () => {
  const outDir = mkdtempSync(join(tmpdir(), "boring-object-"));
  const text = runMain(outDir);
  assert.equal(text, EXPECTED);
  assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length}`);
  assert.ok(text.trim().length > 0, "must not be only whitespace");
  assert.ok(!text.includes("\n"), "must be a single line");
});

test("output is deterministic across runs", () => {
  const a = runMain(mkdtempSync(join(tmpdir(), "boring-object-")));
  const b = runMain(mkdtempSync(join(tmpdir(), "boring-object-")));
  assert.equal(a, b);
});
