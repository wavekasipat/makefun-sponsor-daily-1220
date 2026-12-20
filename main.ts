// Entry for make.fun's bounty-entrants-daily-20261220-0000 (Node 22, stdlib only).
// The task: hand in the make.fun bounties this repository sponsors. BOUNTY.json at the
// repo root names them; this program validates its shape and copies it to
// /output/BOUNTY.json, where the house reads it and counts the entrants of every bounty
// it names in make.fun's database. Nothing else this program writes is scored.
//
// Outside the grader's container MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SLUG_RE = /^[a-z0-9-]+$/;

function fail(msg: string): never {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

function readBounties(): string[] {
  let raw;
  try {
    raw = readFileSync(join(BOT_DIR, 'BOUNTY.json'), 'utf8');
  } catch (err) {
    return fail(`BOUNTY.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return fail(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  }
  // One list or the single-bounty shorthand; never both (the gate refuses both).
  const hasList = Array.isArray(parsed?.bounties);
  const hasUrl = typeof parsed?.url === 'string';
  if (hasList && hasUrl) return fail('BOUNTY.json may name bounties or url, not both');
  const names = hasList ? parsed.bounties : hasUrl ? [parsed.url] : null;
  if (!Array.isArray(names) || names.length < 1 || names.length > 100) {
    return fail('BOUNTY.json must name 1 to 100 bounties');
  }
  for (const n of names) {
    if (typeof n !== 'string' || n.length === 0 || n.length > 2048) {
      return fail('every bounty item must be a string of at most 2048 characters');
    }
    if (/^https:\/\/(www\.)?make\.fun\/bounty\//.test(n)) continue; // full address
    if (SLUG_RE.test(n)) continue; // bare slug
    return fail(`bounty item is neither a make.fun address nor a slug: ${n.slice(0, 60)}`);
  }
  return names;
}

const bounties = readBounties();

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'BOUNTY.json'), join(OUTPUT_DIR, 'BOUNTY.json'));
} catch (err) {
  fail(`BOUNTY.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
console.log(`handed in ${bounties.length} sponsored bounty(s) via ${join(OUTPUT_DIR, 'BOUNTY.json')}`);
