import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

export function writeEntry(text: string): string {
  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const filePath = join(outDir, 'entry.txt');
  writeFileSync(filePath, text, 'utf8');
  return filePath;
}
