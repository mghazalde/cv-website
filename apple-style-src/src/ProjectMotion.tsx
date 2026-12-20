// Decorative metaphors for each case; case-study text stays in the shared data.
const effects: Record<string,string> = {'case-1':'pipeline','case-2':'transfer','case-3':'tap','case-4':'stack','case-5':'swipe','case-6':'receipt','case-7':'migration','case-8':'ledger'};
export function projectMotion(id:string) { return effects[id]; }
export function ProjectMotion({effect}:{effect:string}) {
 const check=<path d="m0 9 7 7 15-15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>;
 const cylinder=(x:number)=> <g transform={`translate(${x} 0)`}><path d="M-27 70v46c0 11 54 11 54 0V70" fill="#d8e6fe" stroke="#29466e" strokeWidth="3"/><path d="M-27 91c0 11 54 11 54 0" fill="none" stroke="#7596bc" strokeWidth="2"/><ellipse cy="70" rx="27" ry="9" fill="#f3f8ff" stroke="#29466e" strokeWidth="3"/></g>;
 return <svg className="mg-project-movement" data-effect={effect} viewBox="0 0 300 170" aria-hidden="true" fill="none">
  {effect==='swipe'&&<>
   <rect x="172" y="62" width="94" height="69" rx="13" fill="#23324f" stroke="#e3edfb" strokeWidth="3"/>
   <path d="M178 98h77" stroke="#83e4d2" strokeWidth="5" strokeLinecap="round"/><path d="M30 120h83m-53 11h58" stroke="#e6faff" strokeWidth="3" strokeLinecap="round"/>
   <g className="mg-pm-swipe-card"><rect x="34" y="51" width="114" height="69" rx="11" fill="#5c75cd" stroke="#eaf2ff" strokeWidth="3"/><path d="M35 68h112" stroke="#223759" strokeWidth="9"/><rect x="47" y="90" width="19" height="13" rx="3" fill="#ffe5a1"/><path d="M112 103h21" stroke="#e1edff" strokeWidth="2"/></g>
  </>}
  {effect==='transfer'&&<>
   <path d="M65 106Q150 30 235 106" stroke="#fff1fa" strokeWidth="4" strokeDasharray="6 5"/>
   {[47,214].map(x=><g key={x}><rect x={x} y="69" width="39" height="66" rx="8" fill="#394269" stroke="#fff2f9" strokeWidth="3"/><path d={`M${x+12} 122h15`} stroke="#ffdbef" strokeWidth="2" strokeLinecap="round"/></g>)}
   <g className="mg-pm-transfer-token"><circle cx="67" cy="102" r="16" fill="#ffe5a4" stroke="#fff7e7" strokeWidth="3"/><path d="m60 102 10-6m-10 6 10 6" stroke="#816139" strokeWidth="2.5" strokeLinecap="round"/></g>
  </>}
  {effect==='migration'&&<>
   {cylinder(55)}{cylinder(245)}
   <path d="M89 95h119m-11-10 11 10-11 10" stroke="#e9f5ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
   {[0,1,2].map(i=><rect key={i} className="mg-pm-data-block" style={{animationDelay:`${i*44}ms`}} x="89" y="89" width="12" height="12" rx="3" fill="#62dfc4" stroke="#f1fdff" strokeWidth="1.5"/>)}
  </>}
  {effect==='stack'&&<>
   <g className="mg-pm-stack-back"><rect x="54" y="42" width="131" height="81" rx="13" fill="#304472" stroke="#e0edff" strokeWidth="3"/><path d="M55 62h128" stroke="#758dc6" strokeWidth="9"/></g>
   <g className="mg-pm-stack-front"><rect x="56" y="50" width="130" height="82" rx="13" fill="#786ccc" stroke="#f8eeff" strokeWidth="3"/><path d="M72 76h19m-19 31h53" stroke="#e7e4ff" strokeWidth="5" strokeLinecap="round"/></g>
   <g className="mg-pm-stack-check" color="#f6f4ff" transform="translate(199 81)"><circle cx="11" cy="9" r="21" fill="#317b74" stroke="#c5f0e0" strokeWidth="3"/>{check}</g>
  </>}
  {effect==='pipeline'&&<>
   <rect x="36" y="55" width="228" height="68" rx="17" fill="#263759" stroke="#ecf0ff" strokeWidth="3"/>
   <path d="M65 89h168" stroke="#6b7ba3" strokeWidth="5" strokeLinecap="round"/>
   <path className="mg-pm-run" pathLength="100" d="M65 89h168" stroke="#97ebc9" strokeWidth="5" strokeLinecap="round"/>
   {[65,118,172,226].map((x,i)=><circle key={x} className="mg-pm-node" style={{animationDelay:`${i*100}ms`}} cx={x} cy="89" r="8" fill="#a8f1d3" stroke="#effdf6" strokeWidth="2"/>)}
  </>}
  {effect==='tap'&&<>
   <rect x="111" y="28" width="78" height="116" rx="17" fill="#203952" stroke="#e9fff4" strokeWidth="3"/><rect x="119" y="38" width="62" height="94" rx="11" fill="#a9dfcd"/>
   <circle className="mg-pm-tap-ring" cx="150" cy="88" r="28" stroke="#ecfff6" strokeWidth="4"/><circle className="mg-pm-tap-ring second" cx="150" cy="88" r="28" stroke="#eafff4" strokeWidth="3"/>
   <g className="mg-pm-tap-check" color="#164943" transform="translate(139 79)">{check}</g>
  </>}
  {effect==='receipt'&&<>
   <g className="mg-pm-slip"><path d="M120 89V26h60v63" fill="#fff5ee" stroke="#3c4c70" strokeWidth="3"/><path d="M130 41h40m-40 10h29m-29 11h36" stroke="#697fa7" strokeWidth="3" strokeLinecap="round"/></g>
   <rect x="106" y="62" width="88" height="88" rx="14" fill="#33496b" stroke="#e9edfa" strokeWidth="3"/>
   <path d="M117 77h66" stroke="#dfe8fa" strokeWidth="4" strokeLinecap="round"/>
   {[126,150,174].map(x=><circle key={x} cx={x} cy="116" r="6" fill="#a1b6da"/>)}<circle className="mg-pm-pos-light" cx="172" cy="134" r="6" fill="#81f7bd"/>
  </>}
  {effect==='ledger'&&<>
   <path d="M150 62Q105 38 57 51v82q49-9 93 13 44-22 93-13V51q-48-13-93 11Z" fill="#e3edff" stroke="#354e7a" strokeWidth="3"/>
   <path d="M150 63v81m16-66q28-12 59-10m-59 29q28-12 59-10m-59 29q28-12 59-10" stroke="#6681ae" strokeWidth="3" strokeLinecap="round"/>
   <path className="mg-pm-page" d="M150 64Q104 40 59 53v78q47-10 91 13Z" fill="#f8fbff" stroke="#7392bc" strokeWidth="2"/>
   <g className="mg-pm-ledger-check" color="#22785d" transform="translate(100 84)">{check}</g>
  </>}
 </svg>;
}
