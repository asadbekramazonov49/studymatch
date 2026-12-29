// @ts-nocheck
// "My applications": saved grants with a document checklist and the days left to each deadline.
import React, { useState } from 'react';
import { LANG } from './i18n';
import { useStudy, saveApp, removeApp } from './study';

export const L = (uz, ru, en) => (LANG === 'ru' ? ru : LANG === 'en' ? en : uz);
const card = 'rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const B = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-px active:scale-[.97] disabled:opacity-40 ';
const line = B + 'border border-slate-200 dark:border-white/15 hover:border-violet-400';
const field = 'rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm min-w-0';
const loc = (x, k) => x[k + '_' + LANG] || x[k];

const DOCS = {
  passport: () => L('Pasport (yoki ID karta)', 'Паспорт (или ID-карта)', 'Passport (or ID card)'),
  grades: () => L('Baholar: attestat yoki transkript (tarjimasi bilan)', 'Оценки: аттестат или транскрипт (с переводом)', 'Grades: certificate or transcript (translated)'),
  english: () => L('Til sertifikati (IELTS, TOEFL va h.k.)', 'Языковой сертификат (IELTS, TOEFL и т. п.)', 'Language certificate (IELTS, TOEFL, etc.)'),
  essay: () => L('Motivatsion esse', 'Мотивационное эссе', 'Motivation essay'),
  letters: () => L('Tavsiyanomalar', 'Рекомендательные письма', 'Recommendation letters'),
  cv: () => L('CV yoki yutuqlar ro‘yxati', 'CV или список достижений', 'CV or list of achievements'),
  money: () => L('Oila daromadi hujjatlari (moliyaviy yordam so‘ralsa)', 'Документы о доходе семьи (если просите помощь)', 'Family income documents (if asking for aid)'),
  form: () => L('Onlayn ariza to‘ldirildi', 'Онлайн-заявка заполнена', 'Online application form filled in'),
};
const docsFor = (x) => { const lv = x.levels || []; return ['passport', 'grades', 'english', 'essay', 'letters', 'cv', ...(lv.includes('bachelor') || lv.includes('summer') ? ['money'] : []), 'form']; };

// whole days from today to a YYYY-MM-DD date
export const daysLeft = (due) => { if (!due) return null; const [y, m, d] = due.split('-').map(Number); const n = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };

// the live list wins over what was saved with the application (deadlines move)
export const merge = (app, list) => { const live = (list || []).find((x) => x.id === app.k); const x = live || app.info || { id: app.k, name: '?' }; return { ...app, x, live: !!live, due: app.myDue || x.due || null }; };
export const snapshot = (x) => Object.fromEntries(['id', 'name', 'url', 'due', 'deadline', 'deadline_uz', 'deadline_ru', 'levels', 'country'].filter((k) => x[k] != null).map((k) => [k, x[k]]));

export function Days({ due, sent }) {
  const n = daysLeft(due);
  if (sent) return <span className="shrink-0 rounded-full px-3 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">✓ {L('Topshirildi', 'Подано', 'Submitted')}</span>;
  if (n == null) return <span className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">{L('Sana aniq emas', 'Дата не указана', 'No date yet')}</span>;
  const tone = n < 0 ? 'bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-400' : n <= 7 ? 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300' : n <= 30 ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200' : 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200';
  return <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold tabular-nums ${tone}`}>{n < 0 ? L('Muddati o‘tgan', 'Срок прошёл', 'Closed') : n === 0 ? L('Bugun oxirgi kun', 'Последний день', 'Last day today') : L(`${n} kun qoldi`, `Осталось дней: ${n}`, `${n} day${n === 1 ? '' : 's'} left`)}</span>;
}

function App1({ a }) {
  const [open, setOpen] = useState(false), [sure, setSure] = useState(false), [doc, setDoc] = useState('');
  const x = a.x, base = docsFor(x).filter((k) => !(a.hidden || []).includes(k));
  const rows = [...base.map((k) => [k, DOCS[k]()]), ...(a.extra || []).map((e) => [e.id, e.t])];
  const done = rows.filter(([k]) => a.done?.[k]).length;
  const add = (e) => { e.preventDefault(); const t = doc.trim(); if (!t) return; saveApp(a.k, { extra: [...(a.extra || []), { id: 'x' + Date.now().toString(36), t: t.slice(0, 120) }] }); setDoc(''); };
  const drop = (k) => { if (DOCS[k]) saveApp(a.k, { hidden: [...(a.hidden || []), k] }); else saveApp(a.k, { extra: (a.extra || []).filter((e) => e.id !== k) }); };
  return <li className={`${card} p-5`}>
    <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-semibold min-w-0 flex-1 break-words">{x.name}</h3><Days due={a.due} sent={a.sent} /></div>
    <p className="text-xs text-slate-500 mt-1">{loc(x, 'deadline') || a.due || ''}</p>
    <div className="flex items-center gap-3 mt-3"><div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden"><div className="h-full bg-emerald-500 transition-all" style={{ width: `${rows.length ? (done / rows.length) * 100 : 0}%` }} /></div><span className="text-xs text-slate-500 tabular-nums">{done}/{rows.length}</span></div>
    <button className={line + ' w-full mt-3 !py-2'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? L('Yopish', 'Свернуть', 'Close') : L('Hujjatlar ro‘yxati', 'Список документов', 'Document checklist')}</button>
    {open && <div className="mt-3">
      <p className="text-xs text-slate-500 mb-2">{L('Bu umumiy ro‘yxat. Aniq talablarni rasmiy saytdan tekshiring, keraksizini o‘chiring.', 'Это общий список. Точные требования проверьте на официальном сайте, лишнее удалите.', 'A general list. Check the exact requirements on the official site and remove what you do not need.')}</p>
      <ul className="space-y-1">{rows.map(([k, t]) => <li key={k} className="flex items-start gap-2">
        <label className="flex-1 min-w-0 flex items-start gap-3 py-1.5 text-sm cursor-pointer"><input type="checkbox" className="mt-0.5 w-4 h-4 accent-emerald-600" checked={!!a.done?.[k]} onChange={(e) => saveApp(a.k, { done: { ...a.done, [k]: e.target.checked } })} /><span className={`break-words min-w-0 ${a.done?.[k] ? 'line-through text-slate-400' : ''}`}>{t}</span></label>
        <button aria-label={L('Ro‘yxatdan o‘chirish', 'Убрать из списка', 'Remove from list') + ': ' + t} onClick={() => drop(k)} className="w-8 h-8 shrink-0 rounded-lg text-slate-400 hover:text-red-600">×</button></li>)}</ul>
      <form onSubmit={add} className="flex gap-2 mt-2"><input aria-label={L('Yangi hujjat', 'Новый документ', 'New document')} value={doc} onChange={(e) => setDoc(e.target.value)} placeholder={L('Yana hujjat qo‘shish', 'Добавить документ', 'Add a document')} className={field + ' flex-1'} /><button className={line} disabled={!doc.trim()}>+</button></form>
      <label className="flex flex-wrap items-center gap-2 text-sm mt-3">{L('Mening muddatim', 'Мой срок', 'My deadline')}<input type="date" value={a.myDue || a.due || ''} onChange={(e) => saveApp(a.k, { myDue: e.target.value })} className={field} /></label>
    </div>}
    <div className="flex flex-wrap items-center gap-2 mt-3">
      <button aria-pressed={!!a.sent} onClick={() => saveApp(a.k, { sent: !a.sent })} className={a.sent ? B + 'bg-emerald-600 text-white !py-2' : line + ' !py-2'}>{a.sent ? '✓ ' + L('Topshirdim', 'Подал(а)', 'Submitted') : L('Topshirdim deb belgilash', 'Отметить поданной', 'Mark as submitted')}</button>
      {x.url && <a href={x.url} target="_blank" rel="noopener noreferrer" className={B + 'text-white bg-violet-600 hover:bg-violet-700 !py-2'}>{L('Rasmiy sayt', 'Официальный сайт', 'Official site')} ↗</a>}
      {sure ? <span className="ml-auto flex gap-2"><button className={B + 'bg-red-600 text-white !py-2'} onClick={() => removeApp(a.k)}>{L('Ha, o‘chirish', 'Да, удалить', 'Yes, remove')}</button><button className={line + ' !py-2'} onClick={() => setSure(false)}>{L('Yo‘q', 'Нет', 'No')}</button></span>
        : <button className="ml-auto py-2 text-xs font-semibold text-slate-500 hover:text-red-600" onClick={() => setSure(true)}>{L('Ro‘yxatdan o‘chirish', 'Удалить заявку', 'Remove application')}</button>}
    </div>
  </li>;
}

export function MyApps({ list, browse }) {
  const { apps } = useStudy();
  const [name, setName] = useState(''), [due, setDue] = useState('');
  const rank = (a) => { const n = daysLeft(a.due); return a.sent ? 3e6 : n == null ? 1e6 : n < 0 ? 2e6 : n; };
  const rows = apps.map((a) => merge(a, list)).sort((a, b) => rank(a) - rank(b));
  const add = (e) => { e.preventDefault(); const t = name.trim(); if (!t) return; const id = 'own-' + Date.now().toString(36); saveApp(id, { info: { id, name: t.slice(0, 120), levels: [] }, myDue: due }); setName(''); setDue(''); };
  return <div>
    {rows.length ? <ul className="grid lg:grid-cols-2 gap-4 items-start">{rows.map((a) => <App1 key={a.k} a={a} />)}</ul>
      : <div className={`${card} p-8 text-center`}><p className="font-semibold">{L('Hali ariza saqlanmagan', 'Пока нет сохранённых заявок', 'No saved applications yet')}</p>
        <p className="text-sm text-slate-500 mt-1">{L('Grantlar ro‘yxatida “Arizalarimga qo‘shish” tugmasini bosing.', 'Нажмите «В мои заявки» в списке грантов.', 'Press “Add to my applications” in the grant list.')}</p>
        <button className={B + 'text-white bg-violet-600 mt-4'} onClick={browse}>{L('Grantlarni ko‘rish', 'Смотреть гранты', 'Browse grants')}</button></div>}
    <form onSubmit={add} className={`${card} p-4 mt-5`}><p className="text-sm font-semibold mb-2">{L('Ro‘yxatda yo‘q grantmi? O‘zingiz qo‘shing', 'Нет в списке? Добавьте сами', 'Not in the list? Add your own')}</p>
      <div className="flex flex-wrap gap-2"><input aria-label={L('Nomi', 'Название', 'Name')} value={name} onChange={(e) => setName(e.target.value)} placeholder={L('Grant yoki universitet nomi', 'Название гранта или вуза', 'Grant or university name')} className={field + ' flex-1 basis-48'} />
        <input type="date" aria-label={L('Muddat', 'Срок', 'Deadline')} value={due} onChange={(e) => setDue(e.target.value)} className={field} /><button className={line} disabled={!name.trim()}>{L('Qo‘shish', 'Добавить', 'Add')}</button></div></form>
  </div>;
}
