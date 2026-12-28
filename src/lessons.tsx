// @ts-nocheck
// Video lessons: watch, get a tick, then take a short test on the same topic.
// src/lessons.data.ts holds the list: { cat: [ { yt, title, unit, by, cards:[names of topic cards] } ] }
import React,{useState} from 'react';
import { LANG } from './i18n';

const L=(uz,ru,en)=>LANG==='ru'?ru:LANG==='en'?en:uz;
const card='rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const load=()=>{try{return JSON.parse(localStorage.getItem('sm-lessons'))||{}}catch(e){return {}}};

export function Lessons({lessons,sets,Quiz}){
  const [state,setState]=useState(load),[cur,setCur]=useState(null),[quiz,setQuiz]=useState(false),[result,setResult]=useState(null);
  const mark=(yt,patch)=>{const v={...state,[yt]:{...state[yt],...patch}};setState(v);try{localStorage.setItem('sm-lessons',JSON.stringify(v))}catch(e){}};
  const done=lessons.filter(l=>state[l.yt]?.watched).length;
  // a lesson has its own four questions, or borrows the topic cards with the same subject
  const qsOf=l=>l.own?l.own.map(([q,a],j)=>{const opts=l.own.filter((_,k)=>k!==j).map(r=>r[1]),ans=(q.length+j*3)%4;opts.splice(ans,0,a);return {q,opts,ans,ex:`${q} → ${a}`}}):sets.filter(s=>l.cards.includes(s.name)).flatMap(s=>s.qs);
  const open=i=>{setCur(i);setQuiz(false);setResult(null)};

  if(cur!=null&&lessons[cur]){const l=lessons[cur],s=state[l.yt]||{},qs=qsOf(l);
    if(quiz)return <Quiz key={l.yt+(result?'r':'')} review={!!result} init={result||{}} title={l.title} qs={qs} mins={0} onBack={()=>{setQuiz(false);setResult(null)}}
      onFinish={a=>{const c=qs.filter((q,i)=>a[i]===q.ans).length;mark(l.yt,{score:Math.max(s.score||0,c)});setResult(a)}}/>;
    return <div className="max-w-3xl"><button className="text-sm font-semibold text-violet-600 dark:text-violet-300 mb-3" onClick={()=>setCur(null)}>← {L('Barcha darslar','Все уроки','All lessons')}</button>
      <p className="text-xs text-slate-500">{l.unit} · {cur+1} / {lessons.length}</p><h3 className="font-semibold text-lg mb-3">{l.title}</h3>
      <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{aspectRatio:'16/9'}}><iframe key={l.yt} className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${l.yt}?rel=0`} title={l.title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
      <p className="text-xs text-slate-500 mt-2">{L('Video muallifi','Автор видео','Video by')}: {l.by} · <a className="underline" href={`https://www.youtube.com/watch?v=${l.yt}`} target="_blank" rel="noopener noreferrer">YouTube</a></p>
      <div className="flex flex-wrap gap-2 mt-4">
        <button aria-pressed={!!s.watched} onClick={()=>mark(l.yt,{watched:!s.watched})} className={`rounded-xl px-4 py-2.5 text-sm font-semibold border ${s.watched?'bg-emerald-600 border-emerald-600 text-white':'border-slate-200 dark:border-white/10 hover:border-emerald-500'}`}>{s.watched?'✓ '+L('Ko‘rildi','Просмотрено','Watched'):L('Ko‘rdim deb belgilash','Отметить просмотренным','Mark as watched')}</button>
        {qs.length>0&&<button onClick={()=>{mark(l.yt,{watched:true});setQuiz(true)}} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700">{L('Testni yechish','Пройти тест','Take the test')} ({qs.length})</button>}
        {cur+1<lessons.length&&<button onClick={()=>open(cur+1)} className="rounded-xl px-4 py-2.5 text-sm font-semibold border border-slate-200 dark:border-white/10">{L('Keyingi dars','Следующий урок','Next lesson')} →</button>}
      </div>
      {s.score!=null&&<p className="text-sm mt-3">{L('Eng yaxshi natija','Лучший результат','Best score')}: <b>{s.score}/{qs.length}</b></p>}</div>}

  const units=[...new Set(lessons.map(l=>l.unit))];
  return <div>
    <div className={`${card} p-4 mb-4`}><p className="text-sm font-semibold">{L('Ko‘rilgan darslar','Просмотрено уроков','Lessons watched')}: {done} / {lessons.length}</p><div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-emerald-500 transition-all" style={{width:`${done/lessons.length*100}%`}}/></div></div>
    {units.map(u=><section key={u} className="mb-5"><h3 className="font-semibold mb-2">{u}</h3><ol className={`${card} divide-y divide-slate-100 dark:divide-white/5`}>
      {lessons.map((l,i)=>{if(l.unit!==u)return null;const s=state[l.yt]||{};return <li key={l.yt}><button onClick={()=>open(i)} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-white/5">
        <span aria-label={s.watched?L('Ko‘rildi','Просмотрено','Watched'):''} className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-xs font-bold ${s.watched?'bg-emerald-600 text-white':'border border-slate-300 dark:border-white/20 text-slate-500'}`}>{s.watched?'✓':i+1}</span>
        <span className="flex-1 min-w-0"><span className="block text-sm font-medium">{l.title}</span><span className="block text-xs text-slate-500">{l.by}{s.score!=null?` · ${L('Test','Тест','Test')}: ${s.score}/${qsOf(l).length}`:''}</span></span><span aria-hidden="true">▶</span></button></li>})}
    </ol></section>)}
  </div>;
}
