import { readFileSync, writeFileSync } from 'node:fs';
const file = '07-style-switch.spec.ts';
const lines = readFileSync(new URL(`../e2e/tests/${file}`, import.meta.url), 'utf8').split('\n');
const id = 'STYLE-05';
const start = lines.findIndex(line => line.startsWith(`test('${id} `));
const end = lines.findIndex((line, i) => i > start && line === '});');
if (start < 0 || end <= start) throw new Error(`Could not find ${id} in ${file}`);
const spec = { id, file, code: lines.slice(start,end+1).join('\n'), url: `https://github.com/mghazalde/cv-website/blob/main/e2e/tests/${file}#L${start+1}` };
writeFileSync(new URL('./src/career-spec.json', import.meta.url), JSON.stringify(spec,null,2)+'\n');
