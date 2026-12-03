// Prints prompt + explanation of the given item ids (to check wording against real labels).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ContentPack } from '../src/types';
const [pack, ...ids] = process.argv.slice(2);
const p: ContentPack = (await import(pathToFileURL(join(import.meta.dirname, '../src/data/content', pack + '.ts')).href)).default;
for (const it of p.items) if (it.kind === 'form' && (!ids.length || ids.includes(it.id))) console.log(`\n${it.id}\nQ: ${it.prompt}\nE: ${it.explanation}`);
