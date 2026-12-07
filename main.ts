import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke = 'You have been driving in circles for forty minutes. Good news: north is probably not south.';

function validateEntry(text: string): void {
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes < 1 || bytes > 200) {
    throw new Error(`entry.txt must be 1-200 UTF-8 bytes; got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
}

function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

validateEntry(joke);
const outDir = outputDirectory();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), joke, 'utf8');
