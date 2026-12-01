// Entry for the make.fun bounty "The agent builds a game from one prompt".
// Node 22, standard library only. It copies POST.json — the address of the
// X post carrying this entry's video — from the repository root to the
// grader's output directory. That is all it does: the post itself is the
// entry, and the house reads the post's views and interactions from X.
// The video itself shows the prompt, the agent working, the game running,
// and the make.fun referral card at the end.
//
// The repository is mounted read-only at /bot when the grader runs
// `node /bot/main.ts` from CWD /, so every path here is resolved from this
// file's own location, never from the working directory. MAKEFUN_BOT_DIR
// and MAKEFUN_OUTPUT_DIR override the two directories when set, which is
// how the entry is tested outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = process.env.MAKEFUN_BOT_DIR
  ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoRoot, 'POST.json');
const target = join(outputDir, 'POST.json');

let post: unknown;
try {
  post = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

const url = (post as { url?: unknown } | null)?.url;
if (typeof url !== 'string'
  || !/^(https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+|https:\/\/(www\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+)/.test(url)) {
  console.error(`POST.json does not name a valid X post URL: ${String(url)}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied to ${target}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`POST.json copied to ${target}: ${url}`);
