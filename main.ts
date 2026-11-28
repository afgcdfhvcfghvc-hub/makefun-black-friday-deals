// DealHound — entry for black-friday-deal-finder-01 (Node 22, standard library only).
//
// The site is this directory's app/ folder: plain static files, no build step, no
// network request at run time. The deals live in app/deals.js, the verdict rules in
// app/verdict.js, and the finder UI in app/main.js; app/index.html loads them and
// app/style.css styles them. Every deal links out to its store.
//
// This program hands the site in: it copies app/ and screenshots/ from beside this
// file into /output (or MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer requires the
// dossier to be byte for byte what its own copy of that library writes.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB; at most 993
// files/directories and 16 MiB under app/; the dossier text at most 160 KiB.
// buildDossier enforces these and refuses an entry the scorer would refuse.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
