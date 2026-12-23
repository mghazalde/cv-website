// Shared read-only browser smoke checks for Interactive and Classic.
// The real Playwright specs are linked separately; they exercise the full user flows.
const lang = () => document.documentElement.lang;
const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const el = (selector) => document.querySelector(selector);
const pdfs = ['/Mohamed_Ghazal_CV.pdf', '/Mohamed_Ghazal_CV_DE.pdf'];
const say = (english, german) => lang() === 'de' ? german : english;
const anchors = ['career', 'lifecycle', 'projects', 'contact'];
const contacts = [
  ['Email', 'mailto:m.aa.ghazal@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/mohamed-ghazal-309595194'],
  ['GitHub', 'https://github.com/mghazalde'],
];

const local = (path) => new URL(path, location.origin).href;
const readLocal = (path) => fetch(path, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(7000) });
const disclosedPhone = /(?:^|[^\w\d])(?:\+|00)\s?\d[\d\s().-]{7,}\d|(?:^|[^\d])0\d{2,4}[\s/-]\d{5,}|\b\d{10,}\b/;

export function makeLiveChecks(view) {
  const interactive = view === 'interactive';
  return [
    ['cv-files', 'CV links serve the expected PDFs', async () => {
      const current = pdfs[lang() === 'de' ? 1 : 0];
      const controls = (interactive ? ['.mg-pdf', '[data-contact="cv"]'] : ['.cv-fab-dl', '#contact ~ ul a[download]']).map(el);
      const valid = await Promise.all(pdfs.map(async (path) => {
        const response = await readLocal(path).catch(() => null);
        if (!response?.ok || !/^application\/pdf(?:;|$)/i.test(response.headers.get('content-type') || '')) return false;
        const bytes = new Uint8Array(await response.arrayBuffer());
        return bytes.length > 5 && String.fromCharCode(...bytes.subarray(0, 5)) === '%PDF-';
      }));
      if (!valid.every(Boolean)) return [false, say('Invalid response: ', 'Ungültige Antwort: ') + valid.map((ok, i) => ok ? '' : ['EN', 'DE'][i]).filter(Boolean).join(', ')];
      if (!controls.every(a => a?.href === local(current))) return [false, say('A CV link points to the wrong language', 'Ein Lebenslauf-Link verweist auf die falsche Sprache')];
      return [true, say('EN and DE files verified; both buttons match the active language', 'PDF-Kennung für EN und DE bestätigt; beide Links passen zur aktiven Sprache')];
    }],
    ['contact-links', 'Recruiter contact links are correct', async () => {
      const candidates = all(interactive ? '.mg-contact-cards a[href]' : '#contact ~ ul a[href]');
      const missing = contacts.filter(([, href]) => !candidates.some(a => a.href === href && (href.startsWith('mailto:') || a.target === '_blank' && a.relList.contains('noopener'))));
      return missing.length ? [false, say('Missing or incorrect: ', 'Fehlt oder ist fehlerhaft: ') + missing.map(([name]) => name).join(', ')] : [true, say('Exact email and profile destinations; no external requests', 'E-Mail und Profilziele stimmen; keine externen Anfragen')];
    }],
    ['section-nav', 'Key navigation targets exist', async () => {
      const root = interactive ? '.mg-nav' : '.cv-nav';
      const missing = anchors.filter(id => all(`[id="${id}"]`).length !== 1 || !el(`${root} a[href="#${id}"]`));
      return missing.length ? [false, say('Missing or duplicate: ', 'Fehlt oder ist doppelt: ') + missing.join(', ')] : [true, say('Career, Lifecycle, Projects and Contact', 'Karriere, Lebenszyklus, Projekte und Kontakt')];
    }],
    ['portfolio-switch', 'Other portfolio view is reachable', async () => {
      const dest = interactive ? '/classic/' : '/';
      const a = el(interactive ? '.mg-view-switch' : '.cv-style-link');
      if (a?.href !== local(dest)) return [false, say('Switch points to the wrong route', 'Der Wechsel-Link verweist auf das falsche Ziel')];
      const response = await readLocal(dest);
      const text = response.ok && /^text\/html(?:;|$)/i.test(response.headers.get('content-type') || '') ? await response.text() : '';
      const marker = interactive ? '/classic/classic.css' : '/apple-style/assets/portfolio.js';
      return [text.includes(marker), text.includes(marker) ? say(`HTTP ${response.status}; correct ${interactive ? 'Classic' : 'Interactive'} page`, `HTTP ${response.status}; richtige ${interactive ? 'Classic' : 'Interactive'}-Ansicht`) : say(`HTTP ${response.status}; expected view marker missing`, `HTTP ${response.status}; Kennzeichen der erwarteten Ansicht fehlt`)];
    }],
    ['active-language', 'Active language matches the page', async () => {
      const labels = { en: ['Career', 'Projects', 'Contact'], de: ['Karriere', 'Projekte', 'Kontakt'] }[lang()];
      const root = interactive ? '.mg-nav' : '.cv-nav';
      const ok = labels && ['career', 'projects', 'contact'].every((id, i) => all(`${root} a[href="#${id}"]`).some(a => a.textContent.replace(/↗/g, '').trim() === labels[i]));
      return [Boolean(ok), ok ? say(`${lang().toUpperCase()} document and navigation agree`, `${lang().toUpperCase()}: Dokumentsprache und Navigation stimmen überein`) : say('Document language and navigation disagree', 'Dokumentsprache und Navigation stimmen nicht überein')];
    }],
    ['active-theme', 'Active theme matches the rendered page', async () => {
      const theme = document.documentElement.dataset.theme;
      const page = el('.cv-root');
      const color = page ? getComputedStyle(page).backgroundColor : '';
      const rgb = color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
      const brightness = rgb ? (+rgb[1] * .2126 + +rgb[2] * .7152 + +rgb[3] * .0722) : null;
      const ok = brightness !== null && ((theme === 'dark' && brightness < 100) || (theme === 'light' && brightness > 155)) && (!interactive || page.dataset.theme === theme);
      return [ok, ok ? say(`${theme === 'dark' ? 'Dark' : 'Light'} theme and page background agree`, `${theme === 'dark' ? 'Dunkler' : 'Heller'} Seitenhintergrund passt zur Darstellung`) : say('Theme and page background disagree', 'Darstellung und Seitenhintergrund stimmen nicht überein')];
    }],
    ['lifecycle-controls', 'Lifecycle tabs and stages are wired', async () => {
      const group = el('#lifecycle .lc-cards');
      if (!group) return [false, say('Lifecycle controls not found', 'Keine Lebenszyklus-Steuerung gefunden')];
      const tabs = all('[role="tab"]', group);
      const active = tabs.filter(tab => tab.getAttribute('aria-selected') === 'true');
      const target = control => document.getElementById(control?.getAttribute('aria-controls'));
      const panel = target(active[0]);
      const stages = panel ? all(interactive ? '.lc-gallery-cover' : '.lc-stages button', panel) : [];
      const valid = tabs.map(t => t.textContent.trim()).join(',') === 'SDLC,STLC' && active.length === 1 &&
        tabs.every(t => { const p = target(t); return p && group.contains(p) && p.getAttribute('role') === 'tabpanel' && p.getAttribute('aria-labelledby') === t.id && p.hidden === (t !== active[0]); }) &&
        stages.length === 6 && stages.every(s => !s.disabled && Boolean(s.textContent.trim()) && panel.contains(target(s))) &&
        (interactive ? new Set(stages.map(target)).size === 6 : stages.filter(s => s.getAttribute('aria-pressed') === 'true').length === 1);
      return [valid, valid ? say(`Two tabs, six ${active[0].textContent} stages with detail targets`, `Zwei Registerkarten, sechs ${active[0].textContent}-Phasen mit Details`) : say('Missing tab, stage or detail target', 'Registerkarte, Phase oder Detailziel fehlt')];
    }],
    ['viewport-fit', 'No page-level horizontal overflow', async () => {
      const page = interactive ? el('.mg-scroll') : document.scrollingElement;
      if (!page) return [false, say('Page scroll container not found', 'Scrollbereich der Seite nicht gefunden')];
      const excess = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth, page.scrollWidth - page.clientWidth);
      return [excess <= 1, say(`${document.documentElement.clientWidth} px viewport; ${excess} px excess`, `${document.documentElement.clientWidth} px Ansichtsbreite; ${excess} px Überlauf`)];
    }],
    ['runtime-errors', 'No recorded browser errors', async () => {
      const errors = window.__cvErr;
      if (!Array.isArray(errors)) return [false, say('Error monitor not available', 'Fehlerüberwachung nicht verfügbar')];
      return [errors.length === 0, errors.length ? say(`${errors.length} browser error(s) since load`, `${errors.length} Browserfehler seit dem Laden`) : say('No console errors, page errors or unhandled rejections recorded', 'Keine Konsolenfehler, Seitenfehler oder unbehandelten Promise-Ablehnungen')];
    }],
    ['phone-privacy', 'Phone number stays off the web page', async () => {
      const site = el('.cv-root');
      if (!site) return [false, say('Page content not found', 'Seiteninhalt nicht gefunden')];
      const tel = all('a[href]').some(a => /^(tel|sms|whatsapp):/i.test(a.protocol) || ['wa.me', 'api.whatsapp.com'].includes(a.hostname));
      const text = site.innerText;
      const found = tel || disclosedPhone.test(text);
      return [!found, found ? say('Telephone link or phone-like text found', 'Telefon-Link oder möglicher Rufnummerntext gefunden') : say('No phone-like visible text or telephone link; PDFs not scanned', 'Kein sichtbarer Rufnummerntext oder Telefon-Link; PDFs nicht geprüft')];
    }],
  ];
}
