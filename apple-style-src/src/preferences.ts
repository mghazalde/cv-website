import {useEffect,useState} from 'react';
function normal<T extends string>(value:string|null,fallback:T,choices:readonly T[]):T {
 return choices.includes(value as T) ? (value as T) : fallback;
}
export function usePreference<T extends string>(key:string,fallback:T,choices:readonly T[]) {
 const [value,setValue]=useState<T>(()=>{try{return normal(localStorage.getItem(key),fallback,choices)}catch{return fallback}});
 useEffect(()=>{
  const read=()=>{try{setValue(normal(localStorage.getItem(key),fallback,choices))}catch{}};
  const update=(e:StorageEvent)=>{if(e.storageArea===window.localStorage&&(e.key===key||e.key===null))read()};
  window.addEventListener('storage',update);window.addEventListener('pageshow',read);
  return ()=>{window.removeEventListener('storage',update);window.removeEventListener('pageshow',read)};
 },[key]);
 return [value,(next:T)=>{setValue(next);try{if(next==='system')localStorage.removeItem(key);else localStorage.setItem(key,next)}catch{}}] as const;
}
