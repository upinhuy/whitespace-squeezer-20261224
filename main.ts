// Whitespace Squeezer: fastest Node 22 normalizer.
// One byte-level pass over the input Buffer into an output Buffer.
// A blank is a space (0x20) or a tab (0x09) and nothing else; a line ends
// at LF (0x0A) and nowhere else. Every other byte is copied unchanged.
// Runs of blanks between two characters of a line become one space; runs
// at a line's start or end are dropped; LFs are kept exactly as they are.
// Reads /input/<id>.in (the only file in /input) and writes /output/<id>.out.
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR override the directories for the
// local process driver; the grader mounts /input and /output.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + '/' + name);
const n = buf.length;
const out = Buffer.allocUnsafe(n);
let o = 0;
let pend = false;
let bol = true;
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b > 32) {
    if (pend) { out[o++] = 32; pend = false; }
    out[o++] = b;
    bol = false;
  } else if (b === 10) {
    out[o++] = 10;
    bol = true;
    pend = false;
  } else if (b === 32 || b === 9) {
    if (!bol) pend = true;
  } else {
    if (pend) { out[o++] = 32; pend = false; }
    out[o++] = b;
    bol = false;
  }
}
writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), out.subarray(0, o));
