import {createRoot} from 'react-dom/client';
import {useEffect,useState} from 'react';
import {LifecycleCards} from './LifecycleCards';
import './classic-lifecycle.css';

function ClassicLifecycle(){
 const read=()=>document.documentElement.lang==='de';
 const [de,setDe]=useState(read);
 useEffect(()=>{
  const update=()=>setDe(read());
  const observer=new MutationObserver(update);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  update();
  return ()=>observer.disconnect();
 },[]);
 return <>
  <h2 id="classic-lifecycle-title" tabIndex={-1}>{de?'SDLC & STLC in meiner Arbeit':'SDLC & STLC in my work'}</h2>
  <LifecycleCards de={de}/>
 </>;
}

function mount(){
 if(document.getElementById('lifecycle'))return true;
 const career=document.querySelector('.cv-root #career');
 if(!career)return false;
 const section=document.createElement('section');
 section.className='cv-section classic-lifecycle';
 section.id='lifecycle';
 section.setAttribute('aria-labelledby','classic-lifecycle-title');
 career.after(section);
 createRoot(section).render(<ClassicLifecycle/>);
 if(location.hash==='#lifecycle') requestAnimationFrame(()=>section.scrollIntoView({block:'start',behavior:'instant'}));
 return true;
}
if(!mount()){
 const app=document.getElementById('root');
 if(app){const observer=new MutationObserver(()=>{if(mount())observer.disconnect()});observer.observe(app,{childList:true,subtree:true});}
}
