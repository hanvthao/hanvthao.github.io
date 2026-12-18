// Lists contact values that are still placeholders. Exit code 1 if any remain.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/config/contact.ts', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('export const contact'), src.indexOf('satisfies Record'));
const hits = body.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /TODO/i.test(l));
if (!hits.length) { console.log('All contact values are filled in.'); process.exit(0); }
console.log('Contact placeholders still in src/config/contact.ts:');
for (const [, l] of hits) console.log('  ' + l.trim());
process.exit(1);
