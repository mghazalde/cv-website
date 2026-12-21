import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { MethodSearchLinks, matchingMethods } from './MethodCards';
import { CarouselRail, Illustration, Chevron } from './Storefront';

type DisclosureState={ openId:string|null; select:(id:string|null, anchor?:HTMLElement)=>void };
const ToolAndPaymentContext=createContext<DisclosureState>({openId:null,select:()=>{}});

export function ToolAndPaymentDisclosure({children}:{children:ReactNode}){
 const [openId,setOpenId]=useState<string|null>(null);
 const position=useRef<{element:HTMLElement;top:number}|null>(null);
 const select=useCallback((id:string|null,anchor?:HTMLElement)=>{
  position.current=anchor?{element:anchor,top:anchor.getBoundingClientRect().top}:null;
  setOpenId(id);
 },[]);
 useLayoutEffect(()=>{
  const prior=position.current;position.current=null;
  if(!prior?.element.isConnected)return;
  // Keep the selected cover at the same screen position if the earlier card changes the document height.
  const delta=prior.element.getBoundingClientRect().top-prior.top;
  if(Math.abs(delta)<1)return;
  const pane=prior.element.closest<HTMLElement>('.mg-scroll-embedded');
  if(pane)pane.scrollBy({top:delta,behavior:'instant'});
  else window.scrollBy({top:delta,behavior:'instant'});
 },[openId]);
 return <ToolAndPaymentContext.Provider value={{openId,select}}>{children}</ToolAndPaymentContext.Provider>;
}

type Art=Parameters<typeof Illustration>[0]['kind'];
type Effect='scan'|'tap'|'flow'|'stack'|'pulse'|'spark'|'swipe'|'page';
type Look=readonly [art:Art,color:string,effect:Effect];
const skillArt:Record<string,Look>={
 'Web automation':['terminal','blue','scan'],'Manual testing':['checklist','mint','tap'],'Mobile':['mobile','lilac','tap'],'API':['api','rose','flow'],
 'Database':['database','blue','stack'],'CI/CD and tools':['cicd','mint','flow'],'Languages':['code','lilac','page'],
 'Performance and monitoring':['chart','yellow','pulse'],'AI coding tools':['ai','rose','spark'],
};
const paymentArt:Record<string,Look>={
 'ISO 8583':['log','blue','scan'],'ACH':['api','mint','flow'],'SWIFT':['wire','lilac','flow'],'Core Banking':['bank','blue','stack'],
 'Card issuing':['card','mint','swipe'],'Acquiring':['store','yellow','flow'],'Visa':['card','blue','swipe'],'Mastercard':['card','rose','swipe'],
 'Diners':['card','lilac','swipe'],'American Express':['card','blue','swipe'],'Card management':['card','lilac','stack'],
 'Money transfer':['mobile','mint','flow'],'POS terminals':['pos','rose','tap'],'ATM':['atm','yellow','page'],
};
function IllustratedSlot({id,title,look,section,brand,de,children}:{id:string;title:string;look:Look;section:string;brand?:ReactNode;de:boolean;children:ReactNode}){
 const [art,color,effect]=look;
 const {openId,select}=useContext(ToolAndPaymentContext);
 const open=openId===id;
 const next=useRef<'cover'|'close'|null>(null),cover=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null);
 useLayoutEffect(()=>{if(next.current)(next.current==='cover'?cover.current:close.current)?.focus({preventScroll:true});next.current=null;},[open]);
 const dismiss=()=>{next.current='cover';select(null,cover.current??undefined);};
 return <article className="mg-illustrated-slot" data-group={section} data-effect={effect} data-open={open} onKeyDown={event=>{
  if(open&&event.key==='Escape'){event.preventDefault();dismiss();}
 }}>
  <button ref={cover} id={id} type="button" data-color={color} className="mg-tile mg-project-tile mg-illustrated-cover" aria-expanded={open} aria-labelledby={id+'-cover-title'} aria-controls={id+'-details'} aria-hidden={open||undefined} tabIndex={open?-1:undefined} onClick={event=>{next.current='close';select(id,event.currentTarget);}}>
   <span className="mg-project-tile-surface">
    <span className="mg-tile-copy"><span className="mg-project-kicker">{section==='domain'?(de?'Zahlungsverkehr':'Payments'):(de?'Werkzeugkasten':'Toolbox')}</span><strong id={id+'-cover-title'} className="mg-project-tile-title">{title}</strong></span>
    <span className="mg-tile-visual"><Illustration kind={art}/>{brand&&<span className="mg-payment-mark" aria-hidden="true">{brand}</span>}</span>
    <span className="mg-illustrated-trace" aria-hidden="true"/>
    <span className="mg-tile-arrow" aria-hidden="true"><Chevron/></span>
   </span>
  </button>
  <div className="mg-project-slot-details mg-illustrated-detail" id={id+'-details'} role="region" aria-labelledby={id+'-label'} hidden={!open}>
   <header className="mg-highlight-head"><h3 id={id+'-label'}>{title}</h3>{brand&&<span className="mg-payment-detail-mark" aria-hidden="true">{brand}</span>}<button ref={close} type="button" className="mg-project-case-close" aria-label={de?'Details schließen':'Close details'} onClick={dismiss}><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg></button></header>
   <div className="mg-highlight-body" role="group" aria-label={section==='domain'?(de?'Erfahrung im Zahlungsverkehr':'Payments experience'):(de?'Tools und Nachweise':'Tools and evidence')} tabIndex={0}>{children}</div>
  </div>
 </article>;
}

type SkillGroup = {group:string;items:string[];cap?:string};
export function ToolboxCards({groups,selected,pick,proof,de}:{groups:SkillGroup[];selected:string|null;pick:(skill:string)=>void;proof:(skill:string)=>ReactNode;de:boolean}){
 const [search,setSearch]=useState('');
 const {openId,select}=useContext(ToolAndPaymentContext);
 const q=search.trim().toLowerCase();
 const filter=(query:string)=>groups.map((group,index)=>({group,id:`mg-skill-group-${index+1}`,items:group.items.filter(item=>!query||item.toLowerCase().includes(query))})).filter(group=>group.items.length);
 const shown=filter(q);
 const shownMethods=q?matchingMethods(q):[];
 return <div className="mg-toolbox-cards">
  <div className="mg-toolbox-controls">
   <input type="search" className="cv-input" placeholder={de?'Skills durchsuchen':'Search skills'} value={search} aria-label="Search skills" onChange={event=>{
    const value=event.currentTarget.value,query=value.trim().toLowerCase();
    setSearch(value);
    if(query===q)return;
    const matches=query?filter(query):[];
    if(matches.some(group=>group.id===openId))return;
    if(matches.length)select(matches[0].id,event.currentTarget);
    else if(openId?.startsWith('mg-skill-group-'))select(null,event.currentTarget);
   }}/>
  </div>
  <MethodSearchLinks methods={shownMethods} de={de}/>
  {shown.length?<CarouselRail key={q} id="mg-toolbox" caption={de?'Werkzeugkasten':'Toolbox'} de={de}>
   {shown.map(({group,id,items})=><IllustratedSlot section="skills" look={skillArt[group.group]} key={group.group} id={id} title={group.group} de={de}>
    <div className="cv-tags">{items.map(item=><button key={item} type="button" className={'cv-tag'+(q?' is-hit':'')+(selected===item?' is-on':'')} aria-pressed={selected===item} onClick={()=>pick(item)}>{item}</button>)}</div>
    {group.cap&&!q&&<p className="cv-muted cv-gcap">{group.cap}</p>}
    {selected&&items.includes(selected)&&proof(selected)}
   </IllustratedSlot>)}
  </CarouselRail>:!shownMethods.length&&<p className="cv-muted">{de?'Dazu steht nichts im Lebenslauf.':'Nothing on the CV matches that search.'}</p>}
 </div>;
}

export function PaymentCards({topics,descriptions,de,brand}:{topics:string[];descriptions:Record<string,string>;de:boolean;brand:(name:string)=>ReactNode}){
 return <div className="mg-payment-cards"><CarouselRail id="mg-payment" caption={de?'Zahlungsverkehr':'Payments'} de={de}>
  {topics.map((topic,index)=>{
   const logo=brand(topic);
   return <IllustratedSlot section="domain" key={topic} id={`mg-payment-topic-${index+1}`} title={topic} look={paymentArt[topic]} brand={logo} de={de}>
    <p className="mg-info-payment-copy">{descriptions[topic]}</p>
   </IllustratedSlot>;
  })}
 </CarouselRail></div>;
}
