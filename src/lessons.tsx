// @ts-nocheck
// Video lessons: watch, get a tick, then take a short test on the same topic.
// src/lessons.data.ts holds the list: { cat: [ { yt, title, unit, by, cards:[names of topic cards] } ] }
import React,{useState} from 'react';
import { LANG } from './i18n';
import { Player } from './player';

const L=(uz,ru,en)=>LANG==='ru'?ru:LANG==='en'?en:uz;
const B='inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-px active:translate-y-0 active:scale-[.97] ';
const line=B+'border border-slate-200 dark:border-white/15 shadow-sm hover:border-violet-400';
// section names are stored in Uzbek; lesson titles stay in the language of the video unless the lesson carries its own
const UNITS={"Qadimgi davr": ["Ancient period", "Древний период"], "O‘rta asrlar": ["Middle Ages", "Средние века"], "Temuriylar": ["The Timurids", "Тимуриды"], "Xonliklar davri": ["The khanates", "Период ханств"], "Mustamlaka va Sovet davri": ["Colonial and Soviet era", "Колониальный и советский период"], "Mustaqillik": ["Independence", "Независимость"], "Algebra asoslari": ["Algebra basics", "Основы алгебры"], "Tenglamalar": ["Equations", "Уравнения"], "Tengsizliklar": ["Inequalities", "Неравенства"], "Masalalar": ["Word problems", "Задачи"], "Chiziqli funksiyalar": ["Linear functions", "Линейные функции"], "Fonetika va leksika": ["Phonetics and vocabulary", "Фонетика и лексика"], "Morfologiya": ["Morphology", "Морфология"], "Sintaksis": ["Syntax", "Синтаксис"], "Kirish va hayot kimyosi": ["Introduction and the chemistry of life", "Введение и химия жизни"], "Organik moddalar": ["Organic molecules", "Органические вещества"], "Energiya va fermentlar": ["Energy and enzymes", "Энергия и ферменты"], "Hujayra": ["The cell", "Клетка"], "Membranalar": ["Membranes", "Мембраны"], "Hujayraviy nafas olish": ["Cellular respiration", "Клеточное дыхание"], "Atom va mol": ["Atoms and the mole", "Атомы и моль"], "Reaksiyalar va hisoblar": ["Reactions and calculations", "Реакции и расчёты"], "Atom tuzilishi va davriy jadval": ["Atomic structure and the periodic table", "Строение атома и таблица Менделеева"], "Kimyoviy bog‘lar": ["Chemical bonds", "Химические связи"], "Harakat": ["Motion", "Движение"], "Kuchlar va Nyuton qonunlari": ["Forces and Newton’s laws", "Силы и законы Ньютона"], "Ish va energiya": ["Work and energy", "Работа и энергия"], "Geografiyaga kirish": ["Introduction to geography", "Введение в географию"], "Konstitutsiya": ["The Constitution", "Конституция"], "A1: boshlang‘ich": ["A1: beginner", "A1: начальный"], "A2: o‘tgan zamon": ["A2: past tense", "A2: прошедшее время"], "A2: kelasi zamon va modal fe’llar": ["A2: future and modal verbs", "A2: будущее время и модальные глаголы"], "B1: o‘rta daraja": ["B1: intermediate", "B1: средний уровень"], "B2: grammatika": ["B2: grammar", "B2: грамматика"], "B2 ko‘nikmalar: Reading": ["B2 skills: Reading", "Навыки B2: Reading"], "B2 ko‘nikmalar: Listening": ["B2 skills: Listening", "Навыки B2: Listening"], "B2 ko‘nikmalar: Writing": ["B2 skills: Writing", "Навыки B2: Writing"], "B2 ko‘nikmalar: Speaking": ["B2 skills: Speaking", "Навыки B2: Speaking"], "Boshlang‘ich": ["Beginner", "Начальный уровень"], "O‘zbek tilida tahlil": ["Explained in Uzbek", "Разбор на узбекском"], "Ingliz tilida tahlil": ["Explained in English", "Разбор на английском"]};
const unitName=u=>L(u,UNITS[u]?.[1]||u,UNITS[u]?.[0]||u);
const name=l=>L(l.title,l.ru||l.title,l.en||l.title);
const card='rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const load=()=>{try{return JSON.parse(localStorage.getItem('sm-lessons'))||{}}catch(e){return {}}};

export function Lessons({lessons,sets,Quiz}){
  const [state,setState]=useState(load),[cur,setCur]=useState(null),[quiz,setQuiz]=useState(false),[result,setResult]=useState(null);
  const mark=(yt,patch)=>setState(old=>{const v={...old,[yt]:{...old[yt],...patch}};try{localStorage.setItem('sm-lessons',JSON.stringify(v))}catch(e){}return v});
  const done=lessons.filter(l=>state[l.yt]?.watched).length;
  // a lesson has its own four questions, or borrows the topic cards with the same subject
  const qsOf=l=>l.own?l.own.map(([q,a],j)=>{const opts=l.own.filter((_,k)=>k!==j).map(r=>r[1]),ans=(q.length+j*3)%4;opts.splice(ans,0,a);return {q,opts,ans,ex:`${q} → ${a}`}}):sets.filter(s=>l.cards.includes(s.name)).flatMap(s=>s.qs);
  const open=i=>{setCur(i);setQuiz(false);setResult(null)};

  if(cur!=null&&lessons[cur]){const l=lessons[cur],s=state[l.yt]||{},qs=qsOf(l);
    if(quiz)return <Quiz key={l.yt+(result?'r':'')} review={!!result} init={result||{}} title={name(l)} qs={qs} mins={0} onBack={()=>{setQuiz(false);setResult(null)}}
      onFinish={a=>{const c=qs.filter((q,i)=>a[i]===q.ans).length;mark(l.yt,{score:Math.max(s.score||0,c)});setResult(a)}}/>;
    return <div className="max-w-3xl"><button className={line+' mb-3 !py-2'} onClick={()=>setCur(null)}>← {L('Barcha darslar','Все уроки','All lessons')}</button>
      <p className="text-xs text-slate-500">{unitName(l.unit)} · {cur+1} / {lessons.length}</p><h3 className="font-semibold text-lg mb-3">{name(l)}</h3>
      <Player key={l.yt} id={l.yt} title={name(l)} onEnded={()=>mark(l.yt,{watched:true})}/>
      <p className="text-xs text-slate-500 mt-2">{L('Video muallifi','Автор видео','Video by')}: {l.by} · <a className="underline" href={`https://www.youtube.com/watch?v=${l.yt}`} target="_blank" rel="noopener noreferrer">YouTube</a></p>
      <div className="flex flex-wrap gap-2 mt-4">
        <button aria-pressed={!!s.watched} onClick={()=>mark(l.yt,{watched:!s.watched})} className={s.watched?B+'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm':line}>{s.watched?'✓ '+L('Ko‘rildi','Просмотрено','Watched'):L('Ko‘rdim deb belgilash','Отметить просмотренным','Mark as watched')}</button>
        {qs.length>0&&<button onClick={()=>{mark(l.yt,{watched:true});setQuiz(true)}} className={B+'text-white bg-gradient-to-b from-violet-500 to-violet-600 hover:to-violet-700 shadow-sm shadow-violet-600/30'}>{L('Testni yechish','Пройти тест','Take the test')} ({qs.length})</button>}
        {cur+1<lessons.length&&<button onClick={()=>open(cur+1)} className={line}>{L('Keyingi dars','Следующий урок','Next lesson')} →</button>}
      </div>
      {s.score!=null&&<p className="text-sm mt-3">{L('Eng yaxshi natija','Лучший результат','Best score')}: <b>{s.score}/{qs.length}</b></p>}</div>}

  const units=[...new Set(lessons.map(l=>l.unit))];
  return <div>
    <div className={`${card} p-4 mb-4`}><p className="text-sm font-semibold">{L('Ko‘rilgan darslar','Просмотрено уроков','Lessons watched')}: {done} / {lessons.length}</p><div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-emerald-500 transition-all" style={{width:`${done/lessons.length*100}%`}}/></div></div>
    {lessons.some(l=>l.unit.startsWith('B2'))&&<div className={`${card} p-4 mb-4 text-sm`}><p className="font-semibold mb-1">{L('B2 ga yetish rejasi','План до B2','Plan to reach B2')}</p><ul className="list-disc pl-5 space-y-1">
      <li>{L('Kuniga 1–2 ta dars ko‘ring va testini kamida 3/4 ga yeching.','1–2 урока в день, тест минимум на 3/4.','1–2 lessons a day, at least 3/4 on each test.')}</li>
      <li>{L('Har kuni 30 daqiqa inglizcha tinglang va o‘qing.','Каждый день 30 минут аудирования и чтения.','30 minutes of listening and reading every day.')}</li>
      <li>{L('Haftada 2 ta insho yozing va 3 marta gapirishni mashq qiling (o‘qish sherigi bilan).','2 эссе и 3 разговорные практики в неделю (с партнёром).','2 essays and 3 speaking sessions a week (with a study partner).')}</li></ul>
      <p className="text-slate-500 mt-2">{L('Videolarning o‘zi B2 ni kafolatlamaydi: natija mashqqa bog‘liq. Ko‘nikma darslari IELTS formatida.','Одни видео не гарантируют B2: нужна практика. Уроки навыков в формате IELTS.','Videos alone do not guarantee B2: practice matters. The skills lessons use the IELTS format.')}</p></div>}
    {units.map(u=><section key={u} className="mb-5"><h3 className="font-semibold mb-2">{unitName(u)}</h3><ol className={`${card} divide-y divide-slate-100 dark:divide-white/5`}>
      {lessons.map((l,i)=>{if(l.unit!==u)return null;const s=state[l.yt]||{};return <li key={l.yt}><button onClick={()=>open(i)} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-white/5">
        <span aria-label={s.watched?L('Ko‘rildi','Просмотрено','Watched'):''} className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-xs font-bold ${s.watched?'bg-emerald-600 text-white':'border border-slate-300 dark:border-white/20 text-slate-500'}`}>{s.watched?'✓':i+1}</span>
        <span className="flex-1 min-w-0"><span className="block text-sm font-medium">{name(l)}</span><span className="block text-xs text-slate-500">{l.by}{s.score!=null?` · ${L('Test','Тест','Test')}: ${s.score}/${qsOf(l).length}`:''}</span></span><span aria-hidden="true">▶</span></button></li>})}
    </ol></section>)}
  </div>;
}
