import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { CaseBody } from './ProjectCards';
import { translateProjectText } from './language';
import type { Project } from './ProjectCards';
import { ProjectMotion, projectMotion } from './ProjectMotion';

type Art = 'timer'|'pipeline'|'terminal'|'chart'|'card'|'mobile'|'database'|'book'|'toolbox'|'medal'|'network'|'mail'|'pos'|'checklist'|'api'|'code'|'ai'|'bank'|'wire'|'store'|'atm'|'log'|'qa-flow'|'cicd'|'pin'|'linkedin'|'github'|'pdf';
type LinkTo = (id:string)=>(event:React.MouseEvent<HTMLAnchorElement>)=>void;
type Tile = {id:string; art:Art; color:string; label:string; title:string; copy:string};
export function Chevron({left=false}:{left?:boolean}) { return <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d={left?'m12 5-5 5 5 5':'m8 5 5 5-5 5'} stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"/></svg> }
export function Illustration({kind}:{kind:Art}) {
 const uid=useId().replace(/[^a-z\d_-]/gi,''); const paint=(k:string)=>`url(#${uid}-${k})`;
 const ink='#1d284b', cloud='#eff8ff', dark='#12192d';
 const panel=(x:number,y:number,w:number,h:number,r=14)=> <rect x={x} y={y} width={w} height={h} rx={r} fill={paint('face')} stroke="#fff" strokeOpacity=".62"/>;
 return <svg viewBox="0 0 320 250" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="mg-illustration">
  <defs>
   <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".41" stopColor="#eaf0ff"/><stop offset="1" stopColor="#aebce3"/></linearGradient>
   <linearGradient id={`${uid}-dark`} x1="0" y1="0" x2=".95" y2="1"><stop stopColor="#404b68"/><stop offset=".49" stopColor="#222b45"/><stop offset="1" stopColor="#101425"/></linearGradient>
   <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#d8e6ff" stopOpacity=".8"/><stop offset=".56" stopColor="#3c55a6" stopOpacity=".24"/><stop offset="1" stopColor="#03091e" stopOpacity=".32"/></linearGradient>
   <linearGradient id={`${uid}-tone`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8bbff"/><stop offset="1" stopColor="#4155bd"/></linearGradient>
   <radialGradient id={`${uid}-ground`}><stop stopColor="#342745" stopOpacity=".34"/><stop offset="1" stopColor="#342745" stopOpacity="0"/></radialGradient>
   <filter id={`${uid}-shadow`} x="-30%" y="-30%" width="170%" height="175%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#202446" floodOpacity=".32"/></filter>
  </defs>
  <ellipse cx="164" cy="224" rx="144" ry="24" fill={paint('ground')}/>
  <g filter={paint('shadow')}>
   {kind==='timer'&&<g transform="translate(159 139) rotate(-13)">
    <rect x="-13" y="-116" width="26" height="26" rx="5" fill={paint('dark')}/><rect x="-22" y="-118" width="44" height="17" rx="5" fill={paint('face')} stroke="#5e627e"/>
    <rect x="67" y="-69" width="27" height="14" rx="5" transform="rotate(-13 67 -69)" fill={paint('face')} stroke="#565872"/>
    <circle r="93" fill={paint('dark')}/><circle r="90" fill={paint('face')} stroke="#fff" strokeOpacity=".96"/><circle r="80" fill={paint('dark')} stroke="#4f5a80" strokeWidth="2"/>
    <circle r="69" stroke="#e6edff" strokeWidth="3" strokeDasharray="1.5 7.5" opacity=".6"/>
    <path d="M0-69A69 69 0 1 1-69 0" stroke="#ffb3d7" strokeWidth="6" strokeLinecap="round"/>
    <path d="M-43-46Q0-62 43-45M-57-25Q0-48 58-22" stroke="#fff" strokeOpacity=".12" strokeWidth="2"/>
    <text x="0" y="17" textAnchor="middle" fill="#fff" fontSize="58" letterSpacing="-4" fontWeight="710" fontFamily="system-ui,sans-serif">45</text>
    <text x="0" y="37" textAnchor="middle" fill="#ffd7eb" fontSize="11" letterSpacing="2.5" fontWeight="650" fontFamily="system-ui,sans-serif">MIN</text>
   </g>}
   {kind==='qa-flow'&&<g transform="translate(12 12)">
    <path d="M26 109 146 174l121-65 22 13v18l-143 80L4 143v-19Z" fill={paint('dark')} stroke="#8a9fca" strokeWidth="2"/>
    <path d="m4 122 142-77 143 77-143 80Z" fill={paint('face')} stroke="#f0f5ff" strokeWidth="3"/>
    <path d="M28 122 98 84l35 19m-44 53 49-28m76-51-15 31m60 21-69 38-37-20" stroke="#7b90c5" strokeWidth="5" strokeLinecap="round"/>
    <path d="m102 75 47-26 48 26v45l-48 27-47-27Z" fill={paint('dark')} stroke="#687eb4" strokeWidth="3"/>
    <path d="m102 75 47-26 48 26-48 27Z" fill={paint('tone')} stroke="#e3ecff" strokeWidth="2"/>
    <path d="M149 104v41" stroke="#adbcf1" strokeOpacity=".7" strokeWidth="2"/>
    <path d="m122 76 17 10 33-18" stroke="#a5ffda" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="m32 103 24-13 24 13v15l-24 14-24-14Z" fill="#7badf0" stroke="#eef6ff" strokeWidth="2"/><path d="m33 104 23 13 23-13m-23 13v14" stroke="#e6f5ff" strokeWidth="2"/>
    <path d="m74 148 24-13 24 13v15l-24 14-24-14Z" fill="#9d84e5" stroke="#f1ebff" strokeWidth="2"/><path d="m75 149 23 13 23-13m-23 13v14" stroke="#ece2ff" strokeWidth="2"/>
    <path d="m208 127 21-12 25 13v16l-23 13-23-13Z" fill="#71bbaf" stroke="#e6ffef" strokeWidth="2"/><path d="m209 129 22 12 22-12m-22 12v15" stroke="#e2fff1" strokeWidth="2"/>
   </g>}
   {kind==='cicd'&&<g data-illustration="cicd-cycle" transform="translate(0 6)">
    {/* A continuous build, test and deploy loop instead of a collection of dashboard dots. */}
    <path d="M47 102h228a33 33 0 0 1 33 33v20a33 33 0 0 1-33 33H45a33 33 0 0 1-33-33v-20a33 33 0 0 1 35-33Z" fill="#2d5365"/>
    <path d="M46 99h228a32 32 0 0 1 32 32v22a32 32 0 0 1-32 32H46a32 32 0 0 1-32-32v-22a32 32 0 0 1 32-32Z" fill="#75b7b4" stroke="#e8fff4" strokeWidth="2.6"/>
    <path d="M56 119h209a22 22 0 0 1 0 44H56a22 22 0 0 1 0-44Z" fill="#278086" opacity=".36"/>
    <path d="M50 133h228m-6 0-9-7m9 7-9 7M263 174H59m0 0 9-7m-9 7 9 7" stroke="#d6fff0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="m105 128 8 6-8 6m104-12 8 6-8 6" stroke="#f3fff9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="57" cy="125" r="39" fill="#263c60"/><circle cx="57" cy="119" r="39" fill={paint('face')} stroke="#fff" strokeWidth="2.5"/>
    <path d="M45 133v-29m24 3c0 15-14 11-23 19" stroke="#385b83" strokeWidth="3.6" strokeLinecap="round"/>
    <circle cx="45" cy="100" r="5.5" fill="#5678c9" stroke="#eef5ff" strokeWidth="1.7"/><circle cx="69" cy="103" r="5.5" fill="#5678c9" stroke="#eef5ff" strokeWidth="1.7"/><circle cx="45" cy="136" r="5.5" fill="#5678c9" stroke="#eef5ff" strokeWidth="1.7"/>
    <circle cx="160" cy="106" r="42" fill="#31564f"/><circle cx="160" cy="99" r="42" fill="#e0f5df" stroke="#f6fff2" strokeWidth="2.5"/>
    <path d="m154 76-3 8-8 2-6 11 5 6-1 9 9 6 7-4 8 4 9-6-1-9 5-6-6-11-8-2-3-8Z" fill="#279171"/>
    <circle cx="157" cy="98" r="12" fill="#f0fff2"/><path d="m152 98 4 4 7-8" stroke="#2f7b62" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="263" cy="125" r="39" fill="#263c60"/><circle cx="263" cy="119" r="39" fill={paint('face')} stroke="#fff" strokeWidth="2.5"/>
    <path d="M244 129a10 10 0 0 1 1-19 15 15 0 0 1 27-5 13 13 0 1 1 6 24Z" fill="#6385d2"/>
    <path d="M263 137v-24m0 0-6 6m6-6 6 6" stroke="#f5fcff" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {kind==='pipeline'&&<g transform="translate(27 34) rotate(-8 132 90)">
    <rect x="20" y="14" width="228" height="161" rx="21" fill={paint('dark')}/>{panel(10,3,248,168,21)}
    <path d="M11 46h246" stroke="#8294bc" strokeOpacity=".55"/><circle cx="27" cy="25" r="4" fill="#ffabaf"/><circle cx="40" cy="25" r="4" fill="#efcb6f"/><circle cx="53" cy="25" r="4" fill="#71cfac"/>
    <path d="M61 81h146M61 129h146" stroke="#546993" strokeOpacity=".26" strokeWidth="4" strokeLinecap="round"/>
    <path d="M61 81h146M61 129h101" stroke="#617fe6" strokeWidth="4" strokeLinecap="round"/>
    {[61,109,158,207].map((x,i)=><circle key={i} cx={x} cy="81" r="8" fill={i===3?'#61c8a1':'#606ad5'} stroke="#f5f7ff" strokeWidth="3"/>)}
    {[61,109,158,207].map((x,i)=><circle key={i} cx={x} cy="129" r="8" fill={i===3?'#a3acd2':'#606ad5'} stroke="#f5f7ff" strokeWidth="3"/>)}
    <circle cx="231" cy="163" r="32" fill="#2762b1"/><circle cx="231" cy="159" r="30" fill={paint('tone')} stroke="#edf1ff" strokeWidth="2"/><path d="m217 159 9 9 18-18" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {kind==='checklist'&&<g transform="translate(80 15) rotate(-8 82 104)">
    <rect x="5" y="11" width="157" height="205" rx="18" fill={paint('dark')}/>{panel(0,4,157,205,17)}
    <path d="M47 0h64v24H47z" fill={paint('tone')} stroke="#e3ebff" strokeWidth="2"/>
    {[55,92,129,166].map((y,i)=><g key={y}><rect x="19" y={y} width="19" height="19" rx="5" fill={i<3?'#90ddbd':'#c5d0eb'}/>{i<3&&<path d={`m23 ${y+9} 4 4 7-8`} stroke="#245447" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>}<path d={`M53 ${y+9}h${i===1?61:77}`} stroke="#7286af" strokeWidth="5" strokeLinecap="round"/></g>)}
   </g>}
   {kind==='api'&&<g transform="translate(27 34) rotate(-8 130 90)">
    {panel(0,28,97,134,19)}{panel(160,28,97,134,19)}
    <rect x="12" y="46" width="73" height="94" rx="11" fill={paint('dark')}/><rect x="172" y="46" width="73" height="94" rx="11" fill={paint('dark')}/>
    <path d="M80 73h99l-16-13m16 56H80l16 13" stroke="#dabdff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M28 64h31M28 85h23M193 105h33m-33 19h23" stroke="#8ca1e3" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="123" cy="73" r="10" fill="#c2f2df" stroke="#edefff" strokeWidth="3"/><circle cx="138" cy="116" r="10" fill="#f9bddb" stroke="#edefff" strokeWidth="3"/>
   </g>}
   {kind==='code'&&<g transform="translate(23 52) rotate(-9 133 82)">
    {panel(8,3,251,160,22)}<path d="M10 43h248" stroke="#9aa9d4" strokeWidth="2"/>
    {[31,43,55].map((x,i)=><circle key={x} cx={x} cy="25" r="4" fill={['#ec8fa9','#e5bd59','#77d0b0'][i]}/>)}
    <path d="m94 66-32 27 32 28m87-55 32 27-32 28m-28-66-30 76" stroke="#545bc0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {kind==='ai'&&<g transform="translate(28 34) rotate(-8 130 91)">
    <rect x="1" y="34" width="216" height="150" rx="19" fill={paint('dark')} stroke="#9eafe0" strokeWidth="3"/>
    <path d="M3 68h212m-185 26h86m-86 23h63m-63 22h110" stroke="#a0aed4" strokeWidth="5" strokeLinecap="round"/>
    <path d="m181 0 11 34 35 11-35 11-11 35-11-35-35-11 35-11Zm55 68 6 17 18 6-18 6-6 18-6-18-18-6 18-6Z" fill={paint('face')} stroke="#fff0fa" strokeWidth="2"/>
    <path d="m178 20 6 19 20 6-20 6-6 20-6-20-20-6 20-6Z" fill="#d98bbe"/>
   </g>}
   {kind==='bank'&&<g transform="translate(29 25) rotate(-8 128 101)">
    <path d="M7 66 130 9l122 57v14H7Z" fill={paint('face')} stroke="#e8edff" strokeWidth="3"/>
    <circle cx="130" cy="51" r="11" fill={paint('tone')}/>
    <path d="M26 76h208v20H26zM25 177h210v18H25zM10 195h240v12H10z" fill={paint('tone')} stroke="#afc3ef" strokeWidth="2"/>
    {[42,91,143,195].map(x=><rect key={x} x={x} y="96" width="22" height="82" rx="5" fill={paint('face')} stroke="#b2c3ed" strokeWidth="2"/>)}
   </g>}
   {kind==='wire'&&<g transform="translate(21 29) rotate(-7 140 95)">
    <path d="M17 162c45 28 153 21 188-22s-22-72-59-51" stroke="#cddfff" strokeWidth="5" strokeDasharray="6 10"/>
    <path d="M16 89 261 8 195 178l-51-51-73-17-18 25-5-36Z" fill={paint('face')} stroke="#eef2ff" strokeWidth="2.5"/>
    <path d="m49 99 206-87-111 115-20 33-5-41Z" fill={paint('tone')} stroke="#abbef3" strokeWidth="2"/>
    <path d="m124 159 22-31-27-9Z" fill="#525ba1"/>
   </g>}
   {kind==='store'&&<g transform="translate(35 44) rotate(-8 126 83)">
    <rect x="23" y="66" width="203" height="106" rx="13" fill={paint('face')} stroke="#f5f3ff" strokeWidth="3"/>
    <path d="M32 10h184l26 47v18H6V57Z" fill={paint('tone')} stroke="#f0eeff" strokeWidth="3"/>
    <path d="M12 60h224M52 16l-11 44m45-45-6 45m44-45v45m41-45 7 45m34-45 12 45" stroke="#dce6ff" strokeWidth="4"/>
    <rect x="42" y="94" width="89" height="48" rx="5" fill={paint('dark')}/><rect x="157" y="92" width="42" height="80" rx="5" fill={paint('tone')}/>
    <circle cx="189" cy="132" r="4" fill="#e3eaff"/>
   </g>}
   {kind==='atm'&&<g data-illustration="atm-kiosk" transform="translate(77 3) scale(.95)">
    {/* Freestanding cabinet and the visible right-hand side. */}
    <path d="M145 13 172 29v161q0 17-13 22l-26 12V28Z" fill={paint('dark')} stroke="#8493b9" strokeWidth="1.4"/>
    <path d="M2 24Q2 8 19 8h119q16 0 16 16v185q0 12-12 12H14Q2 221 2 209Z" fill={paint('face')} stroke="#f8fbff" strokeWidth="2.4"/>
    <path d="M2 29v-5Q2 8 19 8h119q16 0 16 16v14H2Z" fill="#203a71"/><path d="M24 9h105" stroke="#a9c9ff" strokeWidth="2" strokeLinecap="round"/>
    <text x="78" y="28" fill="#fff" textAnchor="middle" fontSize="17" fontFamily="system-ui,sans-serif" fontWeight="750" letterSpacing="3">ATM</text>
    {/* Recessed customer area: screen, keypad and card reader. */}
    <path d="M15 51q0-8 8-8h111q8 0 8 8v92H15Z" fill="#7887af" stroke="#f3f6ff" strokeWidth="1.8"/>
    <rect x="26" y="52" width="104" height="49" rx="7" fill={paint('dark')} stroke="#cdd9f6" strokeWidth="2"/>
    <rect x="34" y="59" width="88" height="34" rx="4" fill="#284977"/>
    <path d="M43 68h46m-46 9h29" stroke="#a8e2f6" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M96 78h17" stroke="#a2f0d0" strokeWidth="3" strokeLinecap="round"/>
    <path d="M14 143h128l-7-31q-1-4-6-4H27q-5 0-6 4Z" fill="#d2def8" stroke="#f2f7ff" strokeWidth="1.8"/>
    {[0,1,2].map(row=>[0,1,2].map(col=><rect key={`${row}-${col}`} x={35+col*12} y={114+row*7} width="8.5" height="5" rx="1" fill="#4b5e85"/>))}
    <rect x="74" y="128" width="9" height="5" rx="1" fill="#258361"/>
    <rect x="98" y="115" width="29" height="15" rx="4" fill="#337f6c"/>
    <path d="M103 122h19" stroke="#132a36" strokeWidth="3" strokeLinecap="round"/>
    {/* Cash outlet and the floor-standing base. */}
    <path d="M16 146h124" stroke="#fff" strokeWidth="2" strokeOpacity=".8"/>
    <rect x="33" y="153" width="90" height="16" rx="4" fill="#384969"/><path d="M42 160h72" stroke="#141f36" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="m49 161 42 1 10 17H54Z" fill="#a5dabe" stroke="#3a7963" strokeWidth="1.7"/><path d="M59 169h28m-26 4h21" stroke="#568671" strokeWidth="1.7" strokeLinecap="round"/>
    <path d="M4 193h147v16q0 12-11 12H15q-11 0-11-12Z" fill="#8799c1"/>
    <path d="M10 194h135m-119 13h42" stroke="#c4d2ed" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M5 217h144l-3 8H9Z" fill="#1e304e"/>
   </g>}
   {kind==='log'&&<g transform="translate(69 19) rotate(-9 95 101)">
    <path d="M20 8h106l42 41v146q0 12-12 12H20q-13 0-13-12V21Q7 8 20 8Z" fill={paint('face')} stroke="#edf1ff" strokeWidth="2.5"/>
    <path d="M124 9v43h43" fill={paint('tone')} stroke="#8fa0d4" strokeWidth="2.5"/>
    <path d="M30 72h96m-96 25h109m-109 25h75m-75 25h95" stroke="#8091b8" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="134" cy="148" r="32" fill="#7dace0" fillOpacity=".65" stroke="#4e66ac" strokeWidth="7"/><path d="m158 173 27 27" stroke="#4e66ac" strokeWidth="12" strokeLinecap="round"/>
   </g>}
   {kind==='terminal'&&<g transform="translate(22 42) rotate(-8 134 84)">
    <rect x="7" y="10" width="254" height="166" rx="21" fill={paint('dark')} stroke="#3c446b" strokeWidth="3"/>
    <rect x="5" y="4" width="254" height="166" rx="21" fill={paint('dark')} stroke="#b7c9ff" strokeWidth="2"/>
    <path d="M6 44h252" stroke="#7984a7" strokeOpacity=".5"/><circle cx="25" cy="24" r="4" fill="#ff9baf"/><circle cx="39" cy="24" r="4" fill="#f6ce7d"/><circle cx="53" cy="24" r="4" fill="#81debe"/>
    <path d="m29 70 8 7-8 7m15 0h16" stroke="#a6fac7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M71 76h100m-141 33h143m-143 21h89" stroke="#b9c6f5" strokeWidth="4" strokeLinecap="round" opacity=".54"/>
    <path d="m208 102 6 6 13-13m-19 32 6 6 13-13" stroke="#93ebc2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {kind==='chart'&&<g transform="translate(24 43) rotate(-8 132 87)">
    <rect x="8" y="11" width="255" height="166" rx="21" fill={paint('dark')}/>{panel(6,3,255,166,20)}
    <path d="M25 40h96M25 51h57" stroke="#5f7095" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round"/>
    {[71,93,115,137].map(y=><path key={y} d={`M27 ${y}h209`} stroke="#7788a7" strokeOpacity=".23"/>)}
    <path d="m29 131 26-20 26 11 25-32 26 20 24-17 26 8 24-21 27 14" stroke="#6463d8" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="206" cy="80" r="6" fill="#6a62d8" stroke="#fff" strokeWidth="2"/>
   </g>}
   {kind==='card'&&<g transform="translate(27 48)">
    <g transform="translate(40 1) rotate(12 100 70)"><rect x="0" y="0" width="220" height="142" rx="19" fill={paint('dark')}/><path d="M0 26h220v24H0z" fill="#636d91"/></g>
    <g transform="translate(0 35) rotate(-13 105 65)"><rect x="0" y="0" width="220" height="142" rx="19" fill={paint('tone')} stroke="#d1deff" strokeWidth="2"/><path d="M12 132Q89 30 216 28v96q0 16-17 16H18Z" fill={paint('glass')}/><rect x="25" y="31" width="43" height="33" rx="7" fill="#f6dfab" stroke="#8a7447"/><path d="M26 42h41m-41 10h41M44 31v33m12-33v33" stroke="#af8e54" strokeWidth="1.3"/><path d="M25 109h67" stroke="#e9edff" strokeWidth="4" strokeLinecap="round"/><circle cx="177" cy="112" r="13" fill="#e4eaff" opacity=".82"/><circle cx="191" cy="112" r="13" fill="#e4eaff" opacity=".56"/></g>
   </g>}
   {kind==='pos'&&<g transform="translate(91 14) rotate(-11 70 104)">
    <rect x="6" y="8" width="139" height="200" rx="24" fill={paint('dark')} stroke="#374675" strokeWidth="3"/>{panel(0,0,137,197,23)}
    <path d="M0 25Q0 0 25 0h87q25 0 25 25v64H0Z" fill={paint('dark')}/>
    <rect x="13" y="17" width="111" height="59" rx="11" fill={paint('tone')} stroke="#bbc9fe" strokeWidth="2"/>
    <path d="m56 46 8 8 17-17" stroke={cloud} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    {[104,123,142].map(y=>[24,56,88].map(x=><rect key={`${x}-${y}`} x={x} y={y} width="25" height="12" rx="3" fill="#586689"/>))}
    <rect x="24" y="162" width="25" height="14" rx="3" fill="#d97088"/><rect x="56" y="162" width="25" height="14" rx="3" fill="#cb9c53"/><rect x="88" y="162" width="25" height="14" rx="3" fill="#479f82"/>
    <path d="M45 189h47" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
   </g>}
   {kind==='mobile'&&<g transform="translate(66 14)">
    <g transform="translate(75 4) rotate(14 53 102)"><rect x="0" y="0" width="105" height="205" rx="23" fill={paint('dark')} stroke="#b0bfed" strokeWidth="3"/><rect x="8" y="8" width="89" height="189" rx="16" fill={paint('glass')}/></g>
    <g transform="rotate(-12 54 106)"><rect x="0" y="0" width="111" height="212" rx="24" fill={paint('dark')} stroke="#dce5ff" strokeWidth="3"/><rect x="8" y="8" width="95" height="195" rx="17" fill={paint('face')}/><rect x="39" y="13" width="33" height="7" rx="3.5" fill="#2e3758"/><circle cx="56" cy="98" r="29" fill={paint('tone')}/><path d="m42 98 9 9 18-18" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path d="M25 149h62M32 161h48" stroke="#6274ae" strokeWidth="4" strokeLinecap="round" opacity=".64"/></g>
   </g>}
   {kind==='database'&&<g transform="translate(73 26) rotate(-9 83 91)">
    <path d="M0 39v119c0 21 37 40 85 40s85-19 85-40V39" fill={paint('dark')} stroke="#6c80b9" strokeWidth="2"/>
    <path d="M1 80c0 20 38 38 84 38 47 0 85-18 85-38M1 119c0 20 38 38 84 38 47 0 85-18 85-38" stroke="#b4c6fc" strokeOpacity=".78" strokeWidth="3"/>
    <ellipse cx="85" cy="39" rx="85" ry="39" fill={paint('face')} stroke="#fff" strokeWidth="2"/><ellipse cx="85" cy="39" rx="55" ry="23" stroke="#7b8bc3" strokeWidth="2"/><ellipse cx="85" cy="39" rx="24" ry="10" fill="#8fa2e6"/>
   </g>}
   {kind==='book'&&<g transform="translate(30 38) rotate(-8 135 90)">
    <path d="M134 26Q74 0 8 26v146q68-24 126 1c40-17 86-21 127-1V26Q197 1 134 26Z" fill={paint('dark')}/><path d="M134 18Q70-9 12 15v144q63-22 122 2 63-25 123-2V15Q199-8 134 18Z" fill={paint('face')} stroke="#fff" strokeWidth="2"/><path d="M134 21v137" stroke="#7588b7" strokeWidth="2"/><path d="M30 48q45-9 84 4M30 72q45-9 84 4M30 96q45-9 84 4m39-50q41-13 83-3m-83 26q41-13 83-3m-83 26q41-13 83-3" stroke="#697cab" strokeWidth="5" strokeLinecap="round" opacity=".72"/>
   </g>}
   {kind==='toolbox'&&<g transform="translate(33 31) rotate(-8 127 90)">
    <rect x="84" y="12" width="82" height="66" rx="22" stroke={paint('dark')} strokeWidth="12"/>{panel(3,53,243,133,24)}<path d="M4 105h241v60q0 20-20 20H25Q4 185 4 165Z" fill={paint('tone')}/><rect x="107" y="90" width="40" height="36" rx="8" fill={paint('dark')} stroke="#e3e9ff" strokeWidth="2"/><path d="M126 101v11" stroke="#e3e9ff" strokeWidth="3" strokeLinecap="round"/>
   </g>}
   {kind==='medal'&&<g transform="translate(76 20) rotate(-8 85 90)">
    <path d="m39 90-20 113 42-26 32 31 15-96m18-28 28 119-41-26-31 30-20-94" fill={paint('tone')}/><circle cx="85" cy="79" r="73" fill={paint('dark')}/><circle cx="85" cy="74" r="71" fill={paint('face')} stroke="#fff" strokeWidth="2"/><circle cx="85" cy="74" r="57" fill={paint('tone')} stroke="#c9d8ff" strokeWidth="3"/><path d="m59 75 17 17 34-35" stroke="#f6faff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {kind==='network'&&<g transform="translate(40 43) rotate(-8 120 82)">
    <path d="M42 92 114 29l76 45-40 67L42 92m72-63 36 112" stroke="#6e87d3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
    {[ [42,92],[114,29],[190,74],[150,141] ].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="28" fill={paint('tone')}/><circle cx={x} cy={y-4} r="24" fill={paint('face')} stroke="#fff" strokeWidth="2"/><circle cx={x} cy={y-4} r="10" fill="#6a83d5"/></g>)}
   </g>}
   {kind==='pin'&&<g transform="translate(40 36) rotate(-8 120 97)">
    <rect x="9" y="40" width="222" height="151" rx="19" fill={paint('dark')}/>{panel(9,33,222,151,19)}
    <path d="M26 86h188m-188 57h188M73 48v121m96-121v121" stroke="#8ea2cb" strokeWidth="4" opacity=".55"/><path d="m26 159 50-41 44 17 88-52" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
    <g className="mg-contact-pin"><path d="M121 154c-13-18-47-52-47-80a47 47 0 0 1 94 0c0 28-34 62-47 80Z" fill={paint('tone')} stroke="#f3f7ff" strokeWidth="3"/><circle cx="121" cy="74" r="16" fill="#f7fbff"/></g>
   </g>}
   {kind==='linkedin'&&<g className="mg-contact-linkedin-motion"><g transform="translate(76 33) rotate(-8 84 89)">
    <rect x="0" y="9" width="168" height="168" rx="28" fill="#0a406e"/>
    <rect x="0" y="0" width="168" height="168" rx="28" fill="#0a66aa" stroke="#a9d9f9" strokeWidth="3"/>
    <path d="M17 18h133v43c-38 28-86 29-133 22Z" fill="#8ac8f3" opacity=".23"/>
    <g transform="translate(33 31) scale(4.25)" fill="#f6fbff"><circle cx="4" cy="4" r="2.35"/><path d="M2 8h4v14H2zm7 0h4v1.9a4.6 4.6 0 0 1 4.1-2.2c3.4 0 4.9 2.1 4.9 5.7V22h-4.2v-7.5c0-2-.6-3.2-2.2-3.2-1.8 0-2.5 1.3-2.5 3.2V22H9z"/></g>
   </g></g>}
   {kind==='github'&&<g transform="translate(76 33) rotate(8 84 89)">
    <rect x="0" y="8" width="168" height="168" rx="28" fill="#101425"/>
    <rect x="0" y="0" width="168" height="168" rx="28" fill={paint('dark')} stroke="#9faeca" strokeWidth="3"/>
    <g transform="translate(31 31) scale(4.4)" stroke="#f4f7ff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path className="mg-contact-tail" d="M9 18c-4.51 2-5-2-7-2"/></g>
   </g>}
   {kind==='pdf'&&<g transform="translate(77 18) rotate(-8 83 108)">
    <path d="M24 11h85l45 43v140a13 13 0 0 1-13 13H24a13 13 0 0 1-13-13V24a13 13 0 0 1 13-13Z" fill={paint('dark')}/>
    <path d="M24 4h85l45 43v140a13 13 0 0 1-13 13H24a13 13 0 0 1-13-13V17A13 13 0 0 1 24 4Z" fill={paint('face')} stroke="#fff" strokeWidth="2"/>
    <path d="M109 4v39a4 4 0 0 0 4 4h41" fill="#a3b2dd" stroke="#eff4ff" strokeWidth="2"/>
    <path className="mg-contact-download-arrow" d="M82 66v54m-21-19 21 21 21-21" stroke="#4052a0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M48 122v16a6 6 0 0 0 6 6h56a6 6 0 0 0 6-6v-16" stroke="#4052a0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M59 168h46" stroke="#7384b8" strokeWidth="4" strokeLinecap="round"/>
   </g>}
   {kind==='mail'&&<g transform="translate(37 52) rotate(-9 120 70)">
    <rect x="2" y="8" width="242" height="144" rx="20" fill={paint('dark')}/>{panel(2,0,242,144,20)}<path d="m15 129 75-61m142 61-74-61" stroke="#7e92c6" strokeWidth="5" strokeLinecap="round"/>
    <path className="mg-contact-flap" d="m15 20 98 72q12 9 24 0l95-72Z" fill={paint('face')} stroke="#7e92c6" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"/>
   </g>}
  </g>
 </svg>;
}

export function CarouselRail({id,caption,de,children,featuredItem}:{id:string;caption:string;de:boolean;children:React.ReactNode;featuredItem?:string}){
 const rail=useRef<HTMLDivElement>(null);
 const [edges,setEdges]=useState([true,false]);
 const sync=()=>{const r=rail.current;if(r){const next=[r.scrollLeft<=4,r.scrollLeft+r.clientWidth>=r.scrollWidth-4];setEdges(old=>old[0]===next[0]&&old[1]===next[1]?old:next)}};
 const behavior=():ScrollBehavior=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
 const offsets=(r:HTMLDivElement)=>{const cards=Array.from(r.children).filter(card=>!(card as HTMLElement).hidden);const first=cards[0]?.getBoundingClientRect().left||0;return cards.map(card=>card.getBoundingClientRect().left-first)};
 useEffect(()=>{const r=rail.current;if(!r)return;sync();let resizeFrame=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(sync)});ro.observe(r);const shifts=new MutationObserver(sync);shifts.observe(r,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});return()=>{cancelAnimationFrame(resizeFrame);ro.disconnect();shifts.disconnect()}},[]);
 useEffect(()=>{const r=rail.current;if(!r||!featuredItem)return;const i=Array.from(r.children).filter(card=>!(card as HTMLElement).hidden).findIndex(card=>card.id===featuredItem);if(i>=0)r.scrollTo({left:offsets(r)[i],behavior:behavior()})},[featuredItem]);
 const step=(n:number)=>{const r=rail.current;if(!r)return;const positions=offsets(r);const max=r.scrollWidth-r.clientWidth;const current=r.scrollLeft;const target=n>0?(positions.find(x=>x>current+5)??max):([0,...positions].reverse().find(x=>x<current-5)??0);r.scrollTo({left:Math.min(max,target),behavior:behavior()})};
 return <>
  <div className="mg-shelf-rail" ref={rail} id={id+'-rail'} onScroll={sync}>{children}</div>
  <div className="mg-shelf-controls">
   <button type="button" aria-label={de?'Vorige Karte: '+caption:'Previous card: '+caption} aria-controls={id+'-rail'} disabled={edges[0]} onClick={()=>step(-1)}><Chevron left/></button>
   <button type="button" aria-label={de?'Nächste Karte: '+caption:'Next card: '+caption} aria-controls={id+'-rail'} disabled={edges[1]} onClick={()=>step(1)}><Chevron/></button>
  </div>
 </>;
}
function HighlightMotion({effect}:{effect:string}){
 return <svg className="mg-hl-motion" viewBox="0 0 280 158" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
 {effect==='timer'&&<g transform="translate(140 83)">
  <circle r="63" fill="#1c233e" fillOpacity=".9" stroke="#f0e8ff" strokeWidth="5"/>
  <circle r="50" stroke="#e8c4df" strokeWidth="2" strokeDasharray="2 8"/>
  <path className="mg-hl-timer-ring" d="M0-53A53 53 0 1 1-.1-53" pathLength="100" stroke="#ff9ac9" strokeWidth="5" transform="rotate(1)"/>
  <path className="mg-hl-needle" d="M0 13V-42" stroke="#fff0fa" strokeWidth="6"/>
  <circle r="7" fill="#ff9ac9"/>
  <path d="M-8-66v-7H8v7" stroke="#f0e8ff" strokeWidth="4"/>
 </g>}
 {effect==='qa-flow'&&<g>
  <path d="m28 82 111-62 113 62v16l-113 63-111-63Z" fill="#182740" stroke="#d2e9fc" strokeWidth="3"/>
  <path d="m28 81 111-62 113 62-113 63Z" fill="#355d8c" stroke="#bcdcfd" strokeWidth="2"/>
  <path className="mg-hl-track" d="m50 82 41-23 49 26m-57 18 57-18 58 21 31-18" pathLength="100" stroke="#acdaff" strokeWidth="5"/>
  <path d="m112 71 27-15 27 15v17l-27 15-27-15Z" fill="#253854" stroke="#d2e9fc" strokeWidth="2"/>
  <path className="mg-hl-tick" d="m128 72 9 5 15-8" stroke="#9effd2" strokeWidth="3"/>
  <path className="mg-hl-node" style={{animationDelay:'420ms'}} d="m190 104 11-6 12 7-11 7Z" fill="#a0f8d0" stroke="#e5fff2" strokeWidth="2"/>
 </g>}
 {effect==='terminal'&&<g>
  <rect x="28" y="23" width="224" height="115" rx="17" fill="#1c2238" stroke="#e3d4ff" strokeWidth="3"/>
  <path d="M28 49h224" stroke="#746ca0" strokeWidth="1.5"/>
  {[47,60,73].map((x,i)=><circle key={x} cx={x} cy="36" r="3" fill={['#f29eaf','#f5d382','#8ce8b8'][i]}/>)}
  <path d="m53 65 7 7-7 7" stroke="#a9f4cc" strokeWidth="3"/>
  <path className="mg-hl-command" d="M69 75h64M54 98h92M54 117h68" pathLength="100" stroke="#d9ccff" strokeWidth="4"/>
  {[98,117].map((y,i)=><path key={y} className="mg-hl-node" style={{animationDelay:`${260+i*110}ms`}} d={`m192 ${y} 6 5 11-11`} stroke="#92f6c0" strokeWidth="4"/>)}
 </g>}
 {effect==='chart'&&<g>
  <rect x="23" y="24" width="234" height="113" rx="17" fill="#322a2a" stroke="#f9ddac" strokeWidth="3"/>
  <path d="M51 43v69h179M51 58h179m-179 18h179m-179 18h179" stroke="#e2be88" strokeOpacity=".45"/>
  <path className="mg-hl-chart" d="m55 99 25-12 27 7 24-29 24 16 22-20 22 10 26-21" pathLength="100" stroke="#ffe091" strokeWidth="5"/>
  <circle className="mg-hl-node" style={{animationDelay:'420ms'}} cx="225" cy="50" r="6" fill="#fff0c3"/>
 </g>}
 </svg>;
}

function HighlightShelf({tiles,de,renderSection}:{tiles:Tile[];de:boolean;renderSection:(id:string)=>React.ReactNode}){
 const [active,setActive]=useState<string|null>(null);
 const focusNext=useRef<string|null>(null);
 useLayoutEffect(()=>{
  if(focusNext.current){document.getElementById(focusNext.current)?.focus({preventScroll:true});focusNext.current=null;}
 },[active]);
 const close=(id:string)=>{focusNext.current=id;setActive(null);};
 return <section className="mg-shelf mg-highlight-shelf" id="mg-feature" aria-labelledby="mg-feature-title">
  <h2 className="mg-shelf-heading" id="mg-feature-title">Highlights. <span>{de?'QA-Arbeit mit Ergebnissen zum Entdecken.':'QA work, with results you can explore.'}</span></h2>
  <CarouselRail id="mg-feature" caption="Highlights." de={de}>
   {tiles.map(tile=>{
    const expanded=tile.id===active,id='mg-highlight-'+tile.id;
    return <div key={tile.id} id={tile.id==='impact'?'impact':undefined} className="mg-highlight-slot" data-open={expanded} data-effect={tile.art} onKeyDown={event=>{
     if(expanded&&event.key==='Escape'){event.preventDefault();close(id);}
    }}>
     <button id={id} type="button" data-color={tile.color} className="mg-tile mg-project-tile mg-highlight-cover" aria-expanded={expanded} aria-controls={id+'-details'} aria-hidden={expanded||undefined} tabIndex={expanded?-1:undefined} onClick={()=>{
      focusNext.current=id+'-close';setActive(tile.id);
     }}>
      <span className="mg-project-tile-surface">
       <span className="mg-tile-copy"><span className="mg-project-kicker">{tile.label}</span><strong className="mg-project-tile-title">{tile.title}</strong><span>{tile.copy}</span></span>
       <span className="mg-tile-visual"><Illustration kind={tile.art}/></span>
       {expanded&&<HighlightMotion effect={tile.art}/>}
       <span className="mg-tile-arrow" aria-hidden="true"><Chevron/></span>
      </span>
     </button>
     <div className="mg-project-slot-details mg-highlight-details" id={id+'-details'} role="region" aria-labelledby={id+'-title'} hidden={!expanded}>
      {expanded&&<>
       <header className="mg-highlight-head"><h3 id={id+'-title'}>{de&&tile.id==='impact'?'Migration':tile.label}</h3><button id={id+'-close'} type="button" className="mg-project-case-close" aria-label={de?'Abschnitt schließen':'Close section'} onClick={()=>close(id)}>
        <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
       </button></header>
       <div className="mg-highlight-body" role="group" aria-label={de?'Abschnittsinhalt':'Section content'} tabIndex={0}>{renderSection(tile.id)}</div>
      </>}
     </div>
    </div>;
   })}
  </CarouselRail>
 </section>;
}

function ProjectShelf({tiles,cases,de}:{tiles:Tile[];cases:Project[];de:boolean}){
 const [active,setActive]=useState<string|null>(null);
 const focusNext=useRef<string|null>(null);
 const lead=de?'Projekte.':'Projects.';
 const title='mg-project-shelf-title';
 const triggerId=(id:string)=>'mg-shelf-'+id;
 useLayoutEffect(()=>{
  if(focusNext.current){document.getElementById(focusNext.current)?.focus({preventScroll:true});focusNext.current=null;}
 },[active]);
 const close=(id:string)=>{focusNext.current=triggerId(id);setActive(null);};
 return <section className="mg-shelf mg-project-shelf" id="projects" aria-labelledby={title}>
  <h2 className="mg-shelf-heading" id={title}>{lead} <span>{de?'Acht Fallstudien aus Banking und Zahlungsverkehr.':'Eight case studies across banking and payments.'}</span></h2>
  <CarouselRail id="mg-project-shelf" caption={lead} de={de}>
   {tiles.map(tile=>{
    const expanded=tile.id===active;
    const project=cases[Number(tile.id.slice(5))-1];
    const effect=projectMotion(tile.id);
    const id=triggerId(tile.id);
    return <div key={tile.id} className="mg-project-slot" data-open={expanded} data-effect={effect} onKeyDown={event=>{
     if(expanded&&event.key==='Escape'){event.preventDefault();close(tile.id);}
    }}>
     <button id={id} type="button" data-color={tile.color} className="mg-tile mg-project-tile" aria-expanded={expanded} aria-controls={id+'-details'} aria-hidden={expanded||undefined} tabIndex={expanded?-1:undefined} onClick={()=>{
      focusNext.current=id+'-close';setActive(tile.id);
     }}>
      <span className="mg-project-tile-surface">
       <span className="mg-tile-copy"><span className="mg-project-kicker">{tile.label}</span><strong className="mg-project-tile-title">{tile.title}</strong><span>{tile.copy}</span></span>
       <span className="mg-tile-visual"><Illustration kind={tile.art}/></span>
       {expanded&&<ProjectMotion effect={effect}/>}
       <span className="mg-tile-arrow" aria-hidden="true"><Chevron/></span>
      </span>
     </button>
     <div className="mg-project-slot-details" id={id+'-details'} role="region" aria-labelledby={id+'-heading'} hidden={!expanded}>
      {expanded&&<div className="mg-project-case-paper">
       <div className="mg-project-case-head">
        <div><span className="mg-project-case-kicker">{de?'Fallstudie':'Case study'}</span><h3 id={id+'-heading'}>{translateProjectText(project.name,de)}</h3></div>
        <button id={id+'-close'} type="button" className="mg-project-case-close" aria-label={de?'Fallstudie schließen':'Close case study'} onClick={()=>close(tile.id)}>
         <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
        </button>
       </div>
       <div className="mg-case-text"><CaseBody project={project} german={de}/></div>
      </div>}
     </div>
    </div>;
   })}
  </CarouselRail>
 </section>;
}

export function Storefront({de,go,stats,cases,renderHighlight}:{de:boolean;go:LinkTo;stats:React.ReactNode;cases:Project[];renderHighlight:(id:string)=>React.ReactNode}){
 const label=(en:string,ger:string)=>de?ger:en;
 const categories:[string,string,string,Art][]=[['projects','Projects','Projekte','mobile'],['career','Career','Karriere','book'],['skills','Skills','Skills','toolbox'],['ai','AI at work','KI im Einsatz','network'],['domain','Payments','Zahlungen','card'],['more','Credentials','Qualifikationen','medal'],['impact','Impact','Ergebnisse','timer'],['tests','Live test','Live-Test','terminal'],['perf','Performance','Performance','chart']];
 const top:Tile[]=[
  {id:'impact',art:'timer',color:'rose',label:label('Regression migration','Regressionsmigration'),title:label('3 hours to 45 minutes','3 Stunden auf 45 Minuten'),copy:label('1,500 regression scripts moved to Playwright.','1.500 Regressionsskripte auf Playwright umgestellt.')},
  {id:'profile',art:'qa-flow',color:'blue',label:label('QA automation','QA-Automatisierung'),title:label('Inside the pipeline','Ein Blick in die Pipeline'),copy:label('API and UI regression, from pull request to report.','API- und UI-Regression, vom Pull Request bis zum Report.')},
  {id:'tests',art:'terminal',color:'lilac',label:label('Try it here','Hier ausprobieren'),title:label('The live test','Der Live-Test'),copy:label('Run 10 real checks right in your browser.','10 echte Prüfungen direkt im Browser ausführen.')},
  {id:'perf',art:'chart',color:'yellow',label:label('Performance','Performance'),title:label('Measured with JMeter','Mit JMeter gemessen'),copy:label('See load test results from GitHub Actions.','Lasttestergebnisse aus GitHub Actions ansehen.')},
 ];
 const projects:Tile[]=[
  {id:'case-5',art:'card',color:'mint',label:label('Payments','Zahlungsverkehr'),title:'SIMO Payment Switch',copy:label('Read the payment-switch case study.','Fallstudie zum Payment Switch lesen.')},
  {id:'case-2',art:'mobile',color:'rose',label:label('Mobile testing','Mobile Testing'),title:'Ria Money Transfer',copy:label('Manual testing and Appium automation.','Manuelles Testen und Automatisierung mit Appium.')},
  {id:'case-7',art:'database',color:'blue',label:label('Data migration','Datenmigration'),title:label('Sybase-to-Oracle Migration','Sybase-zu-Oracle-Migration'),copy:label('Data validation and regression testing.','Datenvalidierung und Regressionstests.')},
  {id:'case-4',art:'card',color:'lilac',label:label('Card management','Kartenmanagement'),title:label('Piraeus Bank','Piraeus Bank'),copy:label('UAT for a card management system.','UAT für ein Kartenmanagement-System.')},
  {id:'case-1',art:'pipeline',color:'yellow',label:label('Test automation','Testautomatisierung'),title:label('Selenium-to-Playwright Migration','Migration von Selenium zu Playwright'),copy:label('1,500 regression scripts moved to Playwright.','1.500 Regressionsskripte auf Playwright umgestellt.')},
  {id:'case-3',art:'mobile',color:'mint',label:label('Mobile testing','Mobile Testing'),title:'epay Green Card',copy:label('Mobile testing and Appium automation.','Mobile Tests und Automatisierung mit Appium.')},
  {id:'case-6',art:'pos',color:'rose',label:label('POS terminals','POS-Terminals'),title:label('OMV Payment System','OMV-Zahlungssystem'),copy:label('Acceptance tests and POS pilots at fuel stations.','Abnahmetests und POS-Pilottests an Tankstellen.')},
  {id:'case-8',art:'book',color:'blue',label:label('Core banking','Kernbankensysteme'),title:'RBL Bank UAT',copy:label('Acceptance testing for core banking.','Abnahmetests für ein Kernbankensystem.')},
 ];
 return <>
  <header className="mg-store-hero" id="mg-top"><div className="mg-store-intro">
   <div className="mg-store-title"><p>{label('QA · FINTECH · PAYMENTS','QA · FINTECH · ZAHLUNGSVERKEHR')}</p><h1>Mohamed Ghazal</h1></div>
   <div className="mg-hero-summary">
    <p className="cv-lead">{translateProjectText('ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.',de)}</p>
    <div className="mg-profile-links">
     <a className="cv-lnk" href="#impact" onClick={go('impact')}>{translateProjectText('See the impact',de)}</a>
     <a className="cv-lnk" href="#career" onClick={go('career')}>{translateProjectText('Explore the career',de)}</a>
    </div>
   </div>
   <div className="mg-store-emblem" aria-hidden="true"><svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mg-emblem-front" x1=".1" y1="0" x2="1" y2="1"><stop stopColor="#c5e9fc"/><stop offset=".55" stopColor="#4b91de"/><stop offset="1" stopColor="#244a9f"/></linearGradient><linearGradient id="mg-emblem-back" x2="1" y2="1"><stop stopColor="#e2f5ff"/><stop offset="1" stopColor="#688ec9"/></linearGradient></defs><ellipse cx="80" cy="111" rx="47" ry="9" fill="#314e83" opacity=".14"/><g transform="rotate(-13 80 65)"><path d="M48 32h69a11 11 0 0 1 11 11v45a11 11 0 0 1-11 11H48a11 11 0 0 1-11-11V43a11 11 0 0 1 11-11Z" transform="rotate(24 80 65)" fill="url(#mg-emblem-back)" stroke="#f9fdff" strokeWidth="1.5"/><rect x="29" y="32" width="96" height="70" rx="15" fill="#2458a7"/><rect x="29" y="28" width="96" height="70" rx="15" fill="url(#mg-emblem-front)" stroke="#eefaff" strokeWidth="1.6"/><path d="M36 80 115 40m-69 52 73-35" stroke="#fff" strokeOpacity=".2" strokeWidth="2"/><path data-mark="mg" d="M27.63 41.42V30.01Q27.63 29.62 27.63 29.24Q27.64 28.85 27.76 25.91Q26.81 29.5 26.36 30.92L22.96 41.42H20.16L16.77 30.92L15.34 25.91Q15.5 29.01 15.5 30.01V41.42H12V22.6H17.28L20.64 33.12L20.93 34.14L21.58 36.66L22.42 33.64L25.88 22.6H31.13V41.42ZM43.19 38.6Q44.72 38.6 46.16 38.15Q47.61 37.7 48.39 37.01V34.4H43.8V31.49H52V38.41Q50.5 39.95 48.11 40.81Q45.71 41.68 43.08 41.68Q38.48 41.68 36.01 39.14Q33.54 36.59 33.54 31.92Q33.54 27.27 36.03 24.79Q38.51 22.32 43.17 22.32Q49.8 22.32 51.6 27.22L47.97 28.31Q47.38 26.88 46.12 26.15Q44.87 25.42 43.17 25.42Q40.39 25.42 38.95 27.1Q37.51 28.78 37.51 31.92Q37.51 35.11 39 36.85Q40.49 38.6 43.19 38.6Z" transform="translate(27.4 13.4) scale(1.55)" fill="#fff" stroke="#244a9f" strokeOpacity=".22" strokeWidth=".5" paintOrder="stroke"/></g></svg></div>
   <div className="mg-store-aside"><p>Senior QA Engineer.<br/> Test Automation Lead.</p><a href="#contact" onClick={go('contact')}>{label('Get in touch','Kontakt aufnehmen')} <span aria-hidden="true">↗</span></a></div>
   <div className="mg-hero-stats">{stats}</div>
  </div></header>
  <nav className="mg-category-wrap" aria-label={label('Browse by topic','Nach Thema stöbern')}>
   <ul className="mg-category-rail">{categories.map(([id,en,ger,art])=><li key={id}><a className="mg-category" href={'#'+id} onClick={go(id)}><Illustration kind={art}/><span>{label(en,ger)}</span></a></li>)}</ul>
  </nav>
  <HighlightShelf tiles={top} de={de} renderSection={renderHighlight}/>
  <ProjectShelf tiles={projects} cases={cases} de={de}/>

 </>;
}
