// @ts-nocheck
import { createClient } from '@supabase/supabase-js';

// The project's public URL and anon key. Both are safe to ship in the page: every table is guarded by
// row-level security. Built-in so the live site always talks to Supabase, even if the GitHub secrets are missing.
const SB_URL = 'https://ybafvdjmvojoftdyakue.supabase.co';
const SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InliYWZ2ZGptdm9qb2Z0ZHlha3VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMzM1NDcsImV4cCI6MjExMTcwOTU0N30.KfPcytVl67tbN30MLOYSmLXQq39OI1cXMOSjCbXqrLY';
const URL_ = import.meta.env.VITE_SUPABASE_URL || SB_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || SB_ANON;

function installSupabase() {
  // Stay signed in: keep the session in this browser and refresh it in the background.
  const sb = createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  // Refresh as soon as the tab or installed app comes back, so a long-idle session is renewed before anything asks to sign in.
  try { document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sb.auth.getSession().catch(() => {}); }); } catch (e) {}
  // Each visitor gets an anonymous account that is remembered in the browser.
  const ready = (async () => {
    const { data: { session } } = await sb.auth.getSession();
    if (session) return session.user.id;
    const { data, error } = await sb.auth.signInAnonymously();
    // Anonymous sign-ins may be turned off in Supabase (Authentication -> Sign In / Providers).
    // Then visitors browse signed out until they sign in with email; the app must not crash.
    if (error) { console.warn('Anonymous sign-in is off:', error.message); return null; }
    return data.user.id;
  })();
  const check = (r) => { if (r.error) throw r.error; return r; };

  function col(path) {
    return {
      onSnapshot(cb) {
        const rows = new Map();
        let ch;
        const emit = () => cb({ docs: [...rows.entries()].map(([id, v]) => ({ id, data: () => v })) });
        (async () => {
          await ready;
          const { data } = await sb.from('docs').select('id,data').eq('collection', path);
          (data || []).forEach((r) => rows.set(r.id, r.data));
          emit();
          ch = sb.channel('c:' + path + ':' + Math.random().toString(36).slice(2))
            .on('postgres_changes', { event: '*', schema: 'public', table: 'docs', filter: 'collection=eq.' + path }, (p) => {
              if (p.eventType === 'DELETE') {
                if (p.old.collection && p.old.collection !== path) return;
                rows.delete(p.old.id);
              } else rows.set(p.new.id, p.new.data);
              emit();
            })
            .subscribe();
        })();
        return () => { if (ch) sb.removeChannel(ch); };
      },
      async add(v) {
        await ready;
        const id = crypto.randomUUID();
        check(await sb.from('docs').insert({ collection: path, id, data: v }));
        return { id };
      },
      doc(id) {
        return {
          async set(v) { await ready; check(await sb.from('docs').upsert({ collection: path, id, data: v }, { onConflict: 'collection,id' })); },
          // update() changes an existing row only (used by the receiver of a request or booking).
          async update(v) {
            await ready;
            const r = check(await sb.from('docs').update({ data: v }).eq('collection', path).eq('id', id).select('id'));
            if (!r.data || !r.data.length) throw new Error('not updated');
          },
          async delete() { await ready; check(await sb.from('docs').delete().eq('collection', path).eq('id', id)); },
        };
      },
    };
  }


  // Real-time signalling (used for calls): broadcast on per-user channels.
  const chans = {};
  function getCh(name) {
    if (!chans[name]) {
      const c = sb.channel(name);
      chans[name] = { c, ready: new Promise((res) => c.subscribe((st) => { if (st === 'SUBSCRIBED') res(); })) };
    }
    return chans[name];
  }
  const rt = {
    subscribe(name, handler) {
      const c = sb.channel(name);
      c.on('broadcast', { event: 'sig' }, (m) => handler(m.payload)).subscribe();
      return () => sb.removeChannel(c);
    },
    async send(name, payload) {
      const x = getCh(name);
      await x.ready;
      await x.c.send({ type: 'broadcast', event: 'sig', payload });
    },
  };
  const auth = {
    async user() { const { data: { session } } = await sb.auth.getSession(); const u = session && session.user; return u ? { id: u.id, email: u.email || '', anon: !!u.is_anonymous, name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || '' } : null; },
    // Which sign-in methods are switched on in Supabase, so the page only offers ones that work.
    async providers() { try { const r = await fetch(URL_ + '/auth/v1/settings', { headers: { apikey: KEY } }); const d = await r.json(); return d.external || {}; } catch (e) { return null; } },
    async google() { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); if (error) throw error; },
    async signUp(email, password) { const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }); if (error) throw error; return { needsConfirm: !data.session }; },
    async signIn(email, password) { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; },
    async magic(email) { const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } }); if (error) throw error; },
    async signOut() { await sb.auth.signOut(); },
    // Tells the page when the user signs in or out (also in another tab), so it never shows a stale sign-in screen.
    onChange(cb) { const { data } = sb.auth.onAuthStateChange((ev, session) => { if (ev === 'INITIAL_SESSION' || ev === 'TOKEN_REFRESHED') return; const u = session && session.user; cb(u ? { id: u.id, email: u.email || '', anon: !!u.is_anonymous, name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || '' } : null, ev); }); return () => data.subscription.unsubscribe(); },
  };
  const admin = {
    async signIn(email, password) { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; },
    async signOut() { await sb.auth.signOut(); },
    async isAdmin() { await ready; const { data, error } = await sb.rpc('is_admin'); return !error && data === true; },
    async ban(target) { check(await sb.rpc('ban_user', { target })); },
    async unban(target) { check(await sb.rpc('unban_user', { target })); },
    async bans() { const r = check(await sb.rpc('list_bans')); return r.data || []; },
  };

  // Tokens are counted and checked by the database (see supabase-tokens.sql).
  const rpc = async (fn, args) => { await ready; return check(await sb.rpc(fn, args)).data; };
  const tokens = {
    balance: () => rpc('token_balance'),
    start: (kind, ref) => rpc('token_start', { p_kind: kind, p_ref: ref || '' }),
    word: (w) => rpc('token_earn_word', { p_word: w }),
    quiz: (id, answers, note) => rpc('token_finish_quiz', { p_id: id, p_answers: answers, p_note: note || '' }),
    mock: (id, note) => rpc('token_finish_mock', { p_id: id, p_note: note || '' }),
    focus: (min) => rpc('token_finish_focus', { p_minutes: min }),
    buy: (item) => rpc('token_buy', { p_item: item }),
  };

  // AI study assistant: the Supabase Edge Function "ai-tutor" holds the Anthropic key and streams the answer.
  const ai = {
    left: async () => { try { const r = await sb.rpc('ai_left', { p_limit: 100 }); return r.error ? null : r.data; } catch (e) { return null; } },
    async chat(messages, profile, onText, signal) {
      const { data: { session } } = await sb.auth.getSession();
      if (!session) throw Object.assign(new Error('sign_in'), { code: 'sign_in' });
      const r = await fetch(URL_ + '/functions/v1/ai-tutor', {
        method: 'POST', signal,
        headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + session.access_token },
        body: JSON.stringify({ messages, profile }),
      });
      if (!r.ok || !r.body) { let code = 'error'; try { code = (await r.json()).error || code; } catch (e) {} if (r.status === 404) code = 'not_deployed'; throw Object.assign(new Error(code), { code }); }
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', end = null;
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n\n')) >= 0) {
          const line = buf.slice(0, i); buf = buf.slice(i + 2);
          if (!line.startsWith('data: ')) continue;
          let ev; try { ev = JSON.parse(line.slice(6)); } catch (e) { continue; }
          if (ev.t) onText(ev.t);
          else if (ev.error) throw Object.assign(new Error(ev.error), { code: ev.error });
          else if (ev.done || ev.refusal) end = { ...(end || {}), ...ev };
        }
      }
      return end || {};
    },
  };

  window.smApi = {
    use: async (n) => {
      if (n === 'tokens') return tokens;
      if (n === 'ai') return ai;
      if (n === 'auth') return auth;
      if (n === 'admin') return admin;
      if (n === 'rt') return rt;
      if (n === 'user') return { id: () => ready };
      if (n === 'db') return { collection: col };
      if (n === 'assets') return {
        upload: async (blob) => {
          const uid = await ready;
          const name = `${uid}/${Date.now()}-${(blob.name || 'file').replace(/[^\w.\-]+/g, '_')}`;
          check(await sb.storage.from('uploads').upload(name, blob, { contentType: blob.type || 'application/octet-stream' }));
          return { url: sb.storage.from('uploads').getPublicUrl(name).data.publicUrl };
        },
      };
      if (n === 'downloads') return {
        save: async (o) => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(o.data instanceof Blob ? o.data : new Blob([o.data]));
          a.download = o.filename;
          document.body.appendChild(a); a.click(); a.remove();
        },
      };
      return null;
    },
  };
}

// ---- Fallback demo mode (no Supabase keys): data stays in this browser ----
function installLocal(force?){if((window as any).smApi&&!force)return;
var K='sm:',subs={};
function load(p){try{return JSON.parse(localStorage.getItem(K+p)||'{}')}catch(e){return{}}}
function save(p,d){try{localStorage.setItem(K+p,JSON.stringify(d))}catch(e){throw new Error('browser storage is full')}(subs[p]||[]).forEach(function(f){f()})}
function col(p){return{
 onSnapshot:function(cb){var f=function(){var d=load(p);cb({docs:Object.keys(d).map(function(id){return{id:id,data:function(){return d[id]}}})})};(subs[p]=subs[p]||[]).push(f);f();return function(){subs[p]=subs[p].filter(function(x){return x!==f})}},
 add:async function(v){var d=load(p),id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);d[id]=v;save(p,d);demoReact(p,id,v);return{id:id}},
 doc:function(id){return{set:async function(v){var d=load(p);d[id]=v;save(p,d)},update:async function(v){var d=load(p);if(!d[id])throw new Error('not updated');d[id]=v;save(p,d)},delete:async function(){var d=load(p);delete d[id];save(p,d)}}}}}

// Demo build only: a few sample students who accept requests and answer messages, so every feature can be tried alone.
if(force){(window as any).__SM_DEMO=true;try{if(!localStorage.getItem(K+'members')){var S=[['Malika','Computer Science',18,'School','KAIST',['Python','IELTS','Math'],'SAT math partner, and an edtech idea','both',20],['Jasur','Economics',19,'University','',['Excel','Finance','Pitching'],'Looking for a co-founder for a fintech app','cofounder',140],['Dilnoza','Medicine',17,'School','Seoul National University',['Biology','Chemistry','IELTS'],'IELTS 7.5 study partner for spring','partner',300],['Bekzod','Computer Science',20,'University','',['JavaScript','React','Design'],'Build a student startup this year','both',200],['Sevara','International Relations',18,'School','University of Toronto',['Debate','Writing','SAT'],'Essay feedback swaps and SAT reading practice','partner',330],['Timur','Mathematics',17,'School','ETH Zurich',['Olympiad math','Physics','Python'],'Practise for olympiads and the SAT together','partner',90]];
 var d={};S.forEach(function(x,i){d['demo-'+i]={name:x[0]+' (demo)',major:x[1],age:x[2],type:x[3],target:x[4],inst:x[3]==='University'?(['WIUT','Inha University in Tashkent','Westminster','TUIT'][i%4]):'—',skills:x[5],goal:x[6],mode:x[7],hue:x[8],photo:'',look:[{banner:'b-aurora',frame:'f-neon',name:'n-grad',emoji:'🚀',status:'IELTS 7.5 — maqsad',accent:'#7c3aed'},{banner:'b-sunset',frame:'f-gold',emoji:'📚',status:'SAT 1500+ ga tayyorlanyapman',accent:'#ea580c'},{banner:'b-galaxy',frame:'f-rainbow',name:'n-gold',fx:'e-spark',emoji:'🎯',status:'MIT 2027',accent:'#db2777'},null][i%4]||undefined}});localStorage.setItem(K+'members',JSON.stringify(d))}}catch(e){}}
function demoReact(p,id,v){if(!force||!v||typeof v.to!=='string'||v.to.indexOf('demo-')!==0)return;
 if(p==='requests')setTimeout(function(){var d=load(p);if(d[id]){d[id].status='accepted';d[id].ats=Date.now();save(p,d)}},1800);
 if(p==='msgs')setTimeout(function(){var d=load(p),r=['Hi! Nice to meet you 👋','Sounds good. When are you free this week?','Great idea, let us practise together!','I can do Saturday afternoon.'];var nid=Date.now().toString(36);d[nid]={from:v.to,to:v.from,t:r[Object.keys(d).length%r.length],ts:Date.now()};save(p,d)},2200);
 if(p==='sessions')setTimeout(function(){var d=load(p);if(d[id]){d[id].status='accepted';d[id].ats=Date.now();save(p,d)}},2000);}
window.addEventListener('storage',function(e){if(e.key&&e.key.indexOf(K)===0){var p=e.key.slice(K.length);(subs[p]||[]).forEach(function(f){f()})}});
var uid;try{uid=localStorage.getItem('sm-uid');if(!uid){uid='u'+Math.random().toString(36).slice(2,10);localStorage.setItem('sm-uid',uid)}}catch(e){uid='u'+Math.random().toString(36).slice(2,10)}
window.smApi={use:async function(n){
 if(n==='user')return{id:async function(){return uid}};
 if(n==='db')return{collection:col};
 if(n==='assets')return{upload:function(b){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res({url:r.result})};r.onerror=rej;r.readAsDataURL(b)})}};
 if(n==='downloads')return{save:async function(o){var a=document.createElement('a');a.href=URL.createObjectURL(o.data instanceof Blob?o.data:new Blob([o.data]));a.download=o.filename;document.body.appendChild(a);a.click();a.remove()}};
 return null}};
}

// VITE_DEMO=1 builds a self-contained demo (data stays in the browser), even where window.smApi already exists.
if (import.meta.env.VITE_DEMO === '1') installLocal(true);
else if (URL_ && KEY) installSupabase(); else installLocal();
