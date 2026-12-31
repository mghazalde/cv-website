import { test, expect } from '@playwright/test';
import { ProjectsPage } from '../pages/projects';

test('STYLE-01 Interactive is the homepage and the named switch preserves preferences @mobile', async ({page}, info) => {
  const unrelated: string[] = [];
  page.on('request', request => {
    if (/\binstinct\.com\b/.test(request.url())) unrelated.push(request.url());
  });
  await page.goto('/');
  await expect(page.locator('.mg-store-title h1')).toHaveText('Mohamed Ghazal');
  await expect(page.locator('#projects .mg-project-tile')).toHaveCount(8);
  await expect(page.locator('.mg-case-grid, .mg-case-card')).toHaveCount(0);
  expect(page.frames()).toHaveLength(1);
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await page.getByRole('button',{name:'Hellmodus einschalten'}).click();
  await expect(page.getByRole('link',{name:'Lebenslauf herunterladen (PDF)'})).toHaveAttribute('href','/Mohamed_Ghazal_CV_DE.pdf');
  const classic = page.getByRole('link', {name: 'Classic Portfolio', exact: true});
  await expect(classic).toHaveAttribute('href','/classic/');
  if (info.project.name === 'desktop') {
    await classic.focus();
    await page.keyboard.press('Enter');
  } else {
    await classic.tap();
  }
  await expect(page).toHaveURL(/\/classic\/$/);
  await expect(page.locator('h1.cv-h1')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang','de');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.getByRole('link',{name:'Interactive Portfolio',exact:true}).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(classic).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang','de');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  expect(unrelated).toEqual([]);
});

test('STYLE-02 direct anonymous route has no horizontal overflow @mobile', async ({page}) => {
  const response = await page.goto('/apple-style/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveText(/Mohamed\s*Ghazal/);
  await expect(page.getByRole('link',{name:'Classic Portfolio',exact:true})).toHaveAttribute('href','/classic/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth + 1));
});

test('STYLE-03 browse the Store shelves and open a matching case study @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('.mg-store-emblem path[data-mark=mg]')).toBeVisible();
  await expect(page.getByRole('navigation',{name:'Browse by topic'}).getByRole('link')).toHaveCount(9);
  const highlights = page.locator('#mg-feature-rail');
  const next = page.getByRole('button',{name:'Next card: Highlights.'});
  const previous = page.getByRole('button',{name:'Previous card: Highlights.'});
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await next.click();
  await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await previous.click();
  await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBe(0);
  await page.locator('#mg-project-shelf-rail').getByRole('button',{name:/SIMO Payment Switch/}).click();
  await expect(page.locator('#mg-shelf-case-5-details').getByRole('heading')).toHaveText('SIMO Payment Switch');
  await expect(page.locator('#projects .mg-project-tile')).toHaveCount(8);
});

test('STYLE-04 all eight projects are in one row and open their own case study @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const shelf = page.getByRole('region', {name:/^Projects\. Eight case studies/});
  const rail = shelf.locator('#mg-project-shelf-rail');
  const cards = rail.locator('.mg-project-tile');
  const projects = [
    [1, 'Selenium-to-Playwright Migration'], [5, 'SIMO Payment Switch'], [2, 'Ria Money Transfer'],
    [7, 'Sybase-to-Oracle Migration'], [4, 'Piraeus Bank'], [3, 'epay Green Card'],
    [6, 'OMV Payment System'], [8, 'RBL Bank UAT'],
  ] as const;
  await expect(cards).toHaveCount(projects.length);
  await new ProjectsPage(page).traverseInteractiveRail(projects.length);
  const details = rail.locator('.mg-project-slot-details:visible');
  const numbered = ['Selenium to Playwright: migrating 1,500 regression tests','Ria Money Transfer','epay Green Card','Piraeus Bank Card Management System','SIMO Payment Switch','OMV Payment System','Sybase-to-Oracle Migration','RBL Bank UAT'];
  for (const [index, [id, title]] of projects.entries()) {
    const card = cards.nth(index);
    await expect(card.locator('.mg-project-tile-title')).toHaveText(title);
    await expect(card).toHaveAttribute('id',`mg-shelf-case-${id}`);
    await card.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => scrollY);
    await card.click();
    await expect(card).toHaveAttribute('aria-expanded','true');
    await expect(cards.and(rail.locator('[aria-expanded=true]'))).toHaveCount(1);
    await expect(details.getByRole('heading')).toHaveText(numbered[id-1]);
    await expect(card).toBeHidden();
    expect(await details.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement!.getBoundingClientRect();return Math.abs(a.top-b.top)<1&&Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1})).toBe(true);
    await expect(details.getByRole('button',{name:'Close case study'})).toBeFocused();
    await expect(details.locator('dt')).toHaveText(['Problem','Work','Tools','Result']);
    expect(await details.locator('dd').evaluateAll(xs=>xs.every(x=>x.textContent?.trim()))).toBe(true);
    expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThan(4);
  }
  const open = cards.last();
  const close = details.getByRole('button',{name:'Close case study'});
  await close.click();
  await expect(details).toBeHidden();
  await expect(open).toBeFocused();
  await open.press('Space');
  await expect(details).toBeVisible();
  await open.press('Escape');
  await expect(details).toBeHidden();
  await page.getByRole('button', {name:'Auf Deutsch wechseln'}).click();
  await expect(shelf).toHaveCount(0);
  const germanShelf=page.getByRole('region', {name:/^Projekte\. Acht Fallstudien/});
  await expect(germanShelf.locator('.mg-project-tile')).toHaveCount(8);
  await germanShelf.locator('#mg-shelf-case-1').click();
  await expect(germanShelf.locator('#mg-shelf-case-1-details h3')).toHaveText('Selenium zu Playwright: Migration von 1.500 Regressionstests');
  await expect(germanShelf.locator('#mg-shelf-case-1-details dt')).toHaveText(['Ausgangslage','Arbeit','Werkzeuge','Ergebnis']);
});

test('STYLE-05 Career shows six working role cards and links skill evidence @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const career = page.locator('#career');
  const cards = career.locator('#mg-career-rail .mg-role-card');
  const reveals = career.locator('.mg-role-reveal:visible');
  const visibleCards = career.locator('#mg-career-rail .mg-role-slot:not([hidden]) .mg-role-card');
  const order = await page.locator('.mg-content section[id]').evaluateAll(els => els.map(el => el.id).filter(id => !id.startsWith('mg-highlight-content')));
  expect(order).toEqual(['mg-feature','projects','career','lifecycle','approaches','skills','ai','domain','more','tests','perf','languages-contact']);
  expect(await career.evaluate(el => el.previousElementSibling?.id)).toBe('projects');
  await expect(cards).toHaveCount(6);
  await expect(reveals).toHaveCount(0);
  const colors = await cards.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).backgroundColor));
  expect(new Set(colors).size).toBe(1);
  const allSameSize = async () => new Set(await visibleCards.evaluateAll(nodes => nodes.map(node => {
    const el=node as HTMLElement; return `${el.offsetWidth}×${el.offsetHeight}`;
  }))).size;
  await expect.poll(allSameSize).toBe(1);
  await expect(career.getByRole('button',{name:'Previous card: Career'})).toBeDisabled();
  for (let i = 0; i < 6; i++) {
    const card = cards.nth(i);
    const title = await card.locator('.mg-role-title').innerText();
    const id = (await card.getAttribute('aria-controls'))!;
    const details = career.locator(`#${id}`);
    await card.click();
    await expect(card).toHaveAttribute('aria-expanded','true');
    await expect(reveals).toHaveCount(1);
    await expect(details.getByRole('heading')).toHaveText(title);
    await expect(details.getByRole('listitem').first()).toBeVisible();
    await expect(card).toBeHidden();
    await expect(visibleCards).toHaveCount(5);
    const ids = await visibleCards.evaluateAll(nodes => nodes.map(node => node.id));
    expect(ids).toEqual(['r6','r5','r4','r3','r2','r1'].filter((_, n) => n !== i).map(id => `mg-career-role-${id}`));
    expect(await details.evaluate((el) => {
      const panel = el.getBoundingClientRect();
      const area = el.parentElement!.getBoundingClientRect();
      const rail = el.parentElement!.querySelector('#mg-career-rail')!.getBoundingClientRect();
      return Math.abs(panel.width - area.width) < 1 && panel.bottom <= rail.top + 1;
    })).toBe(true);
  }
  const lastClose = reveals.getByRole('button',{name:'Close role details'});
  await expect(lastClose).toBeFocused();
  await lastClose.press('Escape');
  await expect(reveals).toHaveCount(0);
  await expect(cards.last()).toBeFocused();
  await expect(career.getByRole('button',{name:'Next card: Career'})).toBeDisabled();
  await cards.last().press('Enter');
  await expect(reveals).toHaveCount(1);
  await lastClose.click();
  await expect(reveals).toHaveCount(0);
  await expect(career.getByRole('heading',{name:'Time by focus'})).toBeVisible();
  await expect(career.getByRole('heading',{name:'Years by country'})).toBeVisible();
  await page.getByRole('searchbox',{name:'Search skills'}).or(page.getByRole('textbox',{name:'Search skills'})).fill('Oracle DB');
  await page.getByRole('button',{name:'Oracle DB',exact:true}).click();
  const oracleEvidence = page.getByRole('region',{name:'Oracle DB',exact:true});
  await expect(oracleEvidence.getByRole('button',{name:/^Open Career card:/})).toHaveCount(1);
  await expect(reveals).toHaveCount(0);
  await oracleEvidence.getByRole('button',{name:'Open Career card: Senior Software Test Engineer',exact:true}).click();
  await expect(career.locator('#mg-career-role-r3')).toHaveAttribute('aria-expanded','true');
  await expect(reveals.getByText('Matching experience',{exact:true})).toBeInViewport();
  await expect(reveals).toContainText('International Turnkey Systems');
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(career.getByRole('button',{name:'Nächste Karte: Karriere'})).toBeVisible();
  await expect(cards.first().locator('.mg-role-years')).toHaveText(/2022–heute/);
  await expect(career.getByText('Passende Erfahrung',{exact:true})).toBeVisible();
  await expect.poll(allSameSize).toBe(1);
});

test('STYLE-06 Career cards show locally bundled employer marks @mobile', async ({page}) => {
  await page.goto('/#career');
  const logos = page.locator('#mg-career-rail .mg-role-brand');
  await expect(logos).toHaveCount(6);
  expect(await logos.evaluateAll(nodes => nodes.map(el => el.getAttribute('data-company')))).toEqual(['epay','epay','its','its','its','aboul-fotouh']);
  await expect.poll(() => logos.locator('img').evaluateAll(nodes => nodes.every(el => {
    const img = el as HTMLImageElement;
    return img.complete && img.naturalWidth > 0 && img.src.startsWith('data:image/png');
  }))).toBe(true);
  await expect(page.locator('#mg-career-role-r4 .mg-role-org')).toHaveText('ITS, Republic Bank (client)');
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(logos).toHaveCount(6);
});

test('STYLE-07 AI workflow preserves its five illustrated cards in both languages @mobile', async ({page}) => {
  await page.goto('/#ai');
  const tiles = page.locator('#ai .mg-ai-card');
  await expect(tiles.locator('h3')).toHaveText(['Draft','Review before merge','Triage','Guidelines','Guardrails']);
  await expect(tiles.locator('svg[aria-hidden=true]')).toHaveCount(5);
  await expect(tiles.last().locator('p')).toContainText('without a human review');
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(tiles.locator('h3')).toHaveText(['Entwurf','Review vor dem Merge','Fehleranalyse','Richtlinien','Leitplanken']);
  await expect(tiles.last().locator('p')).toContainText('ohne menschliches Review');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test('STYLE-08 Projects navigation targets the single illustrated shelf @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#projects');
  const shelf = page.getByRole('region', {name:/^Projects\. Eight case studies/});
  await expect(shelf).toHaveAttribute('id','projects');
  await expect(shelf.getByRole('heading')).toBeInViewport();
  await expect(page.locator('[id="projects"]')).toHaveCount(1);
  await expect(page.locator('.mg-case-grid, .mg-case-card')).toHaveCount(0);
  await page.getByRole('button',{name:'Sections'}).click();
  const menu = page.locator('#mg-section-list');
  await menu.getByRole('link',{name:'Projects'}).click();
  await expect(menu).toBeHidden();
  await expect(shelf.getByRole('heading')).toBeFocused();
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  const germanShelf = page.getByRole('region', {name:/^Projekte\. Acht Fallstudien/});
  const topics = page.getByRole('navigation',{name:'Nach Thema stöbern'});
  await topics.getByRole('link',{name:'Projekte',exact:true}).click();
  await expect(germanShelf.getByRole('heading')).toBeFocused();
  await expect(germanShelf.locator('.mg-project-tile')).toHaveCount(8);
});

test('Toolbox and Payments covers give way to details in the same slot @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#skills');
  const skills=page.locator('#skills'), domain=page.locator('#domain');
  await expect(skills.locator('.mg-illustrated-cover')).toHaveCount(9);
  await expect(skills.locator('.mg-illustrated-cover .mg-illustration')).toHaveCount(9);
  const dimensions=await page.locator('#mg-toolbox-rail .mg-tile,#mg-payment-rail .mg-tile,#mg-project-shelf-rail .mg-tile').evaluateAll(nodes=>new Set(nodes.map(node=>{
    const el=node as HTMLElement;return `${el.offsetWidth}×${el.offsetHeight}`;
  })).size);
  expect(dimensions).toBe(1);
  await skills.getByRole('button',{name:'Next card: Toolbox'}).click();
  await expect.poll(()=>skills.locator('#mg-toolbox-rail').evaluate(rail=>rail.scrollLeft)).toBeGreaterThan(0);
  await skills.getByRole('button',{name:'Previous card: Toolbox'}).click();
  await expect.poll(()=>skills.locator('#mg-toolbox-rail').evaluate(rail=>rail.scrollLeft)).toBe(0);

  await expect(domain.locator('.mg-illustrated-cover')).toHaveCount(14);
  await expect(domain.getByRole('button',{name:/^(?:Payments|Zahlungsverkehr) ATM$/i}).locator('[data-illustration=atm-kiosk]')).toHaveCount(1);
  await expect(domain.locator('.mg-illustrated-cover .cv-logo')).toHaveCount(4);
  await expect(domain.locator('.mg-illustrated-cover .mg-illustration')).toHaveCount(14);
  await domain.getByRole('button',{name:'Next card: Payments'}).click();
  await expect.poll(()=>domain.locator('#mg-payment-rail').evaluate(rail=>rail.scrollLeft)).toBeGreaterThan(0);
  await domain.getByRole('button',{name:'Previous card: Payments'}).click();
  await expect.poll(()=>domain.locator('#mg-payment-rail').evaluate(rail=>rail.scrollLeft)).toBe(0);
  async function testCards(section: typeof skills, summary: string) {
    for (const card of await section.locator('.mg-illustrated-slot').all()) {
      const cover=card.locator('.mg-illustrated-cover'), details=card.locator('.mg-illustrated-detail');
      await cover.click();
      await expect(cover).toBeHidden();
      await expect(details).toBeVisible();
      await expect(details.locator(summary).first()).not.toBeEmpty();
      expect(await details.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement!.getBoundingClientRect();return Math.abs(a.top-b.top)<1&&Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1})).toBe(true);
      const close=details.getByRole('button',{name:'Close details'});
      await expect(close).toBeFocused();
      await close.press('Escape');
      await expect(cover).toBeFocused();
      await expect(details).toBeHidden();
    }
  }
  await testCards(skills,'.cv-tag');
  await testCards(domain,'.mg-info-payment-copy');
  await expect(skills.getByRole('button',{name:'Expand all'})).toHaveCount(0);
  const search=skills.getByRole('searchbox',{name:'Search skills'});
  await search.fill('jenkins');
  await expect(skills.getByRole('button',{name:'Jenkins',exact:true})).toBeVisible();
  await search.fill('!no match!');
  await expect(skills.getByText('Nothing on the CV matches that search.')).toBeVisible();
  await search.clear();
  await expect(skills.locator('.mg-illustrated-cover:visible')).toHaveCount(9);
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(skills.getByRole('button',{name:'Web-Automatisierung'})).toBeVisible();
  await domain.getByRole('button',{name:/^(?:Payments|Zahlungsverkehr) ISO 8583$/i}).click();
  await expect(domain.locator('.mg-info-payment-copy:visible')).toContainText('ISO-8583-Logs analysiert');
});

test('Only Toolbox and Domain share a single open card without moving the target @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#projects');
  const projects=page.locator('#projects'), skills=page.locator('#skills'), domain=page.locator('#domain');
  const panel=page.locator('#skills .mg-illustrated-detail:visible,#domain .mg-illustrated-detail:visible');
  await projects.getByRole('button',{name:/SIMO Payment Switch/}).click();
  const study=projects.getByRole('region',{name:'SIMO Payment Switch',exact:true});
  await expect(study).toBeVisible();
  await skills.getByRole('button',{name:/^Toolbox Web automation$/i}).click();
  await skills.getByRole('button',{name:/^Toolbox Manual testing$/i}).click();
  await expect(panel).toHaveCount(1);
  await expect(skills.getByRole('region',{name:'Manual testing',exact:true})).toBeVisible();
  await skills.getByRole('button',{name:'Regression',exact:true}).click();
  const iso=domain.getByRole('button',{name:/^(?:Payments|Zahlungsverkehr) ISO 8583$/i});
  await iso.scrollIntoViewIfNeeded();
  const top=await iso.evaluate(el=>el.getBoundingClientRect().top);
  await iso.click();
  const kept=domain.getByRole('region',{name:'ISO 8583',exact:true});
  await expect(kept).toBeVisible();
  expect(Math.abs(await kept.evaluate(el=>el.getBoundingClientRect().top)-top)).toBeLessThan(3);
  await expect(panel).toHaveCount(1);
  await expect(skills.getByRole('region',{name:'Manual testing',exact:true})).toBeHidden();
  const ach=domain.getByRole('button',{name:/^(?:Payments|Zahlungsverkehr) ACH$/i});
  await ach.click();
  await expect(kept).toBeHidden();
  await expect(panel).toHaveCount(1);
  await skills.getByRole('button',{name:/^Toolbox Manual testing$/i}).click();
  await expect(domain.getByRole('region',{name:'ACH',exact:true})).toBeHidden();
  await expect(panel).toHaveCount(1);
  await expect(study).toBeVisible();
});

test('Highlights replace their own covers with the interactive sections without jumping @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#mg-feature');
  const shelf=page.locator('#mg-feature');
  const cards=shelf.locator('.mg-highlight-cover');
  await expect(cards).toHaveCount(4);
  await expect(page.locator('section#impact, .cv-race')).toHaveCount(0);
  const ids=['impact','profile','tests','perf'];
  const titles=['1,500 regression scripts, three hours down to 45 minutes','QA automation','Real checks, run in your browser','Load test results, measured with JMeter'];
  for (const [i,kind] of ids.entries()) {
    const cover=shelf.locator(`#mg-highlight-${kind}`);
    const detail=shelf.locator(`#mg-highlight-${kind}-details`);
    await cover.scrollIntoViewIfNeeded();
    const before=await page.evaluate(()=>window.scrollY);
    await cover.click();
    await expect(cover).toBeHidden();
    await expect(detail.getByRole('heading',{name:titles[i],exact:true})).toBeVisible();
    await expect(shelf.locator('.mg-highlight-details:visible')).toHaveCount(1);
    await expect(page.locator(`#${kind}`)).toHaveCount(kind === 'profile' ? 0 : 1);
    expect(await page.evaluate(start=>Math.abs(window.scrollY-start),before)).toBeLessThan(4);
    expect(await detail.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement!.getBoundingClientRect();return Math.abs(a.top-b.top)<1&&Math.abs(a.width-b.width)<1})).toBe(true);
    const close=detail.getByRole('button',{name:'Close section'});
    await expect(close).toBeFocused();
    if(kind==='impact'){
      await detail.getByRole('button',{name:'Run both suites'}).click();
      await expect(detail.getByRole('button',{name:'Run again'})).toBeVisible();
    }
    if(kind==='profile'){
      await expect(detail.getByLabel('QA pipeline summary')).toBeVisible();
      await expect(detail.locator('.cv-pipefoot')).toHaveClass(/is-ok/);
      await expect(detail.locator('.cv-pipefoot span')).toHaveCount(0);
      await expect(detail.locator('.cv-lead, .mg-profile-links, .cv-stats')).toHaveCount(0);
      await expect(detail.getByRole('heading',{name:'QA in practice',exact:true})).toHaveCount(0);
      await expect(page.getByLabel('QA pipeline summary')).toHaveCount(1);
    }
    if(kind==='tests'){
      await detail.getByRole('button',{name:'Run tests'}).click();
      await expect(detail.getByRole('button',{name:'Running...'})).toBeDisabled();
      expect(await page.evaluate(start=>Math.abs(window.scrollY-start),before)).toBeLessThan(4);
    }
    await close.press('Escape');
    await expect(cover).toBeFocused();
    await expect(detail).toBeHidden();
  }
  const categories=page.getByRole('navigation',{name:'Browse by topic'});
  await categories.getByRole('link',{name:'Impact',exact:true}).click();
  const detail=shelf.locator('#mg-highlight-impact-details');
  await expect(detail.getByRole('button',{name:'Close section'})).toBeFocused();
  await expect(detail.getByRole('button',{name:'Run both suites'})).toBeInViewport();
  await expect(shelf.locator('.mg-highlight-details:visible')).toHaveCount(1);
  await expect(page.locator('.cv-race')).toHaveCount(1);
});

test('Pipeline playback and live test auto-follow only inside their open Highlight @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/#mg-feature');
  const snapshot=()=>page.evaluate(()=>[window.scrollY,document.querySelector('#mg-feature-rail')!.scrollLeft]);
  const pipeline=page.locator('#mg-highlight-profile-details');
  const pipeBody=pipeline.locator('.mg-highlight-body');
  const pipeCover=page.locator('#mg-highlight-profile');
  await pipeCover.scrollIntoViewIfNeeded();
  await pipeCover.click();
  await expect(pipeline.getByRole('button',{name:'Close section'})).toBeFocused();
  const sameOuter = async (before:number[]) => {
    const after=await snapshot();
    expect(after[0]).toBe(before[0]);
    expect(Math.abs(after[1]-before[1])).toBeLessThan(4);
  };
  // The cleaned-up pipeline can fit at desktop width. Exercise follow in a shorter panel too.
  await pipeBody.evaluate(body=>{body.style.maxHeight='215px';});
  const pipeOuter=await snapshot();
  const pipeFooter=pipeline.locator('.cv-pipefoot');
  const footerFits=()=>pipeBody.evaluate(body=>{
    const footer=body.querySelector('.cv-pipefoot')!.getBoundingClientRect();
    const panel=body.getBoundingClientRect();
    return footer.top>=panel.top-1 && footer.bottom<=panel.bottom+1;
  });
  await expect.poll(()=>pipeBody.evaluate(e=>e.scrollTop)).toBeGreaterThan(0);
  await expect.poll(footerFits).toBe(true);
  await sameOuter(pipeOuter);
  await pipeBody.evaluate(e=>e.dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaY:-30})));
  await pipeBody.evaluate(e=>{e.scrollTop=0;});
  await expect(pipeFooter).toHaveClass(/is-ok/, {timeout:6500});
  expect(await pipeBody.evaluate(e=>e.scrollTop)).toBe(0);
  await pipeline.getByRole('button',{name:'Replay pipeline'}).click();
  await expect(pipeFooter).toHaveClass(/is-ok/, {timeout:6500});
  await expect.poll(()=>pipeBody.evaluate(e=>e.scrollTop)).toBeGreaterThan(0);
  await expect.poll(footerFits).toBe(true);
  await sameOuter(pipeOuter);
  await pipeline.getByRole('button',{name:'Close section'}).click();
  await page.emulateMedia({reducedMotion:'reduce'});
  const testCover=page.locator('#mg-highlight-tests');
  await testCover.scrollIntoViewIfNeeded();
  await testCover.click();
  const testPanel=page.locator('#mg-highlight-tests-details');
  const testBody=testPanel.locator('.mg-highlight-body');
  await expect(testPanel.getByRole('button',{name:'Run tests'})).toBeVisible();
  expect(await testBody.evaluate(e=>e.scrollTop)).toBe(0);
  await testPanel.getByRole('button',{name:'Run tests'}).click();
  const testOuter=await snapshot();
  await expect(testPanel.locator('.cv-tdone')).toBeVisible({timeout:13000});
  expect(await testPanel.locator('.cv-tb').count()).toBe(10);
  expect(await testBody.evaluate(e=>e.scrollTop)).toBeGreaterThan(400);
  await sameOuter(testOuter);
  await testPanel.getByRole('button',{name:'Run again'}).click();
  await testBody.evaluate(e=>{e.dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaY:-40}));e.scrollTop=20;});
  await expect.poll(()=>testPanel.locator('.cv-tb').count(),{timeout:4500}).toBeGreaterThan(2);
  expect(await testBody.evaluate(e=>e.scrollTop)).toBe(20);
});

test('Toolbox skill picks keep the page still and evidence opens only its named Career role @mobile', async ({page}, info) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#skills');
  const toolbox=page.locator('#skills'), rail=toolbox.locator('#mg-toolbox-rail'), career=page.locator('#career');
  const manual=toolbox.locator('#mg-skill-group-2').locator('..');
  await toolbox.getByRole('button',{name:'Next card: Toolbox'}).click();
  await expect.poll(()=>rail.evaluate(el=>el.scrollLeft)).toBeGreaterThan(200);
  await manual.getByRole('button',{name:/^Toolbox Manual testing$/i}).click();
  const regression=manual.getByRole('button',{name:'Regression',exact:true});
  await regression.scrollIntoViewIfNeeded();
  const position=()=>toolbox.evaluate(el=>({y:scrollY,rail:el.querySelector('#mg-toolbox-rail')!.scrollLeft,top:el.getBoundingClientRect().top,career:document.querySelector('#career')!.getBoundingClientRect().height,hash:location.hash}));
  const at=await position();
  if(info.project.name==='mobile')await regression.tap();else await regression.click();
  await expect(regression).toHaveAttribute('aria-pressed','true');
  await expect(career.locator('.mg-role-reveal:visible')).toHaveCount(0);
  const after=await position();
  expect({...after,rail:at.rail}).toEqual(at);
  expect(Math.abs(after.rail-at.rail)).toBeLessThan(4);
  const matches=manual.getByRole('region',{name:'Regression',exact:true}).getByRole('button',{name:/^Open Career card:/});
  await expect(matches).toHaveCount(3);
  // Go to the last result instead of implicitly opening the first of three.
  await matches.last().click();
  const target=career.locator('#mg-career-detail-r6');
  await expect(career.locator('.mg-role-reveal:visible')).toHaveCount(1);
  await expect(target).toBeVisible();
  await expect(target.getByRole('button',{name:'Close role details'})).toBeFocused();
  await expect.poll(()=>target.evaluate(el=>Math.abs(el.getBoundingClientRect().top-document.querySelector('.mg-nav')!.getBoundingClientRect().bottom-12))).toBeLessThan(3);
  await page.goto('/#skills');
  await page.reload();
  await expect(career.locator('.mg-role-reveal:visible')).toHaveCount(0);
  await expect(toolbox.locator('.cv-tag[aria-pressed=true]')).toHaveCount(0);
});


test('Languages keep their card and Contact links still jump to the contact cards above the footer @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#contact');
  const final = page.locator('#languages-contact');
  const creds = page.locator('#more');
  await expect(creds.getByRole('heading',{name:'Certifications and education'})).toBeVisible();
  await expect(creds.getByRole('heading',{name:'Recognition',exact:true})).toBeVisible();
  await expect(creds.getByRole('heading',{name:'Languages'})).toHaveCount(0);
  await expect(final.getByRole('heading',{name:'Languages'})).toBeVisible();
  await expect(final.getByRole('heading',{name:'Contact'})).toBeInViewport();
  expect(await final.evaluate(el=>[el.previousElementSibling?.id,el.nextElementSibling?.tagName])).toEqual(['perf','FOOTER']);
  const languagesCard = await final.locator('.cv-card').boundingBox();
  const performanceCard = await page.locator('#perf .cv-pcard').boundingBox();
  expect(Math.abs(languagesCard!.x - performanceCard!.x)).toBeLessThan(1);
  expect(Math.abs(languagesCard!.width - performanceCard!.width)).toBeLessThan(1);
  await expect(final.getByRole('link',{name:/^Email m\.aa\.ghazal@gmail\.com$/i})).toHaveAttribute('href',/^mailto:/);
  await expect(final.getByRole('link',{name:/^LinkedIn mohamed-ghazal-309595194$/i})).toHaveAttribute('href',/^https:\/\/www\.linkedin\.com\//);
  await expect(final.getByRole('link',{name:/^GitHub mghazalde$/i})).toHaveAttribute('href',/^https:\/\/github\.com\//);
  await expect(final.getByRole('link',{name:'Download CV PDF document'})).toHaveAttribute('href','/Mohamed_Ghazal_CV.pdf');
  const contactCTA = page.getByRole('link',{name:'Get in touch'});
  await expect(contactCTA).toHaveAttribute('href','#contact');
  const bounds=await contactCTA.boundingBox();
  expect(bounds!.height).toBeGreaterThanOrEqual(50);
  expect(bounds!.width).toBeGreaterThanOrEqual(136);
  await contactCTA.click();
  await expect(final.getByRole('heading',{name:'Contact'})).toBeFocused();
  await expect(final.getByRole('heading',{name:'Languages'})).toBeInViewport();
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await page.getByRole('link',{name:'Kontakt aufnehmen',exact:true}).click();
  await expect(final.getByRole('heading',{name:'Sprachen'})).toBeInViewport();
  await expect(final.getByRole('heading',{name:'Kontakt'})).toBeFocused();
});

test('Contact renders five illustrated cards, keeping the original links and downloading the selected language @mobile', async ({page}, info) => {
  const width = info.project.name === 'mobile' ? 320 : 1280;
  await page.setViewportSize({width,height:900});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#contact');
  const contact = page.locator('.mg-contact-cards');
  await expect(contact).toHaveAccessibleName('Contact');
  const cards = contact.locator('.mg-credential-card');
  await expect(cards).toHaveCount(5);
  await expect(cards.locator('h4')).toHaveText(['Location','Email','LinkedIn','GitHub','Download CV']);
  await expect(contact.locator('svg[aria-hidden=true]')).toHaveCount(5);
  await expect(contact.getByRole('article')).toContainText('Munich, Germany (CET / CEST)');
  await expect(contact.getByRole('link')).toHaveCount(4);
  await expect(contact.getByRole('link',{name:/^Email m\.aa\.ghazal@gmail\.com$/i})).toHaveAttribute('href','mailto:m.aa.ghazal@gmail.com');
  await expect(contact.getByRole('link',{name:/^LinkedIn mohamed-ghazal-309595194$/i})).toHaveAttribute('href','https://www.linkedin.com/in/mohamed-ghazal-309595194');
  await expect(contact.getByRole('link',{name:/^GitHub mghazalde$/i})).toHaveAttribute('href','https://github.com/mghazalde');
  const layout = await cards.evaluateAll(entries=>entries.map(card=>{
    const {x,y,right}=card.getBoundingClientRect();
    const copy=card.querySelector('.mg-credential-copy')!.getBoundingClientRect();
    const art=card.querySelector('.mg-credential-art')!.getBoundingClientRect();
    return {x,y,right,rightAligned: art.x >= copy.right};
  }));
  expect(layout.every(box=>box.x>=0 && box.right<=width+1 && box.rightAligned)).toBe(true);
  expect(Math.abs(layout[1].x-layout[0].x)<1).toBe(width===320);
  expect(Math.abs(layout[1].y-layout[0].y)<1).toBe(width===1280);
  for (const [label, filename] of [['Download CV PDF document','Mohamed_Ghazal_CV.pdf'],['Lebenslauf herunterladen PDF-Dokument','Mohamed_Ghazal_CV_DE.pdf']]) {
    const link = page.locator('.mg-contact-cards').getByRole('link',{name:label});
    await expect(link).toHaveAttribute('href','/'+filename);
    await link.focus();
    const download = page.waitForEvent('download');
    await page.keyboard.press('Enter');
    expect((await download).suggestedFilename()).toBe(filename);
    if (label==='Download CV PDF document') {
      await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
      await expect(cards.locator('h4')).toHaveText(['Standort','E-Mail','LinkedIn','GitHub','Lebenslauf herunterladen']);
      await expect(cards.first()).toContainText('München, Deutschland (MEZ / MESZ)');
    }
  }
  await page.goto('/classic/#contact');
  await expect(page.locator('#contact ~ ul a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('.mg-contact-card')).toHaveCount(0);
});

test('Contact link cards respond to hover and press, and clicking the illustration follows the link', async ({page, context}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#contact');
  const contact = page.locator('.mg-contact-cards');
  const location = contact.getByRole('article');
  const linkedIn = contact.getByRole('link',{name:/^LinkedIn mohamed-ghazal-309595194$/i});
  const art = linkedIn.locator('svg');
  await location.hover();
  await expect(location).toHaveCSS('background-image','none');
  await expect(linkedIn).toHaveCSS('background-image','none');
  await art.hover();
  await expect(linkedIn).toHaveCSS('background-image',/linear-gradient/);
  await expect(linkedIn).toHaveCSS('transform','none'); // no motion when the viewer asks for reduced motion
  const hover = await linkedIn.evaluate(el=>getComputedStyle(el).backgroundImage);
  // Verify the browser follows the exact destination without relying on LinkedIn's login gate.
  const profile = 'https://www.linkedin.com/in/mohamed-ghazal-309595194';
  await context.route(profile,route=>route.fulfill({status:200,body:'Contact link destination'}));
  const destination = context.waitForEvent('request',{predicate:request=>request.url()===profile && request.isNavigationRequest()});
  const popup = page.waitForEvent('popup');
  await page.mouse.down();
  const pressed = await linkedIn.evaluate(el=>getComputedStyle(el).backgroundImage);
  expect(pressed).toContain('linear-gradient');
  expect(pressed).not.toBe(hover);
  await page.mouse.up();
  await destination;
  await (await popup).close();
});

test('Each Contact illustration has its own hover motion', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/#contact');
  const contact = page.locator('.mg-contact-cards');
  for (const [id, art, motion] of [
    ['location','.mg-contact-pin','pin-hop'], ['email','.mg-contact-flap','mail-open'],
    ['linkedin','.mg-contact-linkedin-motion','linkedin-rise'], ['github','.mg-contact-tail','github-wave'],
    ['cv','.mg-contact-download-arrow','download-drop'],
  ]) {
    const card=contact.locator(`[data-contact=${id}]`);
    await card.hover();
    await expect(card.locator(art)).toHaveCSS('animation-name','mg-contact-'+motion);
  }
});

test('Credentials show five bilingual cards with a responsive full-width layout @mobile', async ({page}, info) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  const width = info.project.name === 'mobile' ? 320 : 1280;
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const section = page.locator('#more');
  const education = section.getByRole('region',{name:'Certifications and education'}).getByRole('article');
  const recognition = section.getByRole('region',{name:'Recognition', exact:true}).getByRole('article');
  await expect(education).toHaveCount(3);
  await expect(recognition).toHaveCount(2);
  await expect(education.first()).toContainText('ISTQB Certified Tester Foundation Level');
  await expect.poll(() => education.first().locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(education.nth(1)).toContainText('ITIL v3 Foundation Certificate in IT Service Management');
  await expect(education.last()).toContainText('Alexandria University');
  await expect(recognition.first()).toContainText('Sybase-to-Oracle database migration project');
  await expect(recognition.last()).toContainText('Maturity Level 3 to Level 5');
  for (const group of [education, recognition]) {
    const boxes = await group.evaluateAll(cards=>cards.map(el=>{const {x,y,width,height,right}=el.getBoundingClientRect();return {x,y,width,height,right};}));
    expect(boxes.every(box=>box.x>=0 && box.right<=width+1)).toBe(true);
    for (const next of boxes.slice(1)) {
      expect(Math.abs(next.x-boxes[0].x)<1).toBe(width===320);
      expect(Math.abs(next.y-boxes[0].y)<1).toBe(width===1280);
      if (width===1280) expect(next.height).toBeCloseTo(boxes[0].height,0);
    }
  }
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(section.getByRole('heading',{name:'Qualifikationen und Anerkennung'})).toBeVisible();
  await expect(section.getByRole('region',{name:'Zertifizierungen und Ausbildung'}).getByText(/Universität Alexandria/)).toBeVisible();
  await expect(section.getByRole('region',{name:'Auszeichnungen'}).getByRole('heading',{name:'Vorbereitung des CMMI-Audits'})).toBeVisible();
  await page.getByRole('button',{name:'Hellmodus einschalten'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  expect(await section.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
});


test('Interactive hero contains the moved summary, stats and working links @mobile', async ({page}) => {
  await page.goto('/');
  const hero=page.locator('#mg-top');
  const summary=hero.locator('.mg-hero-summary');
  await expect(summary.locator('.cv-lead')).toContainText('ISTQB-certified, with 14+ years');
  const stats=hero.locator('.mg-hero-stats .cv-stat');
  await expect(stats.locator('b')).toHaveText(['14+','1500','75%','5','12']);
  await expect(stats.locator(':scope > span')).toHaveText(['years in QA','scripts migrated','shorter regression runtime','engineers led','releases a year tested']);
  await expect(page.locator('section#profile')).toHaveCount(0);
  const [nameBox,summaryBox]=await Promise.all([hero.locator('h1').boundingBox(),summary.boundingBox()]);
  expect(summaryBox!.y).toBeGreaterThanOrEqual(nameBox!.y+nameBox!.height);
  await expect(page.getByRole('heading',{name:'QA in practice',exact:true})).toHaveCount(0);
  await expect(page.getByLabel('QA pipeline summary')).toHaveCount(0);
  await summary.getByRole('link',{name:'See the impact',exact:true}).click();
  await expect(page.locator('#mg-highlight-impact-details').getByRole('button',{name:'Run both suites'})).toBeInViewport();
  await expect(page.locator('section#impact')).toHaveCount(0);
  await summary.getByRole('link',{name:'Explore the career',exact:true}).click();
  await expect(page.locator('#career')).toBeInViewport();
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(summary.locator('.cv-lead')).toContainText('ISTQB-zertifiziert');
  await expect(stats.locator(':scope > span').first()).toHaveText('Jahre in der QA');
  await expect(summary.getByRole('link',{name:'Ergebnisse ansehen',exact:true})).toHaveAttribute('href','#impact');
  await expect(summary.getByRole('link',{name:'Karriere ansehen',exact:true})).toHaveAttribute('href','#career');
});

test('Delivery methods are illustrated in Interactive and text-first in Classic, above Toolbox in both @mobile', async ({page}, info) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const methods = page.locator('#approaches');
  const cards = methods.locator('.mg-method-card');
  const skills = page.locator('#skills');
  const search = skills.getByRole('searchbox');
  const en = ['Agile/Scrum','Waterfall','Shift Left Testing'];
  const de = ['Agile/Scrum','Wasserfall (Waterfall)','Shift Left Testing'];
  await expect(page.locator('#approaches + #skills')).toHaveCount(1);
  await expect(methods.getByRole('heading', {level: 2})).toHaveText('Delivery and testing approaches');
  await expect(cards.getByRole('heading', {level: 3})).toHaveText(en);
  await expect.poll(() => cards.locator('img').evaluateAll(images => images.every(img => (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
  const cover = skills.locator('.mg-illustrated-cover').first();
  expect((await cards.first().boundingBox())!.height).toBeCloseTo((await cover.boundingBox())!.height, 0);
  if (info.project.name === 'mobile') {
    await methods.getByRole('button',{name:'Next card: Delivery and testing approaches'}).click();
    await expect.poll(() => methods.locator('.mg-shelf-rail').evaluate(rail => rail.scrollLeft)).toBeGreaterThan(0);
  }
  await search.fill('shift left');
  await expect(cards).toHaveCount(3);
  await expect(skills.getByText('Nothing on the CV matches that search.')).toHaveCount(0);
  await skills.getByRole('link',{name:'Shift Left Testing',exact:true}).click();
  await expect(cards.last().getByRole('heading')).toBeFocused();
  await expect(cards.last()).toBeInViewport();
  await search.fill('');
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await expect(methods.getByRole('heading',{level:2})).toHaveText('Vorgehensmodelle und Testansätze');
  await expect(cards.getByRole('heading',{level:3})).toHaveText(de);
  await expect(cards.last()).toContainText('Akzeptanzkriterien');
  await search.fill('wasserfall');
  await expect(skills.getByRole('link',{name:'Wasserfall (Waterfall)',exact:true})).toHaveAttribute('href','#method-waterfall');
  await page.getByRole('link',{name:'Classic Portfolio',exact:true}).click();
  await expect(page.locator('#approaches + #skills')).toHaveCount(1);
  await expect(methods.getByRole('heading',{level:2})).toHaveText('Vorgehensmodelle und Testansätze');
  const entries = methods.getByRole('listitem');
  await expect(entries).toHaveCount(3);
  await expect(methods.locator('img, .cv-method-card, .mg-method-card')).toHaveCount(0);
  await expect(entries.getByRole('heading',{level:3})).toHaveText(de);
  await expect(entries.last()).toContainText('Akzeptanzkriterien');
  await skills.locator('input.cv-input').fill('wasserfall');
  await expect(skills.getByRole('link',{name:'Wasserfall (Waterfall)',exact:true})).toHaveAttribute('href','#method-waterfall');
  await skills.getByRole('link',{name:'Wasserfall (Waterfall)',exact:true}).click();
  await expect(entries.nth(1)).toBeInViewport();
  await page.evaluate(()=>localStorage.setItem('cvlang','en'));
  await page.reload();
  await expect(entries.getByRole('heading',{level:3})).toHaveText(en);
});

test('STYLE-09 Migration case study leads the shelf and opens as a wide two-column paper @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#projects');
  const shelf = page.getByRole('region', {name:/^Projects\. Eight case studies/});
  const rail = shelf.locator('#mg-project-shelf-rail');
  // First card in the shelf is the migration case study.
  await expect(rail.locator('.mg-project-tile').first()).toHaveAttribute('id','mg-shelf-case-1');
  await expect(rail.locator('.mg-project-tile').first().locator('.mg-project-tile-title')).toHaveText('Selenium-to-Playwright Migration');
  await rail.locator('#mg-shelf-case-1').click();
  const study = page.locator('#mg-shelf-case-1-details');
  await expect(study.getByRole('heading')).toHaveText('Selenium to Playwright: migrating 1,500 regression tests');
  await expect(study.locator('dt')).toHaveText(['Problem','Work','Tools','Result']);
  const facts = study.locator('.mg-case-fact');
  await expect(facts.nth(0).locator('dd')).toContainText('built on SHAFT ENGINE');
  await expect(facts.nth(0).locator('dd')).toContainText('dedicated runner that kept Maven dependencies warm');
  await expect(facts.nth(0).locator('dd')).toContainText('dependency downloads pushed a full run to three hours');
  await expect(facts.nth(1).locator('dd')).toContainText('proof of concept on the most critical payment flows');
  await expect(facts.nth(1).locator('dd')).toContainText('Page Object Model framework');
  await expect(facts.nth(1).locator('dd')).toContainText('coached our manual testers into automation');
  await expect(facts.nth(2).locator('dd')).toContainText('Playwright (JavaScript/TypeScript), Allure, GitHub Actions, Jenkins');
  await expect(facts.nth(3).locator('dd')).toContainText('Runtime dropped from three hours to 45 minutes (-75%)');
  await expect(facts.nth(3).locator('dd')).toContainText('all 1,500 scripts now run on every pull request');
  // The open paper is wider than a closed tile; the facts use two columns when there is room for them.
  const narrow = (page.viewportSize()?.width ?? 0) < 721;
  const paper = (await study.boundingBox())!;
  const closed = (await rail.locator('#mg-shelf-case-5').boundingBox())!;
  if (!narrow) expect(paper.width).toBeGreaterThan(closed.width * 1.3);
  const columns = await study.locator('.mg-case-facts').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length);
  expect(columns).toBe(narrow ? 1 : 2);
  // German shows the approved translation, not the English text.
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  const germanShelf = page.getByRole('region', {name:/^Projekte\. Acht Fallstudien/});
  await expect(germanShelf.locator('.mg-project-tile').first()).toHaveAttribute('id','mg-shelf-case-1');
  // The open paper stays open across the language switch and shows the German text.
  await expect(germanShelf.locator('#mg-shelf-case-1')).toHaveAttribute('aria-expanded','true');
  await expect(study.getByRole('heading')).toHaveText('Selenium zu Playwright: Migration von 1.500 Regressionstests');
  await expect(study.locator('dt')).toHaveText(['Ausgangslage','Arbeit','Werkzeuge','Ergebnis']);
  await expect(facts.nth(0).locator('dd')).toContainText('Maven-Dependencies warm hielt');
  await expect(facts.nth(3).locator('dd')).toContainText('Flaky-Test-Quote sank auf 3 %');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
