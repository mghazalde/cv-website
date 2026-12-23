import React from 'react';
import { usePreference } from './preferences';
import { Storefront } from './Storefront';
import { InteractiveLifecycleCards } from './InteractiveLifecycleCards';
import { ToolAndPaymentDisclosure } from './InfoCards';
import { PortfolioContent, PortfolioCareer, ProfileStats, projectCases, renderHighlight } from './portfolio';
import { installLanguage, applyLanguage } from './language';
import { jumpTo } from './scroll';
import './original-layout.css';

const sections=[
 ['projects','Projects','Projekte'], ['career','Career','Karriere'], ['lifecycle','SDLC & STLC','SDLC & STLC'], ['skills','Skills','Skills'], ['ai','AI in the work','KI in der Arbeit'],
 ['domain','Domain','Fachgebiet'], ['more','Credentials','Qualifikationen'],
 ['impact','Impact','Ergebnisse'], ['tests','Live test','Live-Test'], ['perf','Performance','Performance'], ['contact','Contact','Kontakt'],
] as const;
const icons={
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 moon:'M20.5 15.3A8.4 8.4 0 0 1 8.7 3.5 8.8 8.8 0 1 0 20.5 15.3Z',
 grid:'M4 6h16M4 12h16M4 18h16',close:'M6 6l12 12M6 18 18 6',
 original:'M10 7 5 12l5 5M5 12h14',
 pdf:'M12 3v12m-4-4 4 4 4-4M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
};
function Icon({name}:{name:keyof typeof icons}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>}

export function App(){
 const [language,setLanguage]=usePreference('cvlang','en',['en','de'] as const);
 const [appearance,setAppearance]=usePreference('cvtheme','system',['system','light','dark'] as const);
 const [system,setSystem]=React.useState<'dark'|'light'>(()=>typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 const [menu,setMenu]=React.useState(false),[active,setActive]=React.useState('');
 const pane=React.useRef<HTMLDivElement>(null),content=React.useRef<HTMLDivElement>(null),nav=React.useRef<HTMLElement>(null),menuButton=React.useRef<HTMLButtonElement>(null),progress=React.useRef<HTMLDivElement>(null);
 const de=language==='de',theme=appearance==='system'?system:appearance;
 const pdf=(de?'/Mohamed_Ghazal_CV_DE.pdf':'/Mohamed_Ghazal_CV.pdf');
 const cvLabel=de?'Lebenslauf herunterladen (PDF)':'Download CV (PDF)';
 React.useEffect(()=>{const m=matchMedia('(prefers-color-scheme: dark)');const update=()=>setSystem(m.matches?'dark':'light');m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[]);
 React.useEffect(()=>{if(content.current)return installLanguage(content.current)},[]);
 React.useEffect(()=>{applyLanguage(language);document.documentElement.lang=language},[language]);
 React.useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
 React.useEffect(()=>{const id=location.hash.slice(1);if(id)requestAnimationFrame(()=>jumpTo(id))},[]);
 React.useEffect(()=>{
  const errors:string[]=[];(window as any).__cvErr=errors;
  const err=(e:ErrorEvent)=>errors.push(String(e.message||'Page error'));
  const rej=(e:PromiseRejectionEvent)=>errors.push(String(e.reason||'Promise rejected'));
  window.addEventListener('error',err);window.addEventListener('unhandledrejection',rej);
  return()=>{window.removeEventListener('error',err);window.removeEventListener('unhandledrejection',rej)};
 },[]);
 React.useEffect(()=>{
  const scroller=pane.current;if(!scroller)return;
  const sync=()=>{
   const top=(nav.current?.offsetHeight||0)+32;
   const y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
   let id='',nearest=-Infinity;for(const [key] of sections){const y=document.getElementById(key)?.getBoundingClientRect().top;if(y!==undefined&&y<=top&&y>nearest){nearest=y;id=key}}
   if(max>0&&y>=max-5)id='contact';setActive(id);if(progress.current)progress.current.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,y/max)):0})`;
  };
  sync();const onResize=()=>{sync();setMenu(false)};
  window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',onResize);
  let resizeFrame=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(sync)});if(content.current)ro.observe(content.current);
  return()=>{window.removeEventListener('scroll',sync);window.removeEventListener('resize',onResize);cancelAnimationFrame(resizeFrame);ro.disconnect()};
 },[]);
 React.useEffect(()=>{
  if(!menu)return;
  const click=(evt:MouseEvent)=>{if(!nav.current?.contains(evt.target as Node))setMenu(false)};
  const key=(evt:KeyboardEvent)=>{if(evt.key==='Escape'){setMenu(false);menuButton.current?.focus()}};
  document.addEventListener('click',click);document.addEventListener('keydown',key);return()=>{document.removeEventListener('click',click);document.removeEventListener('keydown',key)};
 },[menu]);
 const go=(id:string)=>(event:React.MouseEvent<HTMLAnchorElement>)=>{event.preventDefault();setMenu(false);jumpTo(id,true)};
  return <div className="mg-host">
  <div className="cv-root mg-scroll" ref={pane} data-theme={theme} lang={language}>
   <nav className="mg-nav" ref={nav} aria-label={de?'Portfolio-Navigation':'Portfolio navigation'}>
    <div className="mg-nav-inner">
     <a className="mg-brand" href="#mg-top" onClick={go('mg-top')} aria-label={de?'Interactive Portfolio: Startseite':'Interactive Portfolio: Home'}><img src="/apple-touch-icon.png" alt="" width="33" height="33"/><span>Interactive Portfolio</span></a>
     <div className="mg-nav-quick">{sections.filter(([id])=>['impact','career','skills','projects','contact'].includes(id)).map(([id,en,ger])=><a key={id} aria-current={active===id?'location':undefined} href={'#'+id} onClick={go(id)}>{de?ger:en}</a>)}</div>
     <div className="mg-tools">
      <button ref={menuButton} className="mg-icon-control mg-picker" type="button" aria-label={de?'Abschnitte':'Sections'} aria-expanded={menu} aria-controls="mg-section-list" onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'grid'}/></button>
      <button className="mg-icon-control" type="button" aria-label={de?'Switch to English':'Auf Deutsch wechseln'} onClick={()=>setLanguage(de?'en':'de')}><span className="mg-lang">{de?'EN':'DE'}</span></button>
      <button className="mg-icon-control" type="button" aria-label={theme==='light'?(de?'Dunkelmodus einschalten':'Switch to dark mode'):(de?'Hellmodus einschalten':'Switch to light mode')} onClick={()=>setAppearance(theme==='light'?'dark':'light')}><Icon name={theme==='light'?'moon':'sun'}/></button>
      <a className="mg-icon-control mg-view-switch" href="/classic/">Classic Portfolio</a>
      <a className="mg-icon-control mg-pdf" href={pdf} target="_blank" rel="noopener noreferrer" aria-label={cvLabel} title={cvLabel}><Icon name="pdf"/><span>CV</span></a>
     </div>
    </div>
    <div className="mg-progress" aria-hidden="true"><div ref={progress}/></div>
    <div className="mg-section-list" id="mg-section-list" hidden={!menu}>
     {sections.map(([id,en,ger])=><a key={id} aria-current={active===id?'location':undefined} href={'#'+id} onClick={go(id)}>{de?ger:en}<span aria-hidden="true">↗</span></a>)}
     <button className="mg-reset" type="button" onClick={()=>setAppearance('system')}>{de?'Systemdarstellung verwenden':'Use system appearance'}{appearance==='system'?' ✓':''}</button>
    </div>
   </nav>
   <main className="mg-content" ref={content}><Storefront de={de} go={go} stats={<ProfileStats/>} cases={projectCases} renderHighlight={renderHighlight}/><PortfolioCareer de={de}/>
    <section className="mg-shelf mg-lifecycle-shelf" id="lifecycle" aria-labelledby="mg-lifecycle-title">
     <h2 className="mg-shelf-heading" id="mg-lifecycle-title">{de?'SDLC & STLC in meiner Arbeit':'SDLC & STLC in my work'}</h2>
     <InteractiveLifecycleCards de={de}/>
    </section><div><ToolAndPaymentDisclosure><PortfolioContent de={de}/></ToolAndPaymentDisclosure></div></main>
  </div>
 </div>;
}
