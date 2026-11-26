// Statlas — hand-in program for the make.fun "best national statistics
// site" bounty (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML,
// CSS and ES modules that a browser opens at app/index.html, with no build
// step and no network loads. This program is only the courier. It copies
// app/ and screenshots/ into the output directory and writes dossier.json
// there with the vendored make.fun library, exactly as the scorer expects:
// the dossier must come out byte for byte as buildDossier writes it, so
// vendor/makefun-frontend.ts is used untouched.
//
// After the hand-in it verifies its own work: it walks the assembled
// output, recounts the app files and bytes and the screenshots against the
// competition's caps, and prints a one-line manifest. The verification
// writes nothing — the output stays exactly what the scorer reads.
//
// Run it the way the grader does, with MAKEFUN_OUTPUT_DIR standing in for
// /output outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, passed to buildDossier so an over-limit entry fails
// here with the library's own words instead of at the gate: at most 4
// screenshots of at most 256 KiB each, at most 993 files and directories
// and 16 MiB in app/, and 160 KiB of dossier text.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  mkdirSync(outputDir, { recursive: true });

  cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  const screenshotsDir = join(repoDir, 'screenshots');
  if (existsSync(screenshotsDir)) {
    cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });
  }

  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_LIMITS));
}

// Counts entries (files and directories together, as the cap counts them)
// and total bytes under a directory, recursively.
function measure(dir: string): { entries: number; bytes: number } {
  let entries = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stats = statSync(path);
    entries += 1;
    if (stats.isDirectory()) {
      const inner = measure(path);
      entries += inner.entries;
      bytes += inner.bytes;
    } else {
      bytes += stats.size;
    }
  }
  return { entries, bytes };
}

function verifyHandIn() {
  const problems: string[] = [];

  const app = measure(join(outputDir, 'app'));
  if (app.entries > DOSSIER_LIMITS.app_max_files) {
    problems.push(`app/ holds ${app.entries} files and directories, over the ${DOSSIER_LIMITS.app_max_files} cap`);
  }
  if (app.bytes > DOSSIER_LIMITS.app_max_bytes) {
    problems.push(`app/ holds ${app.bytes} bytes, over the ${DOSSIER_LIMITS.app_max_bytes} cap`);
  }

  const shotsDir = join(outputDir, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((name) => !name.startsWith('.'))
    : [];
  if (shots.length < 3 || shots.length > DOSSIER_LIMITS.screenshots.max) {
    problems.push(`screenshots/ holds ${shots.length} images; the bounty takes 3 or 4`);
  }
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > DOSSIER_LIMITS.screenshots.max_bytes) {
      problems.push(`screenshot ${name} is ${size} bytes, over the ${DOSSIER_LIMITS.screenshots.max_bytes} cap`);
    }
  }

  if (!existsSync(join(outputDir, 'dossier.json'))) {
    problems.push('dossier.json is missing from the output');
  }

  if (problems.length > 0) {
    throw new Error('Statlas hand-in failed its own checks:\n- ' + problems.join('\n- '));
  }
  console.log(
    `Statlas handed in: app/ ${app.entries} entries, ${app.bytes} bytes; ` +
    `${shots.length} screenshots (${shots.join(', ')}); dossier.json written.`,
  );
}

handIn();
verifyHandIn();
