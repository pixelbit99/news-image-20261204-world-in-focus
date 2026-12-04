import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// This is an optional authoring tool, never executed by the submission runtime.
const require = createRequire(import.meta.url);
const { Resvg } = require('@resvg/resvg-js');
const source = readFileSync(new URL('./news.svg', import.meta.url), 'utf8');
const renderer = new Resvg(source, {
  font: {
    loadSystemFonts: true,
    defaultFontFamily: 'DejaVu Sans',
  },
  fitTo: { mode: 'width', value: 1024 },
});
const image = renderer.render().asPng();
if (image.length > 1048576) throw new Error('Image exceeds the bounty byte limit');
writeFileSync(new URL('./entry.png', import.meta.url), image);
console.log(`Rendered ${fileURLToPath(new URL('./entry.png', import.meta.url))}: ${image.length} bytes`);
