import {expect,test} from '@playwright/test';
import {LifecyclePage} from '../pages/lifecycle';

test('LIFECYCLE-01: Interactive shows six large cards per track and reveals each in place @mobile',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 const lc=new LifecyclePage(page);
 await lc.open();
 const expected={SDLC:['Requirements','Design','Build','Verification','Release','Maintenance'],STLC:['Analysis','Planning','Test design','Setup','Execution','Closure']} as const;
 for(const [track,names] of Object.entries(expected)) {
   await lc.tab(track as 'SDLC'|'STLC').click();
   await expect(lc.cards).toHaveCount(6);
   const start=await lc.cards.first().boundingBox();
   expect(start?.height).toBeGreaterThanOrEqual(340);
   expect(start?.width).toBeGreaterThanOrEqual(240);
   for(const [index,name] of names.entries()) {
     await lc.cover(name).click();
     await expect(lc.revealed).toHaveCount(1);
     await expect(lc.cards.nth(index).getByRole('heading',{name})).toBeVisible();
     await expect(lc.revealed.locator('.lc-gallery-example strong')).not.toBeEmpty();
     expect((await lc.revealed.boundingBox())?.height).toBe(start?.height);
     await lc.closeCard.click();
     await expect(lc.cover(name)).toBeFocused();
   }
 }
});

test('LIFECYCLE-02: menu navigation, keyboard controls, localization and theme @mobile',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 const lc=new LifecyclePage(page);
 await page.goto('/'); await lc.menu(); await lc.chooseFromMenu();
 await expect(lc.section.getByRole('heading',{name:'SDLC & STLC in my work'})).toBeInViewport();
 await lc.tab('SDLC').focus(); await page.keyboard.press('ArrowRight');
 await expect(lc.tab('STLC')).toHaveAttribute('aria-selected','true');
 await lc.cover('Analysis').focus(); await page.keyboard.press('Enter');
 await expect(lc.closeCard).toBeFocused();
 await page.keyboard.press('Escape'); await expect(lc.cover('Analysis')).toBeFocused();
 await lc.cover('Closure').click(); await expect(lc.revealedTitle).toHaveText('Closure');
 await lc.toggleLanguage(); await expect(lc.revealedTitle).toHaveText('Abschluss');
 await lc.toggleTheme(); await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});

test('LIFECYCLE-03: lifecycle sits directly after Career in both views @mobile',async({page})=>{
 const lc=new LifecyclePage(page);
 await page.goto('/'); await expect(lc.placement).toHaveCount(1);
 await page.goto('/classic/'); await expect(lc.placement).toHaveCount(1);
 await expect(lc.title).toHaveText('Requirements');
 await lc.tab('STLC').click(); await lc.stage('Setup').click();
 await expect(lc.title).toHaveText('Setup');
 await lc.classicLanguage.click(); await expect(lc.title).toHaveText('Testumgebung');
 await lc.classicTheme.click(); await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});

test('LIFECYCLE-04: Classic links to the new section from desktop and mobile navigation @mobile',async({page})=>{
 const lc=new LifecyclePage(page);
 await page.goto('/classic/');
 await expect(page.locator('.cv-nav.cv-nav2')).toBeVisible();
 if(await lc.classicMenu.isVisible()){await lc.classicMenu.click();await lc.classicLink.click()}
 else await page.getByRole('link',{name:'SDLC & STLC',exact:true}).click();
 await expect(lc.section.getByRole('heading',{name:'SDLC & STLC in my work'})).toBeInViewport();
});
