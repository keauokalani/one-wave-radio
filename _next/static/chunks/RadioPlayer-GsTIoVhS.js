import{r as e}from"./rolldown-runtime-C60lm6uB.js";import{i as t,r as n}from"./framework-BgSIrAUN.js";var r=e(n(),1),i=t(),a=`https://pub-2aa01387a331477abb91b2bed61747b9.r2.dev/playlist.json`,o=`https://pub-2aa01387a331477abb91b2bed61747b9.r2.dev/`,s=`OWR_MainStation_ID.mp3`,c=3600*1e3;function l(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function u(e){let t=e?.url||e?.src||e?.file||``;return/^https?:\/\//.test(t)?t:`${o}${t.replace(/^\//,``)}`}function d(e){let t=`${e?.title||e?.name||``} ${e?.url||e?.src||e?.file||``}`;return/station[_ ]?id/i.test(t)}function f(){let e=(0,r.useRef)(null),t=(0,r.useRef)(Math.floor(Date.now()/c)),n=(0,r.useRef)(!1),o=(0,r.useRef)(!1),[f,p]=(0,r.useState)([]),[m,h]=(0,r.useState)([]),[g,_]=(0,r.useState)(null),[v,y]=(0,r.useState)(0),[b,x]=(0,r.useState)(`Loading the R2 music library…`);(0,r.useEffect)(()=>{fetch(a).then(e=>{if(!e.ok)throw Error(`Playlist unavailable`);return e.json()}).then(e=>{let t=(Array.isArray(e)?e:e.tracks||e.playlist||e.songs||[]).filter(e=>e&&(e.url||e.src||e.file));const song={title:"Kaʻū Strong — Demetrius K. Oliveira",url:"https://onewaveradio.com/DemetriusOliveira_KauStrong.mp3"};
if(!t.some(track=>u(track).endsWith("/DemetriusOliveira_KauStrong.mp3")))t.push(song);

const id=t.find(track=>u(track).endsWith("/"+s)) || {file:s,title:"OWR MainStation ID"};
const music=l(t.filter(track=>!d(track)));
if(new URLSearchParams(location.search).get("song")==="kau-strong"){
 const j=music.findIndex(track=>u(track).endsWith("/DemetriusOliveira_KauStrong.mp3"));
 if(j>0)music.unshift(...music.splice(j,1));
}
h([id]);_(id);p(music);x(music.length+" original songs · Hourly station IDs enabled");
}).catch(()=>x("The music library is temporarily unavailable."))},[]);
const resume=r.useRef(0), C=g||f[v];
function S(step){
 if(!f.length)return;
 resume.current=0;
 if(!g)o.current=true;
 y(current=>(current+step+f.length)%f.length);
}
function w(){resume.current=0;if(!g)o.current=true;p(l(f));y(0)}
function T(){o.current=true;if(g){_(null);return}S(1)}
r.useEffect(()=>{
 const audio=e.current;if(!audio||!C)return;
 const position=g?0:resume.current;
 if(!g)resume.current=0;
 n.current=true;
 audio.src=u(C);audio.load();
 const seek=()=>{if(position>0)audio.currentTime=position};
 if(position)audio.addEventListener("loadedmetadata",seek,{once:true});
 if(o.current)audio.play().catch(err=>{
 if(err.name!=="AbortError"){o.current=false;x("Press play to continue listening.")}
 }).finally(()=>{n.current=false});
 else n.current=false;
 return ()=>audio.removeEventListener("loadedmetadata",seek);
},[C]);
r.useEffect(()=>{
 const audio=e.current;if(!audio||!m.length)return;
 // Hawaiʻi is UTC−10, so the hour boundaries coincide with UTC.
 let timer;
 function tick(){
 const hour=Math.floor(Date.now()/c);
 if(hour>t.current){
 t.current=hour;
 if(!g&&!audio.paused&&!audio.ended){
 resume.current=audio.currentTime;o.current=true;_(m[0]);
 }
 }
 clearTimeout(timer);timer=setTimeout(tick,c-Date.now()%c);
 }
 tick();audio.addEventListener("timeupdate",tick);
 document.addEventListener("visibilitychange",tick);
 return ()=>{clearTimeout(timer);audio.removeEventListener("timeupdate",tick);document.removeEventListener("visibilitychange",tick)};
},[m,g]);
let E=C?.title||C?.name||(f.length?`Original Track ${v+1}`:`Preparing the broadcast`);return(0,i.jsxs)(`div`,{className:`radio-player`,children:[(0,i.jsxs)(`div`,{className:`track-info`,"aria-live":`polite`,children:[(0,i.jsx)(`p`,{children:`ONE WAVE RADIO · R2 PLAYLIST`}),(0,i.jsx)(`h2`,{id:`listen-title`,children:E}),(0,i.jsx)(`span`,{children:g?`Station ID · ${b}`:f.length?`${v+1} of ${f.length} · ${b}`:b})]}),(0,i.jsxs)(`div`,{className:`player-controls`,children:[(0,i.jsxs)(`div`,{className:`transport`,"aria-label":`Playlist controls`,children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>S(-1),disabled:!f.length,"aria-label":`Previous track`,children:`↶ Prev`}),(0,i.jsx)(`button`,{type:`button`,onClick:w,disabled:!f.length,"aria-label":`Shuffle playlist`,children:`Shuffle`}),(0,i.jsx)(`button`,{type:`button`,onClick:()=>S(1),disabled:!f.length,"aria-label":`Next track`,children:`Next ↷`})]}),f.length?(0,i.jsxs)("select",{"aria-label":"Choose a song",style:{width:"100%",minWidth:0,maxWidth:"100%",background:"#062439",color:"#dffcff",border:"1px solid #507581",borderRadius:"1rem",padding:".35rem .7rem"},value:"",onChange:event=>{S(Number(event.target.value)-v);if(g&&e.current.paused)e.current.play().catch(()=>x("Press play to start the station ID."))},children:[(0,i.jsx)("option",{value:"",disabled:true,children:"Choose a song"}),f.map((track,j)=>({track,j,label:track.title||track.name||"Original Track "+(j+1)})).filter(item=>!d(item.track)).sort((a,b)=>a.label.localeCompare(b.label)).map(item=>(0,i.jsx)("option",{value:item.j,children:item.label},item.j))]}):null,(0,i.jsx)(`audio`,{ref:e,controls:!0,preload:`metadata`,"aria-label":`One Wave Radio player${C?`: ${E}`:``}`,onPlay:()=>{o.current=!0,n.current=!1,t.current=Math.floor(Date.now()/c)},onPause:()=>{n.current||(o.current=!1)},onEnded:T,onError:()=>{if(g){o.current=false;x("Station ID unavailable. Reload to retry.")}else if(f.length)S(1)},children:`Your browser does not support the audio player.`})]})]})}export{f as RadioPlayer};