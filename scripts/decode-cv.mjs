// The CV PDF is stored as base64 text (public/Abdul_Rehman_CV.pdf.b64)
// so it can be committed through text-only tooling; decode it into
// public/ before Vite copies public assets into dist/.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const b64 = readFileSync(join(root, 'public', 'Abdul_Rehman_CV.pdf.b64'), 'utf8');
writeFileSync(join(root, 'public', 'Abdul_Rehman_CV.pdf'), Buffer.from(b64, 'base64'));
console.log('Decoded public/Abdul_Rehman_CV.pdf');
