import {useState,useEffect,useRef} from 'react'
import {cfg,memories,videos} from './config.js'

const HP='M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z'
const SECS=[['home','Home'],['garden','Flower garden'],['teddies','Teddy corner'],['cake','Birthday cake'],['memories','Our memories'],['letter','Love letter'],['finale','Final surprise']]
const G=cfg.garden,STK=cfg.stickers
const SURP=[...G.map((_,i)=>'f'+i),'teddy','gift','star','letter']
// floating stickers per section: [sticker, corner, height px, rotation deg]
const D={home:[['blossom','tl',70,-10],['web','tr',58,14]],garden:[['bow','tl',54,-12],['blossom','br',72,10]],teddies:[['vinyl','lb',66,0],['web','tr',54,-12]],cake:[['blossom','tl',70,-14],['bow','tr',52,12],['web','bl',52,10]],memories:[['bow','tl',54,-10],['vinyl','lb',64,0]],videos:[['web','tr',56,16],['blossom','bl',70,-8]],finale:[['web','tl',56,-8],['bow','br',54,10]]}
const rot=(n,f)=>Array.from({length:n},(_,i)=>f(i,i*360/n))
const go2=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'})

const Heart=({s=22,c='#D995A5'})=><svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d={HP} fill={c}/></svg>
const Deco=({a=[]})=><div className="dco" aria-hidden="true">{a.map(([k,p,h,r],i)=><img key={i} className={'dc '+p} src={STK[k]} alt="" draggable="false" style={{height:h,'--r':r+'deg',animationDelay:-i*1.9+'s'}}/>)}</div>
const Flower=({f,on,got,d})=><button className={'fl'+(got?' got':'')} style={{animationDelay:d+'s'}} onClick={on} aria-label={f.label+', tap me'}><img src={f.img} alt="" loading="lazy" draggable="false"/></button>
const Bouquet=({ts})=><div className="bq" role="img" aria-label="Your bouquet">{ts.map((u,i)=><img key={i} src={u} alt="" draggable="false" style={{'--r':(i%2?1:-1)*(3+i*2)+'deg',zIndex:i}}/>)}</div>

const Berry=({x,y})=><g transform={`translate(${x} ${y})`}><path d="M-8-5C-8 7 0 12 0 12S8 7 8-5C8-11-8-11-8-5z" fill="#E4586E"/><path d="M-6-8l6-5 6 5-6 2z" fill="#8FA37E"/>{[[-3,0],[3,2],[0,6]].map(([a,b])=><circle key={a} cx={a} cy={b} r="1" fill="#FFE9B8"/>)}</g>
const Art=({C})=><g>
 <rect x="50" y="160" width="200" height="72" rx="8" fill="#FBD9E1"/>
 {Array.from({length:11},(_,i)=><circle key={i} cx={58+i*18.4} cy="166" r="9.5" fill="#FFF6E8"/>)}
 <rect x="50" y="152" width="200" height="14" fill="#FFF6E8"/>
 <rect x="80" y="105" width="140" height="56" rx="8" fill="#FFF6E8"/>
 {Array.from({length:8},(_,i)=><circle key={i} cx={87+i*18} cy="112" r="9.5" fill="#F29DB4"/>)}
 <rect x="80" y="100" width="140" height="12" rx="6" fill="#F29DB4"/>
 <path d="M96 104V70" stroke="#C9A27A" strokeWidth="2"/><path transform="translate(86 58) scale(.85)" d={HP} fill="#D995A5"/>
 {C.map((x,i)=><g key={x}><rect x={x-4} y="84" width="8" height="24" rx="2" fill={i%2?'#F9E7A0':'#fff'} stroke="#D995A5"/><path d={`M${x} 84v-6`} stroke="#765C50" strokeWidth="1.5"/></g>)}
 {[125,155,196].map(x=><Berry key={x} x={x} y="98"/>)}<Berry x="62" y="150"/><Berry x="238" y="150"/>
 {[76,112,148,200].map(x=><g key={x} transform={`translate(${x} 204)`}>{rot(5,(j,a)=><circle key={j} cx={4.5*Math.cos(a*Math.PI/180)} cy={4.5*Math.sin(a*Math.PI/180)} r="2.8" fill="#fff"/>)}<circle r="2.4" fill="#F6D365"/></g>)}
 {Array.from({length:16},(_,i)=>{const x=60+(i*37)%172,y=182+(i*53)%40;return <rect key={i} x={x} y={y} width="6" height="2" rx="1" fill={['#F9E7A0','#B7C5A4','#E8DDF5','#D995A5'][i%4]} transform={`rotate(${i*47} ${x} ${y})`}/>})}
</g>

const Pic=({src,alt,ar})=>{const[b,setB]=useState(false);return b?<span className="ph" style={{aspectRatio:ar||'3/4'}}>your photo goes here ♡</span>:<img src={src} alt={alt} loading="lazy" onError={()=>setB(true)}/>}
const Vid=({src,...p})=>{const[b,setB]=useState(false);return b?<span className="ph">your video goes here ♡</span>:<video src={src} playsInline onError={()=>setB(true)} {...p}/>}
const Env=({open,on,label})=>{const T=on?'button':'div';return <T className={'env'+(open?' open':'')} onClick={on} aria-label={on?label:undefined} aria-hidden={on?undefined:true}><span className="eb"/><span className="paper"><Heart s={32}/></span><span className="ef"/><span className="fl2"/><span className="seal">♥</span></T>}
const Floaters=()=><div className="flo" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} className={i%3?'pt':'ht'} style={{left:(i*29+7)%100+'%',animationDuration:14+i%5*3+'s',animationDelay:-i*2.3+'s'}}>{i%3?'':'♥'}</i>)}</div>

function Hero({go,start}){return <section id="home" className="sec hero"><Deco a={D.home}/><div className="in">
 <p className="hand">for you ♡</p><h1>{cfg.intro}</h1>
 <p className="hand big">And it’s your birthday, {cfg.nickname}! ♡</p>
 <Env open={go}/>
 <button className="btn" onClick={start} disabled={go}>Open Your Surprise 💌</button>
 <div className="hf" aria-hidden="true">{G.slice(0,5).map((f,i)=><img key={i} src={f.img} alt="" draggable="false" style={{animationDelay:-i*.7+'s'}}/>)}</div>
</div></section>}

function Garden({find,say,burst}){
 const [got,setGot]=useState([])
 const tap=(i,e)=>{say(G[i].note);find('f'+i);burst(e,'✿');setGot(g=>g.includes(i)?g:[...g,i])}
 return <section id="garden" className="sec"><Deco a={D.garden}/><button className="hstar" aria-label="A tiny hidden star" onClick={e=>{burst(e,'✦');find('star');say(cfg.starNote)}}>✦</button>
 <div className="in"><h2 className="hand">A little garden of things that remind me of you.</h2><p>tap the flowers ✿</p>
 <div className="gg">{G.map((f,i)=><Flower key={i} f={f} d={-i*.6} got={got.includes(i)} on={e=>tap(i,e)}/>)}</div>
 <p className="hand">{got.length?`your bouquet · ${got.length}/${G.length}`:'pick a few flowers to make a bouquet'}</p>
 {got.length>0&&<Bouquet ts={got.map(i=>G[i].img)}/>}</div></section>}

function Teddies({find,say,burst}){
 const [w,setW]=useState(-1),[g,setG]=useState(false)
 const tap=(i,e)=>{setW(i);setTimeout(()=>setW(-1),2300);say(cfg.teddies[i].note);find('teddy');if(cfg.teddies[i].p==='heart')burst(e,'♥')}
 const cells=cfg.teddies.map((b,i)=><button key={i} className="tb" style={{animationDelay:-i*.5+'s'}} onClick={e=>tap(i,e)} aria-label="Teddy, tap to say hi"><img className={w===i?'wave':''} src={b.img} alt="" loading="lazy" draggable="false"/></button>)
 cells.push(<button key="gift" className={'gift'+(g?' open':'')} aria-label="Open the gift box" onClick={e=>{setG(x=>!x);find('gift');say(cfg.gift);burst(e,'♥')}}><i className="lid"/><i className="gbox"/><b>♥</b></button>)
 return <section id="teddies" className="sec"><Deco a={D.teddies}/><div className="in"><h2>The Teddy Corner</h2><p className="hand">say hi to everyone ♡</p><div className="room">{cells}</div></div></section>}

function Cake({burst}){
 const [s,setS]=useState(0),lit=s===1||s===2,C=[110,140,170]
 const cut=()=>{if(s!==3)return;setS(4);setTimeout(()=>setS(5),1000)}
 const M=['','Close your eyes, make a little wish...','Take a deep breath...',"Okayyy, now let’s cut your cake! 🍰",'','One little slice of happiness, made especially for you. ♡'][s]
 const B=[['Light My Candles ✨',()=>setS(1)],['I made my wish ♡',()=>setS(2)],['Blow the Candles 💨',e=>{setS(3);burst(e,'✦')}],['Cut the Cake 🔪',cut],null,['Make another wish ✨',()=>setS(0)]][s]
 return <section id="cake" className={'sec cakes'+(lit?' lit':'')+(s>=3?' dusk':'')}><Deco a={D.cake}/><div className="in">
 <h2>Make a wish, birthday girl!</h2>
 <svg viewBox="0 0 300 260" className="cake" role="img" aria-label="A pastel birthday cake" onClick={cut}>
  <defs><clipPath id="kp"><rect width="182" height="260"/><rect x="222" width="78" height="260"/></clipPath><clipPath id="sp"><rect x="182" width="40" height="260"/></clipPath></defs>
  <ellipse cx="150" cy="238" rx="136" ry="14" fill="#E8DDF5"/><ellipse cx="150" cy="233" rx="124" ry="10" fill="#fff"/>
  <rect x="182" y="160" width="40" height="72" fill="#F6DDB0"/><rect x="182" y="105" width="38" height="56" fill="#F6DDB0"/>
  {[[124,6,38,'#FFF8F0'],[141,4,38,'#E4586E'],[180,6,40,'#FFF8F0'],[196,5,40,'#E4586E'],[214,6,40,'#FFF8F0']].map(([y,h,w,c])=><rect key={y} x="182" y={y} width={w} height={h} fill={c}/>)}
  <g clipPath="url(#kp)"><Art C={C}/></g>
  <g className={'slice'+(s>=5?' out':'')}><g clipPath="url(#sp)"><Art C={C}/></g></g>
  {lit&&C.map(x=><g key={x} transform={`translate(${x} 78)`}><path className="flame" d="M0-16C7-7 6 0 0 2C-6 0-7-7 0-16z" fill="#FFB547"/><path d="M0-8C3-4 3-1 0 0C-3-1-3-4 0-8z" fill="#FFF3B0"/></g>)}
  {s===3&&C.map((x,i)=><path key={x} className="smoke" d={`M${x} 78c-6-8 6-14 0-22`} style={{animationDelay:i*.15+'s'}}/>)}
  {s>=4&&<g transform="translate(182 0)"><g className="knife"><path d="M-3 0H3V118L-3 124z" fill="#EDEEF3" stroke="#BFC3CF"/><rect x="-4" y="-36" width="8" height="36" rx="4" fill="#765C50"/></g></g>}
  {s===5&&<>{Array.from({length:12},(_,i)=><circle key={i} className="crumb" cx={188+i*3} cy="180" r={1.6+i%3*.7} fill="#E7C48F" style={{'--dx':(i-6)*7+'px',animationDelay:i*.06+'s'}}/>)}{[[70,70],[262,96],[214,56],[110,36]].map(([x,y],i)=><text key={i} className="spk" x={x} y={y} fill="#F2C14E" style={{animationDelay:i*.2+'s'}}>✦</text>)}</>}
 </svg>
 <p className="hand big msg" key={s} aria-live="polite">{M}</p>
 {B&&<button className="btn" onClick={B[1]}>{B[0]}</button>}
</div></section>}

function Lightbox({i,set}){
 const n=memories.length,m=memories[i],nx=d=>set((i+d+n)%n)
 useEffect(()=>{const k=e=>e.key==='Escape'?set(null):e.key==='ArrowRight'?nx(1):e.key==='ArrowLeft'&&nx(-1);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i])
 return <div className="lb" onClick={()=>set(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
 <button className="x" aria-label="Close" onClick={()=>set(null)}>×</button>
 <figure onClick={e=>e.stopPropagation()}><Pic key={m.image} src={m.image} alt={m.caption} ar={m.ratio}/><figcaption>{m.caption}</figcaption></figure>
 <button className="nv l" aria-label="Previous photo" onClick={e=>{e.stopPropagation();nx(-1)}}>‹</button>
 <button className="nv r" aria-label="Next photo" onClick={e=>{e.stopPropagation();nx(1)}}>›</button></div>}

function Memories(){
 const [lb,setLb]=useState(null)
 return <section id="memories" className="sec"><Deco a={D.memories}/><div className="in"><h2>Our Memories</h2><p className="hand">tiny pieces of us, pinned here ♡</p>
 <div className="mas">{memories.map((m,i)=><button key={m.id} className="pol" style={{'--r':((i*5)%7-3)*.8+'deg'}} onClick={()=>setLb(i)} aria-label={'Open photo: '+m.caption}><span className="tape"/><Pic src={m.image} alt={m.caption} ar={m.ratio}/><span className="cap hand">{m.caption}</span></button>)}</div></div>
 {lb!==null&&<Lightbox i={lb} set={setLb}/>}</section>}

function Videos(){
 const [v,setV]=useState(null)
 if(!videos.length)return null
 return <section id="videos" className="sec alt"><Deco a={D.videos}/><div className="in"><h2>Moments in Motion</h2><p className="hand">tap a little film to play it ♡</p>
 <div className="vg">{videos.map((x,i)=><button key={x.id} className="vc" style={{'--r':(i%2?2:-2)+'deg','--ar':x.ratio||'9/16'}} onClick={()=>setV(x)} aria-label={'Play video: '+x.caption}><span className="tape"/><Vid src={x.src+'#t=0.6'} preload="metadata" muted/><span className="play">▶</span><span className="cap hand">{x.caption}</span></button>)}</div></div>
 {v&&<div className="lb" onClick={()=>setV(null)} role="dialog" aria-modal="true" aria-label="Video player"><button className="x" aria-label="Close" onClick={()=>setV(null)}>×</button><div className="vbox" onClick={e=>e.stopPropagation()}><Vid key={v.src} src={v.src} controls preload="auto"/><p>{v.caption}</p></div></div>}</section>}

function Letter({find}){
 const [o,setO]=useState(false),[n,setN]=useState(0),L=cfg.letter,t=[L.opening,L.body,L.closing,L.signature].join('\n\n')
 useEffect(()=>{if(!o)return;let iv;const st=setTimeout(()=>{iv=setInterval(()=>setN(x=>Math.min(x+2,t.length)),30)},1000);return()=>{clearTimeout(st);clearInterval(iv)}},[o])
 return <section id="letter" className="sec letter"><div className="lf"><div className="lsp t"/><div className="in"><h2>A little something from me to you...</h2>
 <Env open={o} on={()=>{if(!o){setO(true);find('letter')}}} label="Open the love letter"/>
 {!o&&<p className="hand">tap the envelope ♡</p>}
 {o&&<div className="card hand lt"><span>{t.slice(0,n)}</span><span className="hid">{t.slice(n)}</span></div>}
</div><div className="lsp b"/></div></section>}

function Finale({again,burst}){
 const F=cfg.final,d=Date.parse(cfg.birthday)
 return <section id="finale" className="sec night"><Deco a={D.finale}/><div className="in">
 {Array.from({length:30},(_,i)=><i key={i} className="star" style={{left:(i*37)%100+'%',top:(i*53)%62+'%',animationDelay:-(i%7)*.4+'s'}}/>)}
 <svg className="bh" viewBox="0 0 24 24" aria-hidden="true"><path d={HP} fill="#F29DB4"/></svg>
 <h2>{F.title}</h2><p className="sub">{F.sub}</p><p className="hand big">{F.message}</p>
 {!isNaN(d)&&<p className="hand">{new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'long'})} ♡</p>}
 <div className="fcol">{cfg.finaleArt.map((u,i)=><button key={i} style={{'--r':[-8,3,8][i%3]+'deg',animationDelay:-i*1.6+'s'}} aria-label="A little sticker, tap for hearts" onClick={e=>burst(e,'♥')}><img src={u} alt="" draggable="false"/></button>)}</div>
 <Bouquet ts={G.slice(0,5).map(f=>f.img)}/>
 <button className="btn" onClick={again}>Replay the magic ✨</button></div></section>}

export default function App(){
 const [open,setOpen]=useState(false),[go,setGo]=useState(false),[run,setRun]=useState(0),[toast,setToast]=useState(''),[found,setFound]=useState([]),[bursts,setBursts]=useState([]),[act,setAct]=useState(0),[music,setMusic]=useState(false)
 const tm=useRef(),bar=useRef(),aud=useRef()
 const say=m=>{setToast(m);clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(''),4200)}
 const find=id=>setFound(f=>f.includes(id)?f:[...f,id])
 const burst=(e,em='♡')=>{const b={id:Math.random(),x:e?.clientX||innerWidth/2,y:e?.clientY||innerHeight/2,em};setBursts(l=>[...l.slice(-6),b]);setTimeout(()=>setBursts(l=>l.filter(z=>z!==b)),1100)}
const start = (e) => {
  if (go) return;

  const audio = aud.current;

  // Start music directly from the launch button click
  if (audio) {
    audio.volume = 0.05;

    audio.play()
      .then(() => {
        setMusic(true);
      })
      .catch((error) => {
        console.log("Music playback failed:", error);
        setMusic(false);
        say("Tap the music button to start the song ♡");
      });
  }

  // Start the birthday experience
  setGo(true);
  burst(e, '♥');

  setTimeout(() => {
    setOpen(true);
  }, 1500);
};
 const again=()=>{setOpen(false);setGo(false);setFound([]);setRun(r=>r+1);scrollTo({top:0,behavior:'smooth'})}
 const tog=()=>{const a=aud.current;if(music){a.pause();setMusic(false)}else a.play().then(()=>setMusic(true)).catch(()=>say('Add your song to public/assets/music (see README) ♪'))}
 useEffect(()=>{if(open)setTimeout(()=>go2('garden'),80)},[open])
 useEffect(()=>{if(found.length<SURP.length)return;const t=setTimeout(()=>say(cfg.secret),2600);return()=>clearTimeout(t)},[found])
 useEffect(()=>{
  const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;if(bar.current)bar.current.style.transform=`scaleX(${h>0?scrollY/h:0})`;let a=0;SECS.forEach(([id],i)=>{const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.45)a=i});setAct(a)}
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)
 },[open])
 const u={find,say,burst}
 return <>
  <div className="pgb" ref={bar}/>
  <Floaters/>
  <audio ref={aud} src={cfg.music} loop preload="none"/>
  <button className="mus" onClick={tog} aria-label={music?'Pause music':'Play music'}>{music?'♫':'♪'}</button>
  <Hero go={go} start={start}/>
  {open&&<main key={run}><Garden {...u}/><Teddies {...u}/><Cake burst={burst}/><Memories/><Videos/><Letter find={find}/><Finale again={again} burst={burst}/></main>}
  {open&&<nav className="nav" aria-label="Sections">{SECS.map(([id,l],i)=><button key={id} className={i===act?'on':''} aria-label={l} onClick={()=>go2(id)}><i/></button>)}</nav>}
  <div className={'toast'+(toast?' on':'')} role="status">{toast}</div>
  {bursts.map(b=><span key={b.id} className="burst" style={{left:b.x,top:b.y}}>{Array.from({length:7},(_,i)=><i key={i} style={{'--a':i*51+'deg'}}>{b.em}</i>)}</span>)}
 </>
}
