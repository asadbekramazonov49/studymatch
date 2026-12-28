// @ts-nocheck
// Studymatch video player: YouTube's official IFrame API with its own controls under the picture.
// Nothing is laid over the video itself: YouTube's embed terms do not allow covering the player.
import React,{useEffect,useRef,useState} from 'react';
import { LANG } from './i18n';

const L=(uz,ru,en)=>LANG==='ru'?ru:LANG==='en'?en:uz;
let apiPromise=null;
const loadApi=()=>apiPromise||(apiPromise=new Promise((res,rej)=>{
  if(window.YT&&window.YT.Player)return res(window.YT);
  const prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=()=>{prev&&prev();res(window.YT)};
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{apiPromise=null;s.remove();rej()};document.head.appendChild(s);
}));
const time=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const P={play:'M8 5.5v13l10.5-6.5z',pause:'M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z',vol:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4.5 4.5 0 010 6M18 6.5a8 8 0 010 11',mute:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',back:'M11 5L7 8.5l4 3.5M7.5 8.5H13a6 6 0 11-6 6',fwd:'M13 5l4 3.5-4 3.5M16.5 8.5H11a6 6 0 106 6'};
const Icon=({n,c='w-5 h-5'})=><svg viewBox="0 0 24 24" className={c} fill={n==='play'||n==='pause'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]}/></svg>;
const Skip=({n})=><span className="relative grid place-items-center"><Icon n={n} c="w-7 h-7"/><span className="absolute top-[11px] text-[8px] font-bold">10</span></span>;
const pct=(v,max)=>({'--p':(max?Math.min(100,v/max*100):0)+'%'});
const RATES=[0.75,1,1.25,1.5,2];

// Until the student presses play, only our own cover is shown; YouTube is not loaded at all.
export function Player({id,title,onEnded}){
  const [on,setOn]=useState(false);
  if(!on)return <button type="button" onClick={()=>setOn(true)} aria-label={L('Darsni boshlash','Начать урок','Start the lesson')+': '+title} className="relative w-full overflow-hidden rounded-2xl text-left text-white bg-gradient-to-br from-violet-600 to-slate-900 group cursor-pointer" style={{aspectRatio:'16/9'}}>
    <span className="absolute left-4 top-3 text-sm font-bold">Studymatch</span>
    <span className="absolute inset-0 grid place-items-center"><span className="w-16 h-16 rounded-full bg-white text-violet-700 grid place-items-center shadow-xl group-hover:scale-110 transition"><svg viewBox="0 0 24 24" className="w-8 h-8 ml-1" fill="currentColor" aria-hidden="true"><path d={P.play}/></svg></span></span>
    <span className="absolute inset-x-4 bottom-3 font-display text-base sm:text-2xl leading-snug">{title}</span></button>;
  return <Screen id={id} title={title} onEnded={()=>{setOn(false);onEnded&&onEnded()}}/>;
}

function Screen({id,title,onEnded}){
  const box=useRef(null),wrap=useRef(null),pl=useRef(null),ended=useRef(onEnded);ended.current=onEnded;
  const [st,setSt]=useState({ready:false,playing:false,t:0,d:0,muted:false,vol:100,rate:1}),[failed,setFailed]=useState(false);
  const set=patch=>setSt(s=>({...s,...patch}));
  useEffect(()=>{let dead=false,timer=0;
    const slow=setTimeout(()=>{if(!pl.current?.getDuration)setFailed(true)},12000);
    loadApi().then(YT=>{if(dead||!box.current)return;
      const el=document.createElement('div');box.current.appendChild(el);
      pl.current=new YT.Player(el,{videoId:id,width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',
        playerVars:{autoplay:1,controls:0,rel:0,fs:0,playsinline:1,iv_load_policy:3,origin:location.origin},
        events:{
          onReady:e=>{clearTimeout(slow);if(dead)return;e.target.getIframe().title=title;set({ready:true,d:e.target.getDuration(),muted:e.target.isMuted(),vol:e.target.getVolume()});
            timer=setInterval(()=>{const p=pl.current;if(p?.getCurrentTime)set({t:p.getCurrentTime(),d:p.getDuration()})},400)},
          onStateChange:e=>{if(dead)return;set({playing:e.data===1||e.data===3});
            // at the end show the cover again instead of a wall of other videos
            if(e.data===0){e.target.stopVideo();if(document.fullscreenElement)document.exitFullscreen();ended.current&&ended.current()}},
          onPlaybackRateChange:e=>set({rate:e.data}),
          onError:()=>setFailed(true)}});
    }).catch(()=>setFailed(true));
    return()=>{dead=true;clearTimeout(slow);clearInterval(timer);try{pl.current?.destroy()}catch(e){}pl.current=null;if(box.current)box.current.innerHTML=''};
  },[id]);
  const p=()=>pl.current,ok=st.ready;
  const toggle=()=>st.playing?p().pauseVideo():p().playVideo();
  const seek=v=>{const t=Math.min(st.d,Math.max(0,v));p().seekTo(t,true);set({t})};
  const mute=()=>{if(st.muted){p().unMute();set({muted:false})}else{p().mute();set({muted:true})}};
  const volume=v=>{p().setVolume(v);if(v>0)p().unMute();set({vol:v,muted:v===0})};
  const full=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else wrap.current.requestFullscreen?.()};
  const btn='h-10 min-w-10 px-2 rounded-full grid place-items-center text-xs font-bold text-white transition hover:bg-white/15 active:scale-90 disabled:opacity-40';
  const nextRate=()=>{const r=RATES[(RATES.indexOf(st.rate)+1)%RATES.length];p().setPlaybackRate(r);set({rate:r})};
  if(failed)return <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{aspectRatio:'16/9'}}><iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/></div>;
  return <div ref={wrap} className="sm-player rounded-2xl overflow-hidden bg-slate-950 flex flex-col">
    <div ref={box} className="sm-screen w-full bg-black" style={{aspectRatio:'16/9'}}/>
    <div className="px-3 pt-2 pb-3 text-white">
      <input type="range" min="0" max={st.d||1} step="1" value={Math.min(st.t,st.d||1)} disabled={!ok} onChange={e=>seek(+e.target.value)} aria-label={L('Videoni o‘tkazish','Перемотка','Seek')} className="sm-range w-full" style={pct(st.t,st.d)}/>
      <p className="flex justify-between text-[11px] tabular-nums text-slate-400 mb-1"><span>{time(st.t)}</span><span>{time(st.d)}</span></p>
      <div className="flex items-center gap-1">
        <button className="w-12 h-12 shrink-0 rounded-full grid place-items-center bg-white text-slate-900 shadow-lg transition hover:scale-105 active:scale-90 disabled:opacity-40" disabled={!ok} onClick={toggle} aria-label={st.playing?L('To‘xtatish','Пауза','Pause'):L('Ijro etish','Смотреть','Play')}><Icon n={st.playing?'pause':'play'} c="w-6 h-6"/></button>
        <button className={btn} disabled={!ok} onClick={()=>seek(st.t-10)} aria-label={L('10 soniya orqaga','Назад на 10 секунд','Back 10 seconds')}><Skip n="back"/></button>
        <button className={btn} disabled={!ok} onClick={()=>seek(st.t+10)} aria-label={L('10 soniya oldinga','Вперёд на 10 секунд','Forward 10 seconds')}><Skip n="fwd"/></button>
        <span className="flex-1"/>
        <button className={btn} disabled={!ok} onClick={mute} aria-label={L('Ovoz','Звук','Sound')} aria-pressed={st.muted}><Icon n={st.muted?'mute':'vol'}/></button>
        <input type="range" min="0" max="100" value={st.muted?0:st.vol} disabled={!ok} onChange={e=>volume(+e.target.value)} aria-label={L('Ovoz balandligi','Громкость','Volume')} className="sm-range hidden sm:block w-24 mr-1" style={pct(st.muted?0:st.vol,100)}/>
        <button className={btn+' bg-white/10'} disabled={!ok} onClick={nextRate} aria-label={L('Tezlik','Скорость','Speed')+' '+st.rate+'×'}>{st.rate}×</button>
        {document.fullscreenEnabled&&<button className={btn} disabled={!ok} onClick={full} aria-label={L('Kattalashtirish','На весь экран','Full screen')}><Icon n="full"/></button>}
      </div>
    </div>
  </div>;
}
