import React,{useId} from 'react';

type ArtKey='requirements'|'design'|'build'|'verification'|'release'|'maintenance'|'analysis'|'planning'|'test-design'|'setup'|'execution'|'closure';
const stages={sdlc:['requirements','design','build','verification','release','maintenance'],stlc:['analysis','planning','test-design','setup','execution','closure']} as const;
const accents:Record<ArtKey,[string,string]>={requirements:['#ffdf95','#d58b4d'],design:['#cac2ff','#7164db'],build:['#a5e8d4','#279881'],verification:['#b2f1de','#389f93'],release:['#ffb6d8','#b65990'],maintenance:['#ffe6a9','#c58a43'],analysis:['#b0dcff','#5586e5'],planning:['#e5ccff','#9063d3'],'test-design':['#aef7d5','#44a890'],setup:['#a3e1fc','#3b93b7'],execution:['#ffc4df','#b96190'],closure:['#ffdf9d','#c08b45']};

export function StageIllustration({track,index}:{track:keyof typeof stages;index:number}){
 const uid=useId(), art=stages[track][index] as ArtKey, [light,mid]=accents[art];
 const fill=(kind:string)=>`url(#${uid}-${kind})`;
 const check=(x:number,y:number,color='#27695c',w=4)=><path d={`m${x} ${y} 5 5 9-10`} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/>;
 const line=(x:number,y:number,n:number,color='#536281')=><path d={`M${x} ${y}h${n}`} stroke={color} strokeWidth="3.3" strokeLinecap="round" opacity=".76"/>;
 const paper=(x:number,y:number,w:number,h:number,content:React.ReactNode)=><g><rect x={x+4} y={y+7} width={w} height={h} rx="9" fill={fill('edge')}/><rect x={x} y={y} width={w} height={h} rx="9" fill={fill('paper')} stroke="#fff" strokeOpacity=".83" strokeWidth="1.6"/>{content}</g>;
 const shell=(x:number,y:number,w:number,h:number,content:React.ReactNode)=><g><rect x={x+3} y={y+7} width={w} height={h} rx="13" fill="#0d1428"/><rect x={x} y={y} width={w} height={h} rx="13" fill={fill('edge')} stroke={light} strokeOpacity=".72" strokeWidth="1.6"/>{content}</g>;
 const bolt=(x:number,y:number)=><circle cx={x} cy={y} r="2" fill={light} opacity=".75"/>;
 const nodes=(x:number,y:number)=><g fill={light} opacity=".79"><circle cx={x} cy={y} r="3.4"/><circle cx={x+10} cy={y} r="3.4"/><circle cx={x+20} cy={y} r="3.4"/></g>;
 let scene:React.ReactNode;
 switch(art){
 case 'requirements': scene=<g transform="translate(4 -3)">
  <g transform="rotate(-11 125 111)">{paper(70,35,110,144,<><rect x="103" y="26" width="48" height="20" rx="7" fill={fill('edge')}/><path d="M118 31a9 9 0 0 1 18 0" stroke={light} strokeWidth="3"/>{[72,101,130].map((y,i)=><g key={y}><rect x="85" y={y} width="19" height="19" rx="5" fill={light}/>{check(88,y+9,'#65411c',2.9)}{line(113,y+6,48-i*6)}{line(113,y+14,33-i*3)}</g>)}</>)}</g>
  <g transform="rotate(29 194 124)"><rect x="186" y="62" width="16" height="94" rx="6" fill={fill('accent')} stroke="#fff6"/><path d="M186 147h16l-8 23Z" fill={fill('paper')}/><path d="m191 161 3 9 3-9" fill="#263048"/><path d="M189 70v72" stroke="#fffb" strokeWidth="2.5" strokeLinecap="round"/></g>
 </g>;break;
 case 'design': scene=<g transform="rotate(-9 154 103)">
  <path d="M67 43h147q17 0 17 16v87q0 16-17 16H67Z" fill={fill('edge')}/><path d="M67 38h148q12 0 12 12v97q0 9-8 9H67Z" fill={fill('screen')} stroke={light} strokeWidth="1.5"/>
  <rect x="54" y="37" width="24" height="121" rx="11" fill={fill('accent')}/><path d="M63 47v99" stroke="#fffa" strokeWidth="3" strokeLinecap="round"/>
  {[94,113,132,151,170,189,208].map(x=><path key={x} d={`M${x} 49v96`} stroke="#ddd4ff" opacity=".23"/>)}{[55,73,91,109,127,145].map(y=><path key={y} d={`M85 ${y}h133`} stroke="#ddd4ff" opacity=".23"/>)}
  <path d="M103 71h94v57h-26v-21h-43v21h-25Zm25 0v19h43V71m-5 36v13" stroke={light} strokeWidth="3" strokeLinejoin="round"/><path d="M101 139h100m-3 0-5-4m5 4-5 4m-91-4 5-4m-5 4 5 4" stroke="#fff" opacity=".7"/>
  <path d="M194 182 225 96l35 86Zm15-13h35l-19-42Z" fillRule="evenodd" fill={fill('paper')} stroke="#fff" strokeOpacity=".7" strokeWidth="1.4"/><path d="M210 154l4 2m1-12 4 2m1-12 4 2" stroke="#6c649b" strokeWidth="2"/>
 </g>;break;
 case 'build': scene=<g>
  <g transform="rotate(-8 150 96)">{shell(52,37,197,115,<><rect x="61" y="46" width="179" height="96" rx="7" fill={fill('screen')}/>{nodes(72,57)}<path d="M93 93l19-16m-19 16 19 16m70-32 20 16-20 16m-32-37-16 44" stroke={light} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M69 128h44m8 0h25" stroke="#a0dacb" opacity=".48" strokeWidth="3" strokeLinecap="round"/></>)}</g>
  {[0,1,2].map(i=><g key={i} transform={`translate(${101+i*48} ${152+(i%2)*11})`}><path d="m-15 4 19-10 22 9v18L5 32l-20-10Z" fill={fill('edge')}/><path d="m-15 3 19-10 22 10L5 15Z" fill={fill('paper')}/><path d="M5 15 26 3v18L5 32Z" fill={fill('accent')}/></g>)}
 </g>;break;
 case 'verification': scene=<g>
  <g transform="rotate(-8 140 105)">{shell(51,47,189,105,<><rect x="60" y="56" width="170" height="88" rx="6" fill={fill('screen')}/>{nodes(73,66)}<path d="M72 116h23l10-14 14 19 14-37 13 27h24" stroke={light} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M122 154h41l7 16h-57Z" fill={fill('edge')}/><rect x="104" y="168" width="75" height="8" rx="4" fill={fill('paper')}/></>)}</g>
  <path d="M237 88q-18 12-42 14v21q0 31 42 52 42-21 42-52v-21q-24-2-42-14Z" fill={fill('edge')} stroke="#223752" strokeWidth="4" transform="translate(3 5)"/><path d="M237 88q-18 12-42 14v21q0 31 42 52 42-21 42-52v-21q-24-2-42-14Z" fill={fill('accent')} stroke="#eafff7" strokeWidth="2.2"/><path d="m219 130 12 12 23-26" stroke="#124c45" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
 </g>;break;
 case 'release': scene=<g>
  <path d="M79 165h122m-113-17h62m-43-19h37" stroke={light} opacity=".44" strokeWidth="3.5" strokeLinecap="round"/>
  <g transform="rotate(36 151 106)"><path d="M131 133c-6 17 1 31 20 52 19-20 25-35 20-52Z" fill={fill('accent')}/><path d="M143 134c-4 10-2 20 8 33 9-12 12-23 8-33Z" fill="#fff2c6"/><path d="M119 104c-16 4-28 18-25 44l32-18m59-26c16 4 28 18 25 44l-32-18" fill={fill('accent')} stroke={light} strokeWidth="2"/><path d="M151 22q-27 10-35 56-6 30 15 60h40q21-30 15-60-8-46-35-56Z" fill={fill('paper')} stroke="#fff" strokeWidth="2"/><path d="M132 43q8-15 19-21 14 6 21 21" fill={fill('accent')}/><circle cx="151" cy="83" r="21" fill={fill('edge')}/><circle cx="151" cy="83" r="15" fill={fill('screen')} stroke={light} strokeWidth="2"/><path d="M142 79q6-8 14-5" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round"/></g>
  <path d="M220 45v15m-7-7h14m-13 57v11m-6-6h11M83 90v16m-8-8h16" stroke={light} strokeWidth="2.4" strokeLinecap="round"/>
 </g>;break;
 case 'maintenance': scene=<g>
  <g transform="rotate(-10 119 107)">{shell(55,45,132,116,<><rect x="65" y="54" width="112" height="25" rx="5" fill={fill('screen')}/><rect x="65" y="87" width="112" height="25" rx="5" fill={fill('screen')}/><rect x="65" y="119" width="112" height="25" rx="5" fill={fill('screen')}/>{[65,98,130].map(y=><g key={y}>{bolt(77,y)}{bolt(86,y)}{line(109,y,52,light)}</g>)}</>)}</g>
  <g transform="rotate(31 203 112)"><path d="M192 83c-26-11-30-40-10-55l8 24 22 4 14-21c17 23 8 42-13 51v80a11 11 0 0 1-22 0Z" fill={fill('edge')} transform="translate(3 5)"/><path d="M192 83c-26-11-30-40-10-55l8 24 22 4 14-21c17 23 8 42-13 51v80a11 11 0 0 1-22 0Z" fill={fill('paper')} stroke="#fff" strokeWidth="1.8"/><path d="M202 99v50" stroke={mid} strokeWidth="4" strokeLinecap="round"/><circle cx="202" cy="166" r="4" fill="#73613e"/></g>
 </g>;break;
 case 'analysis': scene=<g>
  <g transform="rotate(-12 127 112)">{paper(64,34,123,142,<><path d="M83 67h44m-44 14h30m-30 65h82" stroke="#60759b" strokeWidth="3.4" strokeLinecap="round"/><path d="M83 128l18-16 17 7 16-26 28 10" stroke="#4273c3" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round"/>{[[83,128],[101,112],[118,119],[134,93],[162,103]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.7" fill="#3978ce"/>)}</>)}</g>
  <g transform="rotate(-36 190 95)"><rect x="179" y="132" width="23" height="68" rx="9" fill={fill('edge')}/><rect x="179" y="132" width="22" height="62" rx="9" fill={fill('accent')} stroke={light} strokeWidth="1.5"/><circle cx="190" cy="99" r="49" fill="#14223a"/><circle cx="190" cy="94" r="48" fill={fill('paper')} stroke="#fff" strokeWidth="1.2"/><circle cx="190" cy="94" r="37" fill={fill('screen')} stroke={mid} strokeWidth="2.7"/><path d="M165 105l12-15 12 8 20-20" stroke={light} strokeWidth="3.9" strokeLinecap="round" strokeLinejoin="round"/><circle cx="209" cy="78" r="4.7" fill={light}/><path d="M166 79q9-17 28-16" stroke="#fff" opacity=".52" strokeWidth="3" strokeLinecap="round"/></g>
 </g>;break;
 case 'planning': scene=<g>
  <g transform="rotate(-9 145 105)">{paper(52,49,186,121,<><path d="M52 82V59q0-10 10-10h166q10 0 10 10v23Z" fill={fill('accent')}/><path d="M89 42v17m109-17v17" stroke="#273051" strokeWidth="8" strokeLinecap="round"/><path d="M67 104h156m-156 22h156m-156 22h156M90 88v70m26-70v70m26-70v70m26-70v70m26-70v70" stroke="#786aa0" opacity=".55"/><path d="M73 99h60m-32 22h70m-32 22h71" stroke={mid} strokeWidth="10" strokeLinecap="round"/><circle cx="133" cy="99" r="4" fill="#fff"/><circle cx="171" cy="121" r="4" fill="#fff"/></>)}</g>
  <g transform="rotate(12 222 149)"><rect x="197" y="122" width="53" height="49" rx="7" fill={fill('edge')}/><rect x="192" y="118" width="53" height="49" rx="7" fill={fill('accent')} stroke={light}/>{check(208,143,'#382752',5)}</g>
 </g>;break;
 case 'test-design': scene=<g transform="rotate(-7 150 108)">
  {paper(56,33,188,151,<><path d="M149 70v31m-57 24v-15q0-9 9-9h97q9 0 9 9v15m-58-23v23" stroke="#3f8779" strokeWidth="3" strokeLinecap="round"/><path d="M58 159h184" stroke="#438877" opacity=".24"/><path d="M72 172h32m7 0h15" stroke="#586a71" opacity=".66" strokeWidth="2.8" strokeLinecap="round"/></>)}
  <path d="m151 45 34 22-34 22-34-22Z" fill={fill('edge')} transform="translate(2 4)"/><path d="m151 45 34 22-34 22-34-22Z" fill={fill('accent')} stroke="#f5fff9" strokeWidth="1.6"/><circle cx="151" cy="67" r="5" fill="#236c5b"/>
  {[92,149,207].map((v,i)=><g key={v}><rect x={v-18} y="126" width="38" height="28" rx="6" fill={fill('edge')} transform="translate(2 3)"/><rect x={v-18} y="126" width="38" height="28" rx="6" fill={i===2?'#f4bb9e':fill('accent')} stroke="#f7fff8"/>{i===2?<path d={`m${v-4} 135 9 10m0-10-9 10`} stroke="#904b3a" strokeWidth="2.8" strokeLinecap="round"/>:check(v-6,139,'#256659',2.9)}</g>)}
 </g>;break;
 case 'setup': scene=<g>
  <path d="M75 143c20 32 110 46 147 22 16-11 15-27 4-39" stroke={mid} strokeWidth="8" strokeLinecap="round"/><path d="M75 142c20 32 110 46 147 22 16-11 15-27 4-39" stroke={light} strokeWidth="2.2" strokeLinecap="round"/>
  <g transform="rotate(-13 154 104)">{shell(111,26,90,151,<><rect x="121" y="37" width="70" height="54" rx="7" fill={fill('screen')} stroke={light} strokeOpacity=".65"/><path d="M140 66q16-15 32 0m-24 3q8-8 16 0" stroke={light} strokeWidth="2.7" strokeLinecap="round"/><circle cx="156" cy="74" r="2.6" fill={light}/>{[107,123,139].map(y=>[126,148,170].map(x=><rect key={`${x}-${y}`} x={x} y={y} width="16" height="10" rx="3" fill={fill('paper')}/>))}<rect x="126" y="155" width="64" height="9" rx="4" fill={fill('accent')}/></>)}</g>
  <g transform="rotate(8 224 110)">{shell(211,100,33,28,<><path d="M221 103v-8m13 8v-8" stroke={light} strokeWidth="3.2" strokeLinecap="round"/></>)}</g><g transform="rotate(-13 73 135)">{shell(54,123,40,21,<><path d="M63 132h9m6 0h8" stroke={light} strokeWidth="2.5" strokeLinecap="round"/></>)}</g>
 </g>;break;
 case 'execution': scene=<g>
  <g transform="rotate(-8 144 105)">{shell(53,48,193,117,<><rect x="62" y="57" width="175" height="99" rx="7" fill={fill('screen')}/>{nodes(73,67)}<path d="m77 99 9 6-9 6m0 15 9 6-9 6" stroke={light} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>{line(96,105,61,light)}{line(96,131,41,light)}<path d="M160 130q10 0 17-12l16-33 10 23 12-8" stroke="#91edc4" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/></>)}</g>
  <circle cx="231" cy="144" r="34" fill={fill('edge')} transform="translate(3 5)"/><circle cx="231" cy="144" r="34" fill={fill('accent')} stroke="#ffe0ee" strokeWidth="2"/><path d="M223 130a2 2 0 0 1 3-2l20 14a2 2 0 0 1 0 4l-20 14a2 2 0 0 1-3-2Z" fill="#421e3a"/>
 </g>;break;
 case 'closure': scene=<g>
  <g transform="rotate(-8 135 110)"><path d="M71 68h58l13 16h63q12 0 12 12v71q0 11-11 11H71q-13 0-13-12V80q0-12 13-12Z" fill={fill('edge')}/>{paper(76,34,116,123,<><path d="M95 58h58m-58 14h75" stroke="#5c5571" strokeWidth="3.3" strokeLinecap="round"/><path d="M95 123v-24m16 24V91m16 32v-17m16 17V82m16 41V93" stroke={mid} strokeWidth="8" strokeLinecap="round"/></>)}<path d="M71 111h133q11 0 9 11l-11 46q-3 10-13 10H72q-9 0-10-11l-8-43q-2-13 17-13Z" fill={fill('accent')} stroke="#fff1c5" strokeWidth="1.7"/></g>
  <circle cx="219" cy="139" r="29" fill={fill('edge')} transform="translate(3 5)"/><circle cx="219" cy="139" r="29" fill={fill('paper')} stroke="#fff" strokeWidth="2"/><path d="m207 139 8 8 16-18" stroke="#706040" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
 </g>;break;
 }
 return <span className="lc-hero" aria-hidden="true"><svg className="lc-hero-svg" data-illustration={art} viewBox="0 0 300 214" fill="none" focusable="false"><defs>
  <linearGradient id={`${uid}-paper`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2=".92" y2="1"><stop stopColor="#fff"/><stop offset=".55" stopColor={light}/><stop offset="1" stopColor={mid}/></linearGradient>
  <linearGradient id={`${uid}-accent`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2=".9" y2="1"><stop stopColor={light}/><stop offset="1" stopColor={mid}/></linearGradient>
  <linearGradient id={`${uid}-edge`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#647595"/><stop offset=".52" stopColor="#29334f"/><stop offset="1" stopColor="#131b2c"/></linearGradient>
  <linearGradient id={`${uid}-screen`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#314363"/><stop offset="1" stopColor="#111a30"/></linearGradient>
  <radialGradient id={`${uid}-glow`}><stop stopColor={light} stopOpacity=".46"/><stop offset="1" stopColor={light} stopOpacity="0"/></radialGradient>
  <radialGradient id={`${uid}-shadow`}><stop stopColor="#0c1328" stopOpacity=".46"/><stop offset="1" stopColor="#0c1328" stopOpacity="0"/></radialGradient>
 </defs><ellipse cx="150" cy="116" rx="143" ry="101" fill={fill('glow')}/><ellipse cx="152" cy="182" rx="105" ry="21" fill={fill('shadow')}/><g className="lc-hero-object">{scene}</g></svg></span>;
}
