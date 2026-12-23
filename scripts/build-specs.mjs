// Builds site/specs.json: the real Playwright spec code shown next to each in-page check
// in the "Live test" section. Source of truth: e2e/tests/*.spec.ts.
//   node scripts/build-specs.mjs           write site/specs.json
//   node scripts/build-specs.mjs --check   exit 1 if site/specs.json is out of date (run by the SPEC-SYNC spec)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const testsDir = join(root, 'e2e', 'tests');
const out = join(root, 'site', 'specs.json');
const REPO = 'https://github.com/mghazalde/cv-website';
const REPORT = 'https://mghazalde.github.io/cv-website/latest/';

// Browser smoke check slug -> related Playwright CI spec. The browser runs no Playwright code.
const MAP = {
  'cv-files': 'PDF-01',
  'contact-links': 'CRD-02',
  'section-nav': 'NAV-02',
  'portfolio-switch': 'STYLE-01',
  'active-language': 'LANG-02',
  'active-theme': 'THEME-01',
  'lifecycle-controls': 'LIFECYCLE-01',
  'viewport-fit': 'STYLE-02',
  'runtime-errors': 'SM-01',
  'phone-privacy': 'CRD-03',
};

const files = readdirSync(testsDir).filter((f) => f.endsWith('.spec.ts')).sort();
const sources = files.map((f) => [f, readFileSync(join(testsDir, f), 'utf8').split('\n')]);

function extract(id) {
  for (const [file, lines] of sources) {
    // a test block, or a `for` loop that generates several tests, both indented by 2 spaces
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      const indent = l.match(/^ */)[0];
      const isTest = l.startsWith(indent + 'test(') && (l.includes(`'${id} `) || l.includes(`'${id}: `));
      const isLoop = l.startsWith('  for (') && l.includes(`'${id}'`);
      if (!isTest && !isLoop) continue;
      const end = isTest ? indent + '});' : '  }';
      let j = i;
      while (j < lines.length && lines[j] !== end) j++;
      if (j >= lines.length) throw new Error(`no end found for ${id} in ${file}`);
      const code = lines.slice(i, j + 1).map((x) => (x.startsWith(indent) ? x.slice(indent.length) : x)).join('\n');
      return { id, file, line: i + 1, code };
    }
  }
  throw new Error(`spec ${id} not found in e2e/tests`);
}

const items = {};
for (const [slug, id] of Object.entries(MAP)) {
  const s = extract(id);
  items[slug] = { id: s.id, file: s.file, url: `${REPO}/blob/main/e2e/tests/${s.file}#L${s.line}`, code: s.code };
}
const json = JSON.stringify({ repo: REPO, report: REPORT, items }, null, 2) + '\n';

if (process.argv.includes('--check')) {
  const cur = existsSync(out) ? readFileSync(out, 'utf8') : '';
  if (cur !== json) {
    console.error('site/specs.json is out of date. Run: node scripts/build-specs.mjs');
    process.exit(1);
  }
  console.log('site/specs.json is up to date');
} else {
  writeFileSync(out, json);
  console.log('wrote site/specs.json with', Object.keys(items).length, 'specs');
}
