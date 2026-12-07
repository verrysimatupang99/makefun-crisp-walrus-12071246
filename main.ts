import { entryText } from './src/joke.ts';
import { assertValidEntry } from './src/gate.ts';
import { writeEntry } from './src/output.ts';

assertValidEntry(entryText);
writeEntry(entryText);
