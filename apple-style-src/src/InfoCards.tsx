import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CarouselRail, Illustration, Chevron } from './Storefront';

type Tone = 'blue'|'mint'|'violet'|'rose'|'amber';
type Effect = 'scan'|'tap'|'flow'|'stack'|'pulse'|'spark'|'swipe'|'page';
type Look = [icon: string, tone: Tone, effect: Effect];
const toolbox: Record<string,Look> = {
 'Web automation':['browser','blue','scan'],'Manual testing':['checklist','mint','tap'],'Mobile':['phone','violet','tap'],'API':['exchange','rose','flow'],
 'Database':['database','blue','stack'],'CI/CD and tools':['pipeline','mint','flow'],'Languages':['code','violet','page'],
 'Performance and monitoring':['chart','amber','pulse'],'AI coding tools':['spark','rose','spark'],
};
const payments: Record<string,Look> = {
 'ISO 8583':['log','blue','scan'],'ACH':['exchange','mint','flow'],'SWIFT':['wire','violet','flow'],'Core Banking':['bank','blue','stack'],
 'Card issuing':['card','mint','swipe'],'Acquiring':['store','amber','flow'],'Visa':['card','blue','swipe'],'Mastercard':['card','rose','swipe'],
 'Diners':['card','violet','swipe'],'American Express':['card','blue','swipe'],'Card management':['layers','violet','stack'],
 'Money transfer':['exchange','mint','flow'],'POS terminals':['pos','rose','tap'],'ATM':['atm','amber','page'],
};
const glyph: Record<string,string> = {
 browser:'M4 5h16v14H4zM4 9h16M8 13l2 2-2 2m5 0h3', checklist:'M7 5h13M7 12h13M7 19h13M2.5 4.5l1 1 1.8-2M2.5 11.5l1 1 1.8-2M2.5 18.5l1 1 1.8-2',
 phone:'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 14h4',exchange:'M4 8h15l-4-4m4 12H4l4 4',
 database:'M4 6v12c0 2 3.5 4 8 4s8-2 8-4V6M4 12c0 2 3.5 4 8 4s8-2 8-4M4 6c0-2 3.5-4 8-4s8 2 8 4-3.5 4-8 4-8-2-8-4Z',
 pipeline:'M7 7h10m-5 0v9m-5 0h10M3 5h4v4H3zm14 0h4v4h-4zM3 14h4v4H3zm14 0h4v4h-4z',
 code:'M8 6 3 12l5 6m8-12 5 6-5 6m-2-14-4 16',chart:'M4 3v17h17M6 15l4-5 4 3 5-7',spark:'M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3Zm8 10 1.05 2.95L23 17l-2.95 1.05L19 21l-1.05-2.95L15 17l2.95-1.05L19 13Z',
 log:'M6 3h9l4 4v14H6zM9 10h6m-6 4h7m-7 4h5',wire:'m3 11 18-7-5 16-4-6-9-3zm9 3 5-6',bank:'M3 9h18l-9-6-9 6Zm2 11h14M7 11v6m5-6v6m5-6v6',
 card:'M3 6h18v12H3zM3 10h18M6 15h4',store:'M4 10h16l-2-5H6l-2 5Zm2 0v10h12V10m-7 10v-5h4v5',layers:'m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5m-18 5 9 5 9-5',
 pos:'M7 3h10v18H7zM9 6h6v6H9zm1 9h.1m3.9 0h.1m-4.1 3h.1m3.9 0h.1',atm:'M4 3h16v18H4zM7 6h10v7H7zm1 11h8',
};
function Mark({icon,brand}:{icon:string;brand?:ReactNode}){
 return <span className="mg-info-mark" aria-hidden="true">
  {brand??<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d={glyph[icon]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/></svg>}
  <span className="mg-info-trace" />
 </span>;
}
function InfoCard({id,title,look,brand,open,change,de,children}:{id:string;title:string;look:Look;brand?:ReactNode;open:boolean;change:(open:boolean)=>void;de:boolean;children:ReactNode}){
 const [icon,tone,effect]=look;
 const next=useRef<'cover'|'close'|null>(null), cover=useRef<HTMLButtonElement>(null), close=useRef<HTMLButtonElement>(null);
 useLayoutEffect(()=>{if(next.current)(next.current==='cover'?cover.current:close.current)?.focus({preventScroll:true});next.current=null;},[open]);
 const dismiss=()=>{next.current='cover';change(false);};
 return <article className="mg-info-card" data-tone={tone} data-effect={effect} data-open={open} onKeyDown={event=>{
  if(open&&event.key==='Escape'){event.preventDefault();dismiss();}
 }}>
  <button ref={cover} type="button" className="mg-info-cover" id={id} aria-expanded={open} aria-controls={id+'-details'} aria-hidden={open||undefined} tabIndex={open?-1:undefined} onClick={()=>{next.current='close';change(true);}}>
   <Mark icon={icon} brand={brand}/><span className="mg-info-name">{title}</span><span className="mg-info-plus" aria-hidden="true">+</span>
  </button>
  <div className="mg-info-detail" id={id+'-details'} role="region" aria-labelledby={id+'-label'} hidden={!open}>
   <div className="mg-info-head">
    <div className="mg-info-head-title"><Mark icon={icon} brand={brand}/><h3 id={id+'-label'}>{title}</h3></div>
    <button ref={close} type="button" className="mg-info-close" aria-label={de?'Details schließen':'Close details'} onClick={dismiss}><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg></button>
   </div>
   <div className="mg-info-copy">{children}</div>
  </div>
 </article>;
}

const skillArt = {
 'Web automation':['terminal','blue'],'Manual testing':['checklist','mint'],'Mobile':['mobile','lilac'],'API':['api','rose'],
 'Database':['database','blue'],'CI/CD and tools':['pipeline','mint'],'Languages':['code','lilac'],
 'Performance and monitoring':['chart','yellow'],'AI coding tools':['ai','rose'],
} as const;
function ToolboxSlot({id,title,open,change,de,children}:{id:string;title:string;open:boolean;change:(open:boolean)=>void;de:boolean;children:ReactNode}){
 const [art,color]=skillArt[title as keyof typeof skillArt];
 const [,tone,effect]=toolbox[title];
 const next=useRef<'cover'|'close'|null>(null),cover=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null);
 useLayoutEffect(()=>{if(next.current)(next.current==='cover'?cover.current:close.current)?.focus({preventScroll:true});next.current=null;},[open]);
 const dismiss=()=>{next.current='cover';change(false);};
 return <article className="mg-toolbox-slot" data-tone={tone} data-effect={effect} data-open={open} onKeyDown={event=>{
  if(open&&event.key==='Escape'){event.preventDefault();dismiss();}
 }}>
  <button ref={cover} id={id} type="button" data-color={color} className="mg-tile mg-project-tile mg-toolbox-cover" aria-expanded={open} aria-controls={id+'-details'} aria-hidden={open||undefined} tabIndex={open?-1:undefined} onClick={()=>{next.current='close';change(true);}}>
   <span className="mg-project-tile-surface">
    <span className="mg-tile-copy"><span className="mg-project-kicker">{de?'Werkzeugkasten':'Toolbox'}</span><strong className="mg-project-tile-title">{title}</strong></span>
    <span className="mg-tile-visual"><Illustration kind={art}/></span>
    <span className="mg-toolbox-trace" aria-hidden="true"/>
    <span className="mg-tile-arrow" aria-hidden="true"><Chevron/></span>
   </span>
  </button>
  <div className="mg-project-slot-details mg-toolbox-detail" id={id+'-details'} role="region" aria-labelledby={id+'-label'} hidden={!open}>
   <header className="mg-highlight-head"><h3 id={id+'-label'}>{title}</h3><button ref={close} type="button" className="mg-project-case-close" aria-label={de?'Details schließen':'Close details'} onClick={dismiss}><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg></button></header>
   <div className="mg-highlight-body" role="group" aria-label={de?'Tools und Nachweise':'Tools and evidence'} tabIndex={0}>{children}</div>
  </div>
 </article>;
}

type SkillGroup = {group:string;items:string[];cap?:string};
export function ToolboxCards({groups,selected,pick,proof,de}:{groups:SkillGroup[];selected:string|null;pick:(skill:string)=>void;proof:(skill:string)=>ReactNode;de:boolean}){
 const [search,setSearch]=useState('');
 const [opened,setOpened]=useState<Set<string>>(new Set());
 const [closedSearch,setClosedSearch]=useState<Set<string>>(new Set());
 const q=search.trim().toLowerCase();
 const shown=groups.map((group,index)=>({group,index,items:group.items.filter(item=>!q||item.toLowerCase().includes(q))})).filter(group=>group.items.length);
 const all=shown.length>0&&shown.every(x=>q?!closedSearch.has(x.group.group):opened.has(x.group.group));
 const allShown=()=>{if(q)setClosedSearch(new Set(all?shown.map(x=>x.group.group):[]));else setOpened(new Set(all?[]:shown.map(x=>x.group.group)));};
 const setOpen=(name:string,open:boolean)=>{
  if(q){setClosedSearch(curr=>{const n=new Set(curr);if(open)n.delete(name);else n.add(name);return n;});}
  else {setOpened(curr=>{const n=new Set(curr);if(open)n.add(name);else n.delete(name);return n;});}
 };
 return <div className="mg-toolbox-cards">
  <div className="mg-toolbox-controls">
   <input type="search" className="cv-input" placeholder={de?'Tool suchen':'Search tools'} value={search} onChange={e=>{setSearch(e.target.value);setClosedSearch(new Set());}} aria-label="Search skills"/>
   <button type="button" className="mg-info-all" onClick={allShown} disabled={!shown.length}>{de?(all?'Alle schließen':'Alle öffnen'):(all?'Collapse all':'Expand all')}</button>
  </div>
  {shown.length?<CarouselRail key={q} id="mg-toolbox" caption={de?'Werkzeugkasten':'Toolbox'} de={de}>
   {shown.map(({group,index,items})=><ToolboxSlot key={group.group} id={`mg-skill-group-${index+1}`} title={group.group} de={de} open={q?!closedSearch.has(group.group):opened.has(group.group)} change={open=>setOpen(group.group,open)}>
    <div className="cv-tags">{items.map(item=><button key={item} type="button" className={'cv-tag'+(q?' is-hit':'')+(selected===item?' is-on':'')} aria-pressed={selected===item} onClick={()=>pick(item)}>{item}</button>)}</div>
    {group.cap&&!q&&<p className="cv-muted cv-gcap">{group.cap}</p>}
    {selected&&items.includes(selected)&&proof(selected)}
   </ToolboxSlot>)}
  </CarouselRail>:<p className="cv-muted">Nothing on the CV matches that search.</p>}
 </div>;
}

export function PaymentCards({topics,descriptions,de,brand}:{topics:string[];descriptions:Record<string,string>;de:boolean;brand:(name:string)=>ReactNode}){
 const [opened,setOpened]=useState<Set<string>>(new Set());
 return <div className="mg-info-grid mg-payment-cards">
  {topics.map((topic,index)=>{
   const logo=brand(topic);
   return <InfoCard key={topic} id={`mg-payment-topic-${index+1}`} title={topic} look={payments[topic]} brand={logo} de={de} open={opened.has(topic)} change={open=>setOpened(curr=>{const next=new Set(curr);if(open)next.add(topic);else next.delete(topic);return next;})}>
    <p className="mg-info-payment-copy">{descriptions[topic]}</p>
   </InfoCard>;
  })}
 </div>;
}
