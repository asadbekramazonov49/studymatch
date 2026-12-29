// @ts-nocheck
import React,{useState,useEffect} from 'react';
import { tr, LANG } from './i18n';
import { useStudy, saveApp } from './study';
import { MyApps, Days, merge, snapshot, daysLeft, L } from './apps';

// The list lives in public/scholarships.json so it can be updated without touching the code.
let CACHE=null;
function useScholarships(){
  const [d,setD]=useState(CACHE);
  useEffect(()=>{if(CACHE)return;fetch('./scholarships.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{CACHE=j;setD(j)}).catch(()=>setD({items:[]}))},[]);
  return d;
}
const card='rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const btn='inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold';
const loc=(x,k)=>x[k+'_'+LANG]||x[k];
const ages=x=>x.maxAge?`${x.minAge}–${x.maxAge}`:`${x.minAge}+`;

const LEVELS=[['all','All'],['summer','Summer programs'],['school','School'],['bachelor','Bachelor’s'],['master','Master’s'],['phd','PhD']];

export function ScholarTeaser({open}){
  const d=useScholarships();
  const {apps}=useStudy();
  const next=apps.map(a=>merge(a,d?.items)).filter(a=>!a.sent&&daysLeft(a.due)>=0&&a.due).sort((a,b)=>daysLeft(a.due)-daysLeft(b.due))[0];
  if(next)return <button onClick={()=>{try{localStorage.setItem('sm-sch-view','mine')}catch(e){}open()}} className={`${card} w-full mb-6 p-4 flex flex-wrap items-center justify-between gap-3 text-left hover:border-violet-400 transition`}>
    <span className="min-w-0"><span className="block text-xs text-slate-500">{L('Eng yaqin arizangiz','Ближайшая заявка','Your next application')}</span><b className="block break-words">{next.x.name}</b></span><Days due={next.due}/></button>;
  return <button onClick={open} className={`${card} w-full mb-6 p-4 flex flex-wrap items-center justify-between gap-3 text-left hover:border-violet-400 transition`}>
    <span><b className="block">{tr('Scholarships for your future')}</b><span className="text-sm text-slate-500">{d?`${d.items.length} · `:''}{tr('Official scholarships for every age, with links to apply on the official websites.')}</span></span>
    <span className="text-sm font-semibold text-violet-600 dark:text-violet-300">{tr('See all')} →</span></button>;
}

export function Scholarships({age,askAi}){
  const d=useScholarships();
  const [a,setA]=useState(age>=12?String(age):'');
  const [lv,setLv]=useState('all');
  const {apps}=useStudy();
  const [view,setView0]=useState(()=>{try{return localStorage.getItem('sm-sch-view')||'all'}catch(e){return 'all'}});
  const setView=v=>{setView0(v);try{localStorage.setItem('sm-sch-view',v)}catch(e){}};
  const saved=new Set(apps.map(a=>a.k));
  const byAge=(d?d.items:[]).filter(x=>!a||(+a>=x.minAge&&(!x.maxAge||+a<=x.maxAge)));
  const inLv=k=>k==='all'?byAge:byAge.filter(x=>(x.levels||[]).includes(k));
  const list=inLv(lv);
  return <div>
    <div className="mb-6"><h2 className="text-2xl sm:text-3xl">{tr('Scholarships')}</h2><p className="text-slate-500 mt-1">{tr('Official scholarships for every age, with links to apply on the official websites.')}</p></div>
    <div className="flex gap-2 mb-5">{[['all',L('Grantlar','Гранты','Grants')],['mine',L('Arizalarim','Мои заявки','My applications')+` (${apps.length})`]].map(([k,l])=><button key={k} aria-pressed={view===k} onClick={()=>setView(k)} className={btn+(view===k?' text-white bg-violet-600':' border border-slate-200 dark:border-white/10')}>{l}</button>)}</div>
    {view==='mine'?<MyApps list={d?.items} browse={()=>setView('all')}/>:<>
    <ol className={`${card} p-4 mb-4 text-sm space-y-1 list-decimal list-inside`}><li>{tr('Pick your level and type your age.')}</li><li>{tr('Read what is covered and check the deadline.')}</li><li>{tr('Press the button and register on the official website.')}</li></ol>
    <div role="tablist" className="inline-flex p-1 mb-4 rounded-2xl bg-slate-200/70 dark:bg-white/10 max-w-full overflow-x-auto">{LEVELS.map(([k,l])=><button key={k} role="tab" aria-selected={lv===k} onClick={()=>setLv(k)} className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold ${lv===k?'bg-white dark:bg-slate-800 shadow text-violet-600 dark:text-violet-300':'text-slate-500 dark:text-slate-400'}`}>{tr(l)} <span className="text-xs opacity-60">{inLv(k).length}</span></button>)}</div>
    <div className="flex flex-wrap items-center gap-3 mb-5">
      <label className="text-sm flex items-center gap-2">{tr('My age')}<input type="number" min="10" max="60" value={a} onChange={e=>setA(e.target.value)} placeholder={tr('All ages')} className="w-28 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 px-3 py-2 text-sm"/></label>
      <button onClick={askAi} className={btn+' border border-slate-200 dark:border-white/10'}>{tr('Ask the AI assistant')}</button>
      {d&&d.updated&&<span className="text-xs text-slate-500">{tr('Updated')}: {d.updated}</span>}
    </div>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{list.map(x=><div key={x.id} className={`${card} p-5 flex flex-col`}>
      <p className="text-xs text-slate-500">{x.country} · {(x.levels||[]).map(k=>tr((LEVELS.find(l=>l[0]===k)||[k,k])[1])).join(', ')}</p><h3 className="font-semibold mt-1">{x.name}</h3>
      <p className="text-sm mt-2 text-slate-600 dark:text-slate-300">{loc(x,'cover')}</p>
      <p className="text-xs mt-2"><b>{tr('Age')}:</b> {ages(x)}</p>
      <p className="text-xs mt-1"><b>{tr('Deadline')}:</b> {loc(x,'deadline')}</p>
      <button aria-pressed={saved.has(x.id)} onClick={()=>saved.has(x.id)?setView('mine'):saveApp(x.id,{info:snapshot(x)})} className={btn+' mt-auto !mt-4 w-full border '+(saved.has(x.id)?'border-emerald-500 text-emerald-700 dark:text-emerald-300':'border-slate-200 dark:border-white/15 hover:border-violet-400')}>{saved.has(x.id)?'✓ '+L('Arizalarimda','В моих заявках','In my applications'):'+ '+L('Arizalarimga qo‘shish','В мои заявки','Add to my applications')}</button>
      <a href={x.url} target="_blank" rel="noopener noreferrer" className={btn+' w-full mt-2 text-white bg-violet-600 hover:bg-violet-700'}>{tr('Apply on the official site')}</a></div>)}</div>
    {d&&!list.length&&<p className="text-center text-slate-500 py-10">{tr('No scholarships listed for this choice yet.')}</p>}
    </>}
  </div>;
}
