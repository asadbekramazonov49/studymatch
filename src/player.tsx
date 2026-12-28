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
const P={play:'M8 5v14l11-7z',pause:'M7 5h4v14H7zM13 5h4v14h-4z',vol:'M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12',mute:'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'};
const Icon=({n})=><svg viewBox="0 0 24 24" className="w-5 h-5" fill={n==='play'||n==='pause'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]}/></svg>;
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
  const btn='h-10 min-w-10 px-2 rounded-xl grid place-items-center text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-40';
  if(failed)return <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{aspectRatio:'16/9'}}><iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/></div>;
  return <div ref={wrap} className="sm-player rounded-2xl overflow-hidden bg-slate-950 flex flex-col">
    <div ref={box} className="sm-screen w-full bg-black" style={{aspectRatio:'16/9'}}/>
    <div className="px-2 py-2 text-white">
      <input type="range" min="0" max={st.d||1} step="1" value={Math.min(st.t,st.d||1)} disabled={!ok} onChange={e=>seek(+e.target.value)} aria-label={L('Videoni o‘tkazish','Перемотка','Seek')} className="w-full accent-violet-500 cursor-pointer"/>
      <p className="text-xs tabular-nums text-slate-300 px-1 pb-1">{time(st.t)} / {time(st.d)}</p>
      <div className="flex flex-wrap items-center gap-1">
        <button className={btn+' !bg-violet-600 hover:!bg-violet-700'} disabled={!ok} onClick={toggle} aria-label={st.playing?L('To‘xtatish','Пауза','Pause'):L('Ijro etish','Смотреть','Play')}><Icon n={st.playing?'pause':'play'}/></button>
        <button className={btn} disabled={!ok} onClick={()=>seek(st.t-10)} aria-label={L('10 soniya orqaga','Назад на 10 секунд','Back 10 seconds')}>−10</button>
        <button className={btn} disabled={!ok} onClick={()=>seek(st.t+10)} aria-label={L('10 soniya oldinga','Вперёд на 10 секунд','Forward 10 seconds')}>+10</button>
        <span className="flex-1"/>
        <button className={btn} disabled={!ok} onClick={mute} aria-label={L('Ovoz','Звук','Sound')} aria-pressed={st.muted}><Icon n={st.muted?'mute':'vol'}/></button>
        <input type="range" min="0" max="100" value={st.muted?0:st.vol} disabled={!ok} onChange={e=>volume(+e.target.value)} aria-label={L('Ovoz balandligi','Громкость','Volume')} className="hidden sm:block w-20 accent-violet-500"/>
        <select value={st.rate} disabled={!ok} onChange={e=>{p().setPlaybackRate(+e.target.value);set({rate:+e.target.value})}} aria-label={L('Tezlik','Скорость','Speed')} className="h-10 rounded-xl bg-slate-800 text-white text-sm font-semibold px-2">{RATES.map(r=><option key={r} value={r}>{r}×</option>)}</select>
        {document.fullscreenEnabled&&<button className={btn} disabled={!ok} onClick={full} aria-label={L('Kattalashtirish','На весь экран','Full screen')}><Icon n="full"/></button>}
      </div>
    </div>
  </div>;
}
