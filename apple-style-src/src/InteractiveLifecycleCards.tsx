import React,{useEffect,useId,useRef,useState} from 'react';
import {lifecycle} from './LifecycleData';
import {StageIllustration} from './StageIllustration';
import {CarouselRail} from './Storefront';
import './lifecycle.css';
import './interactive-lifecycle.css';

type Track=keyof typeof lifecycle;
const tracks:Track[]=['sdlc','stlc'];
const palettes=['blue','lilac','mint','mint','rose','yellow'];

export function InteractiveLifecycleCards({de=false,initialTrack='sdlc'}:{de?:boolean;initialTrack?:Track}){
 const [track,setTrack]=useState<Track>(initialTrack),[open,setOpen]=useState<number|null>(null);
 const uid=useId(), railId='mg-lifecycle-cards';
 const tabRefs=useRef<(HTMLButtonElement|null)[]>([]), coverRefs=useRef<(HTMLButtonElement|null)[]>([]), closeRefs=useRef<(HTMLButtonElement|null)[]>([]);
 const nextFocus=useRef<{kind:'cover'|'close';index:number}|null>(null);
 useEffect(()=>{const target=nextFocus.current;if(!target)return;nextFocus.current=null;(target.kind==='cover'?coverRefs:closeRefs).current[target.index]?.focus({preventScroll:true});},[open]);
 const choose=(target:Track)=>{if(target!==track){setTrack(target);setOpen(null)}};
 const expand=(index:number)=>{nextFocus.current={kind:'close',index};setOpen(index)};
 const collapse=(index:number)=>{nextFocus.current={kind:'cover',index};setOpen(null)};
 const lang=de?1:0;
 const caption=track==='sdlc'?(de?'Softwareentwicklungszyklus':'Software Development Life Cycle'):(de?'Softwaretestzyklus':'Software Testing Life Cycle');
 return <div className="lc-cards lc-gallery" data-track={track} lang={de?'de':'en'}>
  <div className="lc-top">
   <div className="lc-tabs" role="tablist" aria-label={de?'Lebenszyklus wählen':'Choose a lifecycle'}>
    {tracks.map((name,i)=><button type="button" role="tab" ref={el=>{tabRefs.current[i]=el}} key={name} id={`${uid}-${name}`} aria-controls={`${uid}-${name}-panel`} aria-selected={name===track} tabIndex={name===track?0:-1} onClick={()=>choose(name)} onKeyDown={event=>{
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
     event.preventDefault(); const next=event.key==='Home'?0:event.key==='End'?1:1-i; choose(tracks[next]);tabRefs.current[next]?.focus();
    }}>{name.toUpperCase()}</button>)}
   </div>
   <p className="lc-track-label">{caption}</p>
  </div>
  {tracks.filter(t=>t!==track).map(t=><div key={t} role="tabpanel" id={`${uid}-${t}-panel`} aria-labelledby={`${uid}-${t}`} hidden/>)}
  <div role="tabpanel" key={track} id={`${uid}-${track}-panel`} aria-labelledby={`${uid}-${track}`}>
   <CarouselRail id={railId} caption={caption} de={de}>
    {lifecycle[track].map((stage,i)=>{
     const stageId=`${uid}-${track}-${i}`, expanded=open===i;
     return <article className="lc-gallery-slot" data-open={expanded} data-color={palettes[i]} key={stage.name[0]} onKeyDown={event=>{
      if(event.key==='Escape'&&expanded){event.preventDefault();collapse(i)}
     }}>
      <button className="lc-gallery-cover" id={`${stageId}-cover`} ref={el=>{coverRefs.current[i]=el}} type="button" aria-label={stage.name[lang]} aria-expanded={expanded} aria-controls={`${stageId}-detail`} hidden={expanded} onClick={()=>expand(i)}>
       <span className="lc-gallery-kicker">{track.toUpperCase()} · {de?'PHASE':'STAGE'} {String(i+1).padStart(2,'0')}</span>
       <strong>{stage.name[lang]}</strong>
       <StageIllustration track={track} index={i}/>
       <span className="mg-tile-arrow lc-gallery-open" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" focusable="false"><path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      </button>
      <div className="lc-gallery-detail" role="region" id={`${stageId}-detail`} aria-label={stage.name[lang]} hidden={!expanded}>
       {expanded&&<>
        <button className="lc-gallery-close" type="button" aria-label={de?'Karte schließen':'Close card'} ref={el=>{closeRefs.current[i]=el}} onClick={()=>collapse(i)}>×</button>
        <p className="lc-gallery-kicker">{track.toUpperCase()} · {de?'PHASE':'STAGE'} {String(i+1).padStart(2,'0')}</p>
        <h3>{stage.name[lang]}</h3>
        <p className="lc-gallery-concept">{stage.concept[lang]}</p>
        <div className="lc-gallery-example"><p>{de?'Aus meiner Praxis':'In my work'}</p><strong>{stage.project}</strong><p>{stage.example[lang]}</p></div>
       </>}
      </div>
     </article>;
    })}
   </CarouselRail>
  </div>
  <p className="lc-note">{de?'SDLC beschreibt die Softwareentwicklung. STLC beschreibt die Testarbeit, die sie begleitet. Die Phasen können sich überschneiden. Die Beispiele stammen aus verschiedenen Projekten.':'SDLC covers software delivery. STLC covers the test work that goes with it. The stages can overlap, and the examples come from different projects.'}</p>
 </div>;
}
