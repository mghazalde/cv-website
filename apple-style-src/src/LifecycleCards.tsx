import React, {useId,useRef,useState} from 'react';
import {lifecycle} from './LifecycleData';
import './lifecycle.css';

type Track = keyof typeof lifecycle;
const tracks:Track[]=['sdlc','stlc'];
const icons:Record<string,string>={
 scope:'M7 3h10l3 3v15H4V3h3Zm10 0v4h3M8 11h8m-8 4h6m-6 3h3',
 design:'M4 3h16v18H4zM4 8h16m-10 0v13m3-9h4m-4 4h4',
 build:'m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16',
 test:'M9 4h6m-5 0v6l-5 8a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-5-8V4m-6 11h8m-5 2h.1',
 release:'M12 16V3m-5 5 5-5 5 5M4 13v7h16v-7',
 maintain:'M4 12a8 8 0 0 1 14-5l2 2m0-5v5h-5m5 3a8 8 0 0 1-14 5l-2-2m0 5v-5h5',
 plan:'M5 5h14v15H5zM5 9h14M9 3v4m6-4v4m-7 7 2 2 5-4',
 setup:'M8 5v5m8-5v5m-10 0h12v2a6 6 0 0 1-12 0v-2Zm6 8v4',
 report:'M4 20V4m0 16h16m-12-4v-3m4 3V8m4 8v-6m4 6V5',
};

export function LifecycleArt({icon,index,track}: {icon:string;index:number;track:Track}){
 const uid=useId().replace(/[^\w-]/g,'');
 return <svg className="lc-orbit" viewBox="0 0 300 200" fill="none" aria-hidden="true" data-track={track}>
  <defs>
   <pattern id={`${uid}-dots`} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".33"/></pattern>
   <radialGradient id={`${uid}-fade`}><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
   <mask id={`${uid}-mask`}><rect width="300" height="200" fill={`url(#${uid}-fade)`}/></mask>
   <linearGradient id={`${uid}-tile`} x2=".9" y2="1"><stop stopColor="currentColor" stopOpacity=".32"/><stop offset="1" stopColor="currentColor" stopOpacity=".04"/></linearGradient>
  </defs>
  <rect width="300" height="200" fill={`url(#${uid}-dots)`} mask={`url(#${uid}-mask)`}/>
  <ellipse cx="150" cy="97" rx="112" ry="55" transform="rotate(-17 150 97)" stroke="currentColor" opacity=".46" strokeDasharray="3 6"/>
  <ellipse cx="150" cy="97" rx="115" ry="68" transform="rotate(20 150 97)" stroke="currentColor" opacity=".22"/>
  <g className="lc-art-glyph"><rect x="102" y="49" width="96" height="96" rx="27" fill={`url(#${uid}-tile)`} stroke="currentColor" strokeOpacity=".63"/>
  <path d={icons[icon]} transform="translate(126 73) scale(2)" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"/></g>
  <circle cx="65" cy="60" r="5" fill="currentColor" opacity=".62"/><circle cx="243" cy="124" r="7" fill="currentColor" opacity=".72"/>
  {[0,1,2,3,4,5].map(i=><rect key={i} x={91+i*21} y="182" width="13" height="3" rx="1.5" fill="currentColor" opacity={i===index?1:.24}/>)}
 </svg>;
}

type Stage = (typeof lifecycle)[Track][number];
const Story=({de,track,index,current,reserve=false}:{de:boolean;track:Track;index:number;current:Stage;reserve?:boolean})=>{
 const lang=de?1:0;
 return <div className={"lc-story"+(reserve?" lc-reserve":"")} aria-hidden={reserve||undefined}>
   <p className="lc-eyebrow">{track.toUpperCase()} · {de?'Phase':'Stage'} {index+1}/{lifecycle[track].length}</p>
   {reserve?<p className="lc-story-title">{current.name[lang]}</p>:<h3 className="lc-story-title">{current.name[lang]}</h3>}
   <p className="lc-concept">{current.concept[lang]}</p>
   <p className="lc-example-label">{de?'Aus meiner Praxis':'In my work'} <span aria-hidden="true">/</span> <strong>{current.project}</strong></p>
   <p className="lc-example">{current.example[lang]}</p>
 </div>;
};

export function LifecycleCards({de=false,initialTrack='sdlc',initialIndex=0}: {de?:boolean;initialTrack?:Track;initialIndex?:number}){
 const [track,setTrack]=useState<Track>(initialTrack);
 const [index,setIndex]=useState(Math.max(0,Math.min(lifecycle[initialTrack].length-1,Math.trunc(initialIndex))));
 const uid=useId();
 const tabRefs=useRef<(HTMLButtonElement|null)[]>([]), stepRefs=useRef<(HTMLButtonElement|null)[]>([]);
 const lang=de?1:0;
 const items=lifecycle[track], current=items[index];
 const chooseTrack=(next:Track)=>{if(next!==track){setTrack(next);setIndex(0)}};
 const nextIndex=(key:string,i:number,count:number)=>key==='Home'?0:key==='End'?count-1:key==='ArrowRight'?(i+1)%count:key==='ArrowLeft'?(i+count-1)%count:null;
 const trackLabel= track==='sdlc'?(de?'Softwareentwicklungszyklus':'Software Development Life Cycle'):(de?'Softwaretestzyklus':'Software Testing Life Cycle');
 return <div className="lc-cards" data-track={track} lang={de?'de':'en'}>
   <div className="lc-top">
     <div className="lc-tabs" role="tablist" aria-label={de?'Lebenszyklus wählen':'Choose a lifecycle'}>
       {tracks.map((name,i)=><button type="button" role="tab" ref={el=>{tabRefs.current[i]=el}} key={name} id={`${uid}-${name}`} aria-controls={`${uid}-${name}-panel`} aria-selected={name===track} tabIndex={name===track?0:-1} onClick={()=>chooseTrack(name)} onKeyDown={event=>{
         const next=nextIndex(event.key,i,tracks.length);if(next===null)return;event.preventDefault();chooseTrack(tracks[next]);tabRefs.current[next]?.focus();
       }}>{name.toUpperCase()}</button>)}
     </div>
     <p className="lc-track-label">{trackLabel}</p>
   </div>
   {tracks.filter(name=>name!==track).map(name=><div key={name} role="tabpanel" id={`${uid}-${name}-panel`} aria-labelledby={`${uid}-${name}`} hidden/>)}
   <div role="tabpanel" key={track} id={`${uid}-${track}-panel`} aria-labelledby={`${uid}-${track}`}>
     <div className="lc-stages" role="group" aria-label={de?'Phase wählen':'Choose a stage'}>
       {items.map((step,i)=><button type="button" key={step.name[0]} ref={el=>{stepRefs.current[i]=el}} aria-pressed={index===i} aria-controls={`${uid}-detail`} onClick={()=>setIndex(i)} onKeyDown={event=>{
          const next=nextIndex(event.key,i,items.length);if(next===null)return;event.preventDefault();setIndex(next);stepRefs.current[next]?.focus();
       }}><span className="lc-stage-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{step.name[lang]}</span></button>)}
     </div>
     <div id={`${uid}-detail`} aria-live="polite" aria-atomic="true">
       <article className="lc-detail" key={`${track}-${index}`}>
         {tracks.flatMap(name=>lifecycle[name].map((stage,i)=><Story key={`${name}-${i}`} de={de} track={name} index={i} current={stage} reserve/>))}
         <Story de={de} track={track} index={index} current={current}/>
         <LifecycleArt track={track} index={index} icon={current.icon}/>
       </article>
     </div>
   </div>
   <p className="lc-note">{de?'SDLC beschreibt die Softwareentwicklung. STLC beschreibt die Testarbeit, die sie begleitet. Die Phasen können sich überschneiden. Die Beispiele stammen aus verschiedenen Projekten.':'SDLC covers software delivery. STLC covers the test work that goes with it. The stages can overlap, and the examples come from different projects.'}</p>
 </div>;
}
