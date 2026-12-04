import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The committed artwork is the complete entry. No network, clock or randomness.
const outputDirectory = process.argv[2] ?? process.env.OUTPUT_DIR ?? '/output';
const image = readFileSync(new URL('./entry.png', import.meta.url));
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(resolve(outputDirectory, 'entry.png'), image);
