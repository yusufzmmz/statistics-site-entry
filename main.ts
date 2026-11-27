// NusaData — Indonesia in Numbers: the hand-in program (Node 22, standard
// library only). The site itself is the static app/ folder beside this file;
// this program copies app/ and screenshots/ into the output directory and
// writes dossier.json there with the vendored make.fun library, exactly the
// summary the grader and judge read. vendor/makefun-frontend.ts stays
// byte-for-byte the kit's copy: the scorer rebuilds the dossier with its own
// and compares.
//
// Run it the way the grader does, or locally with an output directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), shotsDir, { recursive: true });
}

// The caps are the gate's own (see the kit's RULES.txt): at most 4
// screenshots of 256 KiB each, at most 993 files and 16 MiB under app/, and
// the dossier text the judge reads is capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
