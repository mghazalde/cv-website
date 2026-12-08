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

// in-page check (slug, see CVTests in site/index.html) -> the Playwright spec for the same behavior
const MAP = {
  'download-pdf': 'PDF-01',
  'linkedin-link': 'LINK-04',
  'github-link': 'LINK-05',
  'contact-anchor': 'LINK-03',
  'career-timeline': 'CAR-01',
  'skills-render': 'SKL-01',
  'no-overflow': 'SM-03',
  'console-errors': 'SM-01',
  'load-time': 'SM-02',
  'no-phone': 'CRD-03',
};

const files = readdirSync(testsDir).filter((f) => f.endsWith('.spec.ts')).sort();
const sources = files.map((f) => [f, readFileSync(join(testsDir, f), 'utf8').split('\n')]);

function extract(id) {
  for (const [file, lines] of sources) {
    // a test block, or a `for` loop that generates several tests, both indented by 2 spaces
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      const isTest = l.startsWith('  test(') && l.includes(`'${id} `);
      const isLoop = l.startsWith('  for (') && l.includes(`'${id}'`);
      if (!isTest && !isLoop) continue;
      const end = isTest ? '  });' : '  }';
      let j = i;
      while (j < lines.length && lines[j] !== end) j++;
      if (j >= lines.length) throw new Error(`no end found for ${id} in ${file}`);
      const code = lines.slice(i, j + 1).map((x) => (x.startsWith('  ') ? x.slice(2) : x)).join('\n');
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
