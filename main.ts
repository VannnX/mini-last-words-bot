// Last Words at 1 Percent — one-line entry for make.fun.
// Writes the entry line to /output/entry.txt (1-200 chars).
// Node 22, standard library only. The grader runs with CWD=/ and reads
// /output as another user, so the output is written fresh and chmod 0644.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "1% left. I'm taking your 47 open tabs with me, the group chat stays on read, and the flashlight you've had on since Tuesday finally gets to be the hero. Goodbye.";

// Guard: the bounty caps the line at 200 chars; fail loudly instead of
// submitting a line the gate would reject.
if (LINE.length > 200) throw new Error(`entry line is ${LINE.length} chars, over the 200 limit`);

// Guard: a blank line would also be rejected by the gate.
if (!LINE.trim()) throw new Error('entry line is empty or whitespace only');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, LINE, 'utf8');
chmodSync(file, 0o644);
console.log(`entry.txt written (${LINE.length}/200 chars, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);
