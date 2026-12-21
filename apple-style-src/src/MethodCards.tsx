import methods from './qa-methods.json';

export function matchingMethods(q:string) {
 return methods.filter(method=>!q||[method.en,method.de,method.terms].some(text=>text.toLowerCase().includes(q)));
}

export function MethodCards({methods:shown,de}:{methods:typeof methods;de:boolean}) {
 if(!shown.length)return null;
 return <section className="cv-methods" aria-labelledby="cv-methods-title">
  <h3 id="cv-methods-title">{de?'Vorgehensmodelle und Testansätze':'Delivery and testing approaches'}</h3>
  <ul className="cv-method-grid">{shown.map(method=><li className="cv-method-card" data-method={method.id} key={method.id}>
   <svg className="cv-method-icon" viewBox="0 0 64 56" aria-hidden="true" focusable="false"><path d={method.icon}/></svg>
   <div><h4>{de?method.de:method.en}</h4><p>{de?method.deDetail:method.enDetail}</p></div>
  </li>)}</ul>
 </section>;
}
