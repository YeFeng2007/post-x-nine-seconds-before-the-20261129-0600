// Entry program for the "Nine seconds before the deadline" bounty.
//
// The entry itself is the X post carrying the video; this program only hands
// the post's address to the grader. It copies POST.json from the repository
// root into the output directory, and does nothing else. Node 22, standard
// library only: no network, no clock, no files outside this repository.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// out/POST.json is then byte for byte this directory's POST.json.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the post address before handing it to the grader: POST.json
// must be a JSON object carrying the post URL as a string.
let postUrl: string;
try {
  const parsed: unknown = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8'));
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    throw new Error('POST.json must be a JSON object with a string "url" field');
  }
  postUrl = (parsed as { url: string }).url;
} catch (err) {
  console.error(`POST.json is invalid in ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
  console.log(`Copied POST.json for ${postUrl}`);
} catch (err) {
  console.error(`POST.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
