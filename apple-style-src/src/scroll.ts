export function jumpTo(id:string,moveFocus=false){
 const target=document.getElementById(id==='mg-project-shelf'?'projects':id);if(!target)return;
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
 const position=id==='contact'?target.closest('.mg-contact-section')||target:target;
 position.scrollIntoView({behavior,block:'start'});
 if(moveFocus){const focus=target.querySelector<HTMLElement>('h1,h2,h3')||target;if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');focus.focus({preventScroll:true})}
}
