import {Page} from '@playwright/test';

export class LifecyclePage {
 constructor(readonly page:Page) {}
 get placement(){return this.page.locator('#career + #lifecycle')}
 get classicMenu(){return this.page.locator('.cv-burger')}
 get classicLink(){return this.page.locator('.cv-panel a[href="#lifecycle"]')}
 get classicLanguage(){return this.page.locator('#cv-lang button')}
 get classicTheme(){return this.page.locator('#cv-theme button')}
 get section(){return this.page.locator('#lifecycle')}
 get detail(){return this.section.locator('.lc-detail')}
 get gallery(){return this.section.locator('.lc-gallery')}
 get cards(){return this.gallery.locator('.lc-gallery-slot')}
 cover(name:string){return this.gallery.locator('.lc-gallery-cover').filter({has:this.page.getByText(name,{exact:true})})}
 get revealed(){return this.gallery.locator('.lc-gallery-detail:visible')}
 get revealedTitle(){return this.revealed.getByRole('heading',{level:3})}
 get closeCard(){return this.revealed.getByRole('button',{name:/Close card|Karte schließen/})}
 get title(){return this.detail.getByRole('heading',{level:3})}
 get stages(){return this.section.getByRole('group',{name:/Choose a stage|Phase wählen/}).getByRole('button')}
 tab(name:'SDLC'|'STLC'){return this.section.getByRole('tab',{name,exact:true})}
 stage(name:string){return this.stages.getByText(name,{exact:true})}
 async open(){await this.page.goto('/#lifecycle')}
 async menu(){await this.page.getByRole('button',{name:'Sections',exact:true}).click()}
 async chooseFromMenu(){await this.page.locator('#mg-section-list').getByRole('link',{name:/SDLC & STLC/}).click()}
 async toggleLanguage(){await this.page.getByRole('button',{name:/Auf Deutsch wechseln|Switch to English/}).click()}
 async toggleTheme(){await this.page.getByRole('button',{name:/Switch to (dark|light) mode|Dunkelmodus einschalten|Hellmodus einschalten/}).click()}
}
