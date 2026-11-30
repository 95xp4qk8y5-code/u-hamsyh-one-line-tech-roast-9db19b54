import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 160;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ROAST_LINE =
  'AI reasoning mode burns forty seconds of visible logic just to talk itself out of the right answer it had in sentence one.';

const charCount = [...ROAST_LINE].length;
const byteCount = Buffer.byteLength(ROAST_LINE, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  ROAST_LINE.trim().length === 0 ||
  !/^[\x20-\x7E]+$/.test(ROAST_LINE)
) {
  throw new RangeError(`Invalid roast line (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, ROAST_LINE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
if (readFileSync(outPath, 'utf8') !== ROAST_LINE) {
  throw new Error('Output readback verification failed');
}
