function sectionTarget(id:string){
 return document.getElementById(id==='mg-project-shelf'?'projects':id);
}

export function sectionScrollTarget(id:string){
 const target=sectionTarget(id);
 return id==='contact'?(target?.closest<HTMLElement>('.mg-contact-section')||target):target;
}

export function jumpTo(id:string,moveFocus=false){
 const target=sectionTarget(id);if(!target)return;
 const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
 if(id==='impact'&&target.classList.contains('mg-highlight-slot')){
  const cover=target.querySelector('button[aria-expanded="false"]');
  if(cover instanceof HTMLButtonElement)cover.click();
  requestAnimationFrame(()=>{
   target.scrollIntoView({behavior,block:'start',inline:'start'});
   if(moveFocus)target.querySelector<HTMLButtonElement>('button[id$="-close"]')?.focus({preventScroll:true});
  });
  return;
 }
 sectionScrollTarget(id)?.scrollIntoView({behavior,block:'start'});
 if(moveFocus){const focus=target.querySelector<HTMLElement>('h1,h2,h3')||target;if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');focus.focus({preventScroll:true})}
}
