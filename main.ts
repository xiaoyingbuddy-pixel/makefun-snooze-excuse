// Writes the funniest one-line excuse for hitting the snooze button to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "I hit snooze because my dream had a plot twist and I had to know how it ended.");
