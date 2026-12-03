import {useState,useEffect,useLayoutEffect,useRef,useCallback} from 'react';
import gsap from 'gsap';
import {Scene,counts,sceneNames,assetNames} from './scenes';
import {buildScene} from './motion';
declare global{interface Window{APRESENTACAO?:{integrantes?:string[];movimentoReduzido?:boolean;mostrarIndicador?:boolean}}}
const config=window.APRESENTACAO||{};
const names=Array.from({length:4},(_,i)=>config.integrantes?.[i]||`Integrante ${i+1}`);
const clamp=(n:number,max:number)=>Math.min(Math.max(n,0),max);

export default function App(){
 const [loaded,setLoaded]=useState(false),[failure,setFailure]=useState('');
 const [slide,setSlide]=useState(0),[steps,setSteps]=useState([0,0,0,0,0,0]);
 const [hidden,setHidden]=useState(config.mostrarIndicador===false),[help,setHelp]=useState(false);
 const [reduced,setReduced]=useState(!!config.movimentoReduzido||matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [scale,setScale]=useState(1),[restart,setRestart]=useState(0);
 const root=useRef<HTMLDivElement>(null),wipe=useRef<HTMLDivElement>(null),helpClose=useRef<HTMLButtonElement>(null);
 const anim=useRef<ReturnType<typeof buildScene>|null>(null),playhead=useRef<gsap.core.Tween|null>(null),lastSlide=useRef(0);
 const step=steps[slide];
 useEffect(()=>{let live=true;Promise.all([...assetNames.map(n=>new Promise<void>((resolve,reject)=>{const img=new Image();img.onload=()=>resolve();img.onerror=()=>reject(Error(`Ressource ausente: ${n}`));img.src=`/assets/${n}`})),document.fonts.load('30px Anton'),document.fonts.load('600 30px Bodoni'),document.fonts.load('20px Mono')]).then(()=>{if(live)setLoaded(true)}).catch(e=>setFailure(e.message));return()=>{live=false}},[]);
 useEffect(()=>{const resize=()=>setScale(Math.min(innerWidth/1920,innerHeight/1080));resize();addEventListener('resize',resize);return()=>removeEventListener('resize',resize)},[]);
 const go=useCallback((n:number)=>setSlide(clamp(n,5)),[]);
 const advance=useCallback(()=>{if(step<counts[slide]-1)setSteps(prev=>prev.map((s,i)=>i===slide?s+1:s));else if(slide<5){setSteps(prev=>prev.map((s,i)=>i===slide+1?0:s));go(slide+1)}},[step,slide,go]);
 const backStep=useCallback(()=>setSteps(prev=>prev.map((s,i)=>i===slide?Math.max(0,s-1):s)),[slide]);
 const retreat=useCallback(()=>{if(step>0)backStep();else if(slide>0){setSteps(prev=>prev.map((s,i)=>i===slide-1?counts[i]-1:s));go(slide-1)}},[step,slide,backStep,go]);
 const reset=useCallback(()=>{setSteps(prev=>prev.map((s,i)=>i===slide?0:s));setRestart(n=>n+1)},[slide]);
 const fullscreen=useCallback(async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{setHelp(true)}},[]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(help){if(e.key==='Escape'||e.key==='?'){e.preventDefault();setHelp(false)}return}const k=e.key.toLowerCase();if([' ','enter','arrowright','arrowleft','arrowup','f','r','h','m','?','1','2','3','4','5','6'].includes(k))e.preventDefault();if(k===' '||k==='enter'||k==='arrowright')advance();else if(k==='arrowleft')retreat();else if(k==='arrowup')backStep();else if(k==='f')void fullscreen();else if(k==='r')reset();else if(k==='h')setHidden(v=>!v);else if(k==='m')setReduced(v=>!v);else if(k==='?')setHelp(v=>!v);else if(/^[1-6]$/.test(k))go(Number(k)-1)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[help,advance,retreat,backStep,fullscreen,go,reset]);
 useEffect(()=>{if(help)helpClose.current?.focus()},[help]);
 useLayoutEffect(()=>{
  if(!loaded||!root.current)return;
  let cleanup=()=>{};
  const ctx=gsap.context(()=>{const a=buildScene(root.current!,slide,counts[slide]);anim.current=a;cleanup=a.dispose;
   const target=a.tl.labels[`step-${steps[slide]}`];
   if(reduced||steps[slide]>0)a.tl.seek(target).pause();else playhead.current=a.tl.tweenTo(target,{ease:'none'});
  },root);
  if(wipe.current){
   gsap.killTweensOf(wipe.current);
   if(lastSlide.current!==slide&&!reduced)gsap.fromTo(wipe.current,{autoAlpha:1,x:0,xPercent:-110,rotation:-6},{x:0,xPercent:110,rotation:0,duration:.8,ease:'power2.inOut',overwrite:true,onComplete:()=>{if(wipe.current)gsap.set(wipe.current,{autoAlpha:0})}});
   else gsap.set(wipe.current,{autoAlpha:0});
  }
  lastSlide.current=slide;
  return()=>{playhead.current?.kill();cleanup();ctx.revert();anim.current=null};
 // A scene is rebuilt only for mounting, restart and contingency mode.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[slide,loaded,reduced,restart]);
 useEffect(()=>{const a=anim.current;if(!a)return;playhead.current?.kill();const target=a.tl.labels[`step-${step}`];if(reduced)a.tl.seek(target).pause();else playhead.current=a.tl.tweenTo(target,{ease:'none',duration:Math.min(1.85,Math.max(.3,Math.abs(target-a.tl.time())))});},[step,reduced]);
 if(!loaded)return <div className="loading"><h1>FIM DO SOCIALISMO</h1><div className="load-line"/><p>{failure||'PREPARANDO O ARQUIVO…'}</p>{failure&&<button onClick={()=>location.reload()}>Tentar novamente</button>}</div>;
 return <main className="viewport" aria-label="Apresentação de História"><div className={`stage ${reduced?'reduced':''}`} style={{transform:`scale(${scale})`}} data-slide={slide+1} data-step={step+1} data-reduced={reduced}>
  <div ref={root} className="scene-mount" key={slide} onClick={()=>!help&&advance()} aria-label={`Slide ${slide+1}: ${sceneNames[slide]}`}><Scene id={slide} names={names}/></div><div className="grain"/><div ref={wipe} className="paper-wipe"/>
  {!hidden&&slide!==5&&<><div className="utility"><button className="help-button" aria-label="Abrir controles de apresentação" onClick={()=>setHelp(true)}>?</button></div><nav className="hud" aria-label="Controles da apresentação"><button onClick={retreat} disabled={slide===0&&step===0} aria-label="Etapa anterior">←</button><span>{String(slide+1).padStart(2,'0')} / 06</span><span className="divider"/><span className="dots" aria-hidden="true">{Array.from({length:counts[slide]},(_,i)=><i className={`dot ${i===step?'active':''}`} key={i}/>)}</span><span aria-label="Etapa atual">{step+1}/{counts[slide]}</span><button onClick={advance} aria-label="Próxima etapa">→</button><button onClick={()=>setHidden(true)} aria-label="Ocultar indicador">×</button></nav></>}
  {help&&<div className="help-scrim" role="dialog" aria-modal="true" aria-label="Como apresentar" onClick={()=>setHelp(false)}><div className="help-sheet" onClick={e=>e.stopPropagation()}><button ref={helpClose} className="close" aria-label="Fechar ajuda" onClick={()=>setHelp(false)}>×</button><h2>O ritmo é seu.</h2><p>Cada cena tem momentos de pausa. Avance quando terminar a explicação.</p><dl><dt>ESPAÇO / ENTER / →</dt><dd>Próxima etapa; ao final, próximo slide</dd><dt>←</dt><dd>Etapa anterior; no início, volta ao slide anterior</dd><dt>↑</dt><dd>Etapa anterior da cena atual</dd><dt>1 — 6</dt><dd>Acesso direto a uma cena</dd><dt>F / ESC</dt><dd>Entrar / sair da tela cheia</dd><dt>R</dt><dd>Reiniciar a cena atual</dd><dt>H / ?</dt><dd>Ocultar controles / abrir esta ajuda</dd><dt>M</dt><dd>Alternar movimento reduzido</dd></dl><div className="mode"><button onClick={()=>setReduced(v=>!v)} aria-pressed={reduced}>Movimento reduzido: {reduced?'ligado':'desligado'}</button><button onClick={()=>{setHelp(false);void fullscreen()}}>Apresentar em tela cheia</button></div></div></div>}
 </div></main>;
}
