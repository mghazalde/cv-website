import methods from './qa-methods.json';
import { CarouselRail } from './Storefront';
import { jumpTo } from './scroll';

const tones:Record<string,string>={agile:'lilac',waterfall:'blue','shift-left':'mint'};

export function matchingMethods(q:string) {
 return methods.filter(method=>!q||[method.en,method.de,method.terms].some(text=>text.toLowerCase().includes(q)));
}

export function MethodCards({de}:{de:boolean}) {
 return <div className="mg-methods">
  <CarouselRail id="mg-methods" caption={de?'Vorgehensmodelle und Testansätze':'Delivery and testing approaches'} de={de}>
   {methods.map(method=><article className="mg-tile mg-method-card" data-method={method.id} data-color={tones[method.id]} id={'method-'+method.id} key={method.id}>
    <div className="mg-tile-copy"><h3>{de?method.de:method.en}</h3><p className="mg-method-description">{de?method.deDetail:method.enDetail}</p></div>
    <div className="mg-tile-visual"><img src={'/assets/methods/'+method.id+'.svg'} alt="" width="340" height="175"/></div>
   </article>)}
  </CarouselRail>
 </div>;
}

export function MethodSearchLinks({methods:matches,de}:{methods:typeof methods;de:boolean}) {
 if(!matches.length)return null;
 return <p className="cv-method-links"><span>{de?'In Vorgehensmodelle und Testansätze:':'In Delivery and testing approaches:'}</span>{matches.map(method=><a key={method.id} href={'#method-'+method.id} onClick={event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();jumpTo('method-'+method.id,true);}}>{de?method.de:method.en}</a>)}</p>;
}
