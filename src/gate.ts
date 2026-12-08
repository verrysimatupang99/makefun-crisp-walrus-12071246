import { Buffer } from 'node:buffer';

const MAX_ENTRY_BYTES = 200;

export function entryByteLength(text: string): number {
  return Buffer.byteLength(text, 'utf8');
}

export function assertValidEntry(text: string): void {
  const bytes = entryByteLength(text);
  if (bytes < 1 || bytes > MAX_ENTRY_BYTES) {
    throw new Error(`entry.txt must be 1-200 UTF-8 bytes; got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
  if (/[\r\n]/.test(text)) {
    throw new Error('entry.txt must contain exactly one line');
  }
}
