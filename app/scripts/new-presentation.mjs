#!/usr/bin/env node
// Scaffold a new presentation module.
// Usage: node scripts/new-presentation.mjs <slug> "Title"
import {writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const [slug, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(' ') || slug;
if (!slug) {
  console.error('Usage: node scripts/new-presentation.mjs <slug> "Title"');
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, '..', 'src', 'presentations', `${slug}.ts`);
if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

const stub = `import type {Presentation} from './types';

// One beat per scene, in order. Use DURATION mode (durationInFrames + fps +
// transitionFrames) if you know them, or TIMESTAMP mode (a \`start\` in seconds)
// per scene. The player computes the rest (../lib/timeline.ts).
const presentation: Presentation = {
  slug: '${slug}',
  title: ${JSON.stringify(title)},
  media: '${slug}.mp4',
  fps: 30,
  transitionFrames: 16,
  scenes: [
    {n: '01', label: 'First beat', accent: 'accent', durationInFrames: 140},
    // {n: '02', label: 'Next beat', start: 4.5}, // timestamp mode alternative
  ],
};

export default presentation;
`;

writeFileSync(file, stub);
console.log(`✓ wrote src/presentations/${slug}.ts`);
console.log('Next:');
console.log(`  1. Drop the media at  public/${slug}.mp4`);
console.log('  2. Fill scenes[] — one beat per scene.');
console.log('  3. Register it in  src/presentations/index.ts  (import + push onto PRESENTATIONS).');
console.log('  4. Write the script in  ../voice/scripts/' + slug + '.md  (in your voice).');
console.log(`  5. pnpm dev  →  open  ?p=${slug}`);
