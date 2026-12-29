// @ts-nocheck
// Private study data: saved applications and the mistakes notebook.
// Kept in this browser and, once signed in, in the user's own private docs (data/users/<id>),
// so it follows them to other devices. Every item carries `ts`; the newer copy wins, deletions stay as {del:1}.
import { useEffect, useState } from 'react';

const KINDS = ['apps', 'mistakes'];
let uid = 'local', db = null, ready = false;
let data = { apps: {}, mistakes: {} };
const subs = new Set();
const key = () => 'sm-study-' + uid;
const load = () => { try { const v = JSON.parse(localStorage.getItem(key()) || '{}'); return { apps: v.apps || {}, mistakes: v.mistakes || {} }; } catch (e) { return { apps: {}, mistakes: {} }; } };
data = load();
const emit = () => { try { localStorage.setItem(key(), JSON.stringify(data)); } catch (e) {} subs.forEach((f) => f()); };
const push = (kind) => { if (db && ready) db.collection('data/users/' + uid).doc(kind).set({ map: data[kind], ts: Date.now() }).catch(() => {}); };

export function initStudy(id) { if (id === uid) return; uid = id; db = null; ready = false; data = load(); subs.forEach((f) => f()); }

// Called with every snapshot of the private collection. Nothing is written to the server before the first one.
export function syncStudy(d, docs) {
  db = d; ready = true;
  let changed = false;
  for (const kind of KINDS) {
    const remote = (docs.find((x) => x.id === kind) || {}).map || {};
    const local = data[kind], merged = { ...local };
    let ahead = false;
    for (const k in remote) if (!merged[k] || remote[k].ts > merged[k].ts) { merged[k] = remote[k]; changed = true; }
    for (const k in local) if (!remote[k] || local[k].ts > remote[k].ts) ahead = true;
    data = { ...data, [kind]: merged };
    if (ahead) push(kind);
  }
  if (changed) emit();
}

function set(kind, k, value) { data = { ...data, [kind]: { ...data[kind], [k]: { ...value, ts: Date.now() } } }; }
const commit = (kind) => { emit(); push(kind); };
const alive = (m) => Object.entries(m).filter(([, v]) => !v.del).map(([k, v]) => ({ ...v, k }));

export function useStudy() {
  const [, n] = useState(0);
  useEffect(() => { const f = () => n((x) => x + 1); subs.add(f); f(); return () => { subs.delete(f); }; }, []);
  return { apps: alive(data.apps), mistakes: alive(data.mistakes) };
}

// ---- applications ----
export const appOf = (id) => (data.apps[id] && !data.apps[id].del ? data.apps[id] : null);
export function saveApp(id, patch) { set('apps', id, { ...(appOf(id) || { done: {}, extra: [], sent: false }), ...patch }); commit('apps'); }
export function removeApp(id) { set('apps', id, { del: 1 }); commit('apps'); }

// ---- mistakes ----
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 'm' + h.toString(36) + s.length.toString(36); };
const keyOf = (q) => hash(q.q + '|' + q.opts[q.ans] + '|' + (q.p || ''));
const LIMIT = 200;
export const MASTERED = 2; // right answers in a row before a question leaves the notebook

// picks: [[question, chosenIndex]]. Unanswered questions are ignored.
export function recordAnswers(picks, src, passage) {
  let added = 0, changed = false;
  for (const [q, a] of picks) {
    if (!q || !q.opts || a === undefined || a === null || a < 0) continue;
    const item = passage ? { ...q, p: passage.slice(0, 4000) } : q;
    const k = keyOf(item), old = data.mistakes[k] && !data.mistakes[k].del ? data.mistakes[k] : null;
    if (a !== q.ans) {
      if (!old) added++;
      set('mistakes', k, { q: q.q, opts: q.opts, ans: q.ans, ex: q.ex || '', p: item.p || '', src: old ? old.src : src, n: (old ? old.n : 0) + 1, ok: 0 });
      changed = true;
    } else if (old) {
      if (old.ok + 1 >= MASTERED) set('mistakes', k, { del: 1 }); else set('mistakes', k, { ...old, ok: old.ok + 1 });
      changed = true;
    }
  }
  if (!changed) return 0;
  const live = alive(data.mistakes).sort((a, b) => b.ts - a.ts);
  live.slice(LIMIT).forEach((x) => set('mistakes', x.k, { del: 1 }));
  commit('mistakes');
  return added;
}
export function removeMistake(k) { set('mistakes', k, { del: 1 }); commit('mistakes'); }
