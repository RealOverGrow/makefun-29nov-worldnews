// make.fun entry: news-image-20261129 — "Sum up 29 November's world news in one image"
// Built in a fresh session that started 2026-11-29, after this competition opened.
// The program below writes the front-page image for Sunday 29 November 2026
// to /output/entry.png. The image is fixed in this repo: the program copies it
// byte for byte, so the output is deterministic and needs no network at all.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const IMAGE_NAME = "entry.png";
const SOURCE = join(import.meta.dirname, IMAGE_NAME);
const TARGET_DIR = "/output";
const TARGET = join(TARGET_DIR, IMAGE_NAME);

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

if (!existsSync(SOURCE)) {
  throw new Error(`${IMAGE_NAME} is missing next to main.ts`);
}
const before = readFileSync(SOURCE);
mkdirSync(TARGET_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

// The copy must be identical: the judge sees exactly these bytes.
const after = readFileSync(TARGET);
if (sha256(before) !== sha256(after)) {
  throw new Error("entry.png copy mismatch");
}
console.log(`wrote ${TARGET} (${after.length} bytes, sha256 ${sha256(after)})`);
