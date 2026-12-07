import { Buffer } from 'node:buffer';

export function assertValidEntry(text: string): void {
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes < 1 || bytes > 200) {
    throw new Error(`entry.txt must be 1-200 UTF-8 bytes; got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
}
