// @ts-nocheck
// Mistakes notebook: wrong answers from every test come back until they are answered right twice in a row.
import React, { useState } from 'react';
import { LANG } from './i18n';
import { useStudy, recordAnswers, removeMistake, MASTERED } from './study';

const L = (uz, ru, en) => (LANG === 'ru' ? ru : LANG === 'en' ? en : uz);
const card = 'rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const B = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-px active:scale-[.97] disabled:opacity-40 ';
const prim = B + 'text-white bg-violet-600 hover:bg-violet-700';
const line = B + 'border border-slate-200 dark:border-white/15 hover:border-violet-400';

// the options are mixed again each time, so the letter cannot be memorised
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function Round({ items, onExit }) {
  const [qs] = useState(() => items.map((m) => ({ ...m, order: shuffle(m.opts.map((_, i) => i)) })));
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [right, setRight] = useState(0);
  if (i >= qs.length) return <div className={`${card} p-6 max-w-xl text-center`}>
    <p className="text-sm text-slate-500">{L('Natija', 'Результат', 'Result')}</p><p className="font-display text-4xl mt-1">{right}/{qs.length}</p>
    <p className="text-sm text-slate-500 mt-2">{L(`Savol ${MASTERED} marta ketma-ket to‘g‘ri yechilsa, daftardan chiqadi.`, `Вопрос уходит из тетради после ${MASTERED} верных ответов подряд.`, `A question leaves the notebook after ${MASTERED} right answers in a row.`)}</p>
    <button className={prim + ' mt-5'} onClick={onExit}>{L('Daftarga qaytish', 'К тетради', 'Back to the notebook')}</button></div>;
  const q = qs[i];
  const choose = (j) => { if (pick !== null) return; setPick(j); if (j === q.ans) setRight((n) => n + 1); recordAnswers([[q, j]], q.src, q.p); };
  return <div className="max-w-3xl">
    <div className="flex items-center justify-between mb-3"><button className={line + ' !py-2'} onClick={onExit}>← {L('Chiqish', 'Выйти', 'Exit')}</button><span className="text-sm text-slate-500 tabular-nums">{i + 1} / {qs.length}</span></div>
    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10 mb-4 overflow-hidden"><div className="h-full bg-violet-600 transition-all" style={{ width: `${((i + (pick !== null ? 1 : 0)) / qs.length) * 100}%` }} /></div>
    <p className="text-xs text-slate-500 mb-2">{q.src}</p>
    {q.p && <div className={`${card} p-4 mb-4 text-sm whitespace-pre-line leading-relaxed max-h-72 overflow-y-auto`}>{q.p}</div>}
    <div className={`${card} p-5`}>
      <p className="font-medium mb-3 whitespace-pre-line">{q.q}</p>
      <div className="space-y-2">{q.order.map((j, n) => {
        const cls = pick === null ? 'border-slate-200 dark:border-white/10 hover:border-violet-400' : j === q.ans ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : j === pick ? 'border-red-400 bg-red-50 dark:bg-red-500/10' : 'border-slate-200 dark:border-white/10 opacity-60';
        return <button key={j} disabled={pick !== null} onClick={() => choose(j)} className={`w-full flex gap-3 text-left rounded-xl border p-3 text-sm ${cls}`}><b>{'ABCD'[n]}.</b><span className="break-words min-w-0">{q.opts[j]}</span></button>;
      })}</div>
      <div aria-live="polite">{pick !== null && <div className={`mt-3 rounded-lg p-3 text-sm ${pick === q.ans ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200' : 'bg-slate-100 dark:bg-white/5'}`}>
        <b>{pick === q.ans ? L('To‘g‘ri!', 'Верно!', 'Correct!') : L('Noto‘g‘ri. To‘g‘ri javob yashil rangda.', 'Неверно. Верный ответ выделен зелёным.', 'Not quite. The right answer is in green.')}</b>{q.ex && <p className="mt-1">{q.ex}</p>}</div>}</div>
    </div>
    {pick !== null && <button autoFocus className={prim + ' mt-4'} onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < qs.length ? L('Keyingi savol', 'Следующий вопрос', 'Next question') : L('Natijani ko‘rish', 'Показать результат', 'See the result')} →</button>}
  </div>;
}

export function Mistakes() {
  const { mistakes } = useStudy();
  const [round, setRound] = useState(null), [src, setSrc] = useState('all'), [shown, setShown] = useState(20), [open, setOpen] = useState(null);
  const srcs = [...new Set(mistakes.map((m) => m.src))];
  const cur = srcs.includes(src) ? src : 'all';
  const list = mistakes.filter((m) => cur === 'all' || m.src === cur).sort((a, b) => b.n - a.n || b.ts - a.ts);
  if (round) return <Round items={round} onExit={() => setRound(null)} />;
  return <div>
    <div className="mb-5"><h2 className="text-2xl sm:text-3xl">{L('Xatolar daftari', 'Тетрадь ошибок', 'Mistakes notebook')}</h2>
      <p className="text-slate-500 mt-1">{L('Testlarda xato qilgan savollaringiz shu yerda yig‘iladi.', 'Здесь собираются вопросы, в которых вы ошиблись.', 'Questions you got wrong in tests are collected here.')}</p></div>
    {!mistakes.length ? <div className={`${card} p-8 text-center`}><p className="font-semibold">{L('Daftar hozircha bo‘sh', 'Тетрадь пока пуста', 'The notebook is empty')}</p>
      <p className="text-sm text-slate-500 mt-1">{L('Biror test yeching. Xato javoblar o‘zi shu yerga tushadi.', 'Пройдите любой тест, ошибки появятся здесь сами.', 'Take any test and wrong answers will appear here.')}</p></div> : <>
      <div className={`${card} p-5 flex flex-wrap items-center justify-between gap-4`}>
        <div><p className="font-display text-3xl tabular-nums">{list.length}</p><p className="text-sm text-slate-500">{L('takrorlanadigan savol', 'вопросов на повторение', 'questions to review')}</p></div>
        <button className={prim} onClick={() => setRound(shuffle(list.slice(0, 30)).slice(0, 10))}>{L('Qayta yechish', 'Решить заново', 'Practise again')} ({Math.min(10, list.length)})</button>
      </div>
      {srcs.length > 1 && <label className="flex items-center gap-2 text-sm mt-4">{L('Bo‘lim', 'Раздел', 'Section')}
        <select value={cur} onChange={(e) => { setSrc(e.target.value); setShown(20); }} className="min-w-0 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 px-3 py-2 text-sm">
          <option value="all">{L('Hammasi', 'Все', 'All')} ({mistakes.length})</option>{srcs.map((s) => <option key={s} value={s}>{s} ({mistakes.filter((m) => m.src === s).length})</option>)}</select></label>}
      <ul className={`${card} mt-4 divide-y divide-slate-100 dark:divide-white/5`}>{list.slice(0, shown).map((m) => <li key={m.k} className="p-4">
        <p className="text-sm font-medium whitespace-pre-line break-words">{m.q}</p>
        <p className="text-xs text-slate-500 mt-1">{m.src} · {L(`${m.n} marta xato`, `ошибок: ${m.n}`, `wrong ${m.n}×`)}{m.ok ? ` · ${L('to‘g‘ri', 'верно', 'right')} ${m.ok}/${MASTERED}` : ''}</p>
        {open === m.k && <div className="text-sm mt-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 p-3"><b>{m.opts[m.ans]}</b>{m.ex && <p className="mt-1">{m.ex}</p>}</div>}
        <div className="flex gap-4 mt-2 text-xs font-semibold"><button className="py-1 text-violet-600 dark:text-violet-300" aria-expanded={open === m.k} onClick={() => setOpen(open === m.k ? null : m.k)}>{open === m.k ? L('Javobni yashirish', 'Скрыть ответ', 'Hide answer') : L('Javobni ko‘rish', 'Показать ответ', 'Show answer')}</button>
          <button className="py-1 text-slate-500 hover:text-red-600" onClick={() => removeMistake(m.k)}>{L('O‘chirish', 'Удалить', 'Remove')}</button></div></li>)}</ul>
      {list.length > shown && <button className={line + ' mt-4'} onClick={() => setShown(shown + 20)}>{L('Yana ko‘rsatish', 'Показать ещё', 'Show more')}</button>}
    </>}
  </div>;
}
