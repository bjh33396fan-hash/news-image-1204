// ROLE: entry point. Friday 4 December 2026 in one picture: 25 world stories from six continents
// (13 illustrated cards, 12 briefs), each one dated that day, plus a date check of what was left out.
// The picture is entry.png beside this file (rendered from src/page.html); this program copies those exact
// bytes to /output/entry.png, so two runs always write identical bytes. Node 22, standard library only.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(src, out);

// The gate takes a whole PNG of at most 1 MiB and 1024x1024 pixels; say so on stderr if this one is past either.
const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
