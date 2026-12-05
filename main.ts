// News-image entry for 5 December 2026 (Node 22, standard library only).
// The image is entry.png beside this file: a newspaper front page summing up
// Saturday 5 December 2026 — Cuba leaflet plane, Sarov blast, Papua riots,
// Kim's China visit, the Fort Hood execution ruling, and India's rate rise.
// The program copies it to /output/entry.png (or MAKEFUN_OUTPUT_DIR when set),
// then reports on stderr whether the picture is past the gate's limits, so a
// local run shows any problem before submission. It uses no network, reads
// nothing but the image beside it, and its output is byte-identical on every
// run: it copies one fixed file, and the check prints to stderr only.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));

const bytes = statSync(source).size;
const head = readFileSync(source).subarray(0, 33);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((v, i) => head[i] === v);
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
const problems: string[] = [];
if (!isPng) problems.push('entry.png is not a PNG');
if (bytes > 1048576) problems.push(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
if (problems.length > 0) {
  for (const p of problems) console.error(`gate: ${p}`);
  process.exitCode = 1;
} else {
  console.error(`ok: entry.png ${width}x${height}, ${bytes} bytes, within the gate limits`);
}
