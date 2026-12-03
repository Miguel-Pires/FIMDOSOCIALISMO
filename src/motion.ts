import gsap from 'gsap';
import {SplitText} from 'gsap/SplitText';
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';
import {CustomEase} from 'gsap/CustomEase';
import {MorphSVGPlugin} from 'gsap/MorphSVGPlugin';
gsap.registerPlugin(SplitText,DrawSVGPlugin,CustomEase,MorphSVGPlugin);
CustomEase.create('cinema','0.22,0.65,0.15,1');

export function buildScene(root:HTMLElement,id:number,count:number){
 const q=gsap.utils.selector(root);
 const tl=gsap.timeline({paused:true,defaults:{duration:.9,ease:'cinema'}});
 const splits:SplitText[]=[];
 if(id===5){
  const title=new SplitText(q('.closing-title'),{type:'chars',charsClass:'closing-letter',aria:'auto'});
  splits.push(title);
  tl.to(q('.closing-ghost'),{autoAlpha:0,y:-22,scale:1.04,duration:.85,ease:'power2.inOut'},0);
  tl.from(q('.camera'),{scale:1.035,duration:2,ease:'power2.out'},0);
  tl.from(title.chars,{autoAlpha:0,y:44,rotationX:-24,stagger:.045,duration:1.1,ease:'cinema'},.28);
  tl.from(q('.closing-rule'),{scaleX:0,autoAlpha:0,transformOrigin:'center',stagger:.12,duration:1.35},.35);
  tl.from(q('.closing-mark'),{scaleX:0,transformOrigin:'left',duration:.7},1.05);
  tl.addLabel('step-0',tl.duration());
  return {tl,dispose:()=>{splits.forEach(s=>s.revert());tl.kill()}};
 }
 q('.kinetic').forEach((el)=>{const s=new SplitText(el,{type:'words',wordsClass:'title-word',aria:'auto'});splits.push(s);tl.from(s.words,{y:100,rotationX:-20,autoAlpha:0,stagger:.09,duration:1.2},.15)});
 tl.from(q('.camera'),{scale:1.06,x:-18,y:13,duration:1.7,ease:'power2.out'},0);
 if(q('.depth-back').length)tl.from(q('.depth-back'),{scale:1.08,x:35,rotation:3,duration:1.6},0);
 if(q('.depth-mid').length)tl.from(q('.depth-mid'),{y:80,rotation:-6,duration:1.3},.1);
 if(q('.depth-front:not(.deng)').length)tl.from(q('.depth-front:not(.deng)'),{y:100,x:-35,autoAlpha:0,duration:1.4},.25);
 if(q('.paper-depth').length)tl.from(q('.paper-depth'),{y:-65,rotation:-7,duration:1.4},.05);
 if(q('.intro-in').length)tl.from(q('.intro-in'),{autoAlpha:0,y:18,stagger:.15},.7);
 const phases=q('[data-phase]');
 phases.forEach(el=>{if(Number(el.getAttribute('data-phase'))>0)gsap.set(el,{autoAlpha:0})});
 if(id===1)gsap.set(q('.deng'),{autoAlpha:0,x:-90});
 if(id===3)gsap.set(q('.reform-connection'),{autoAlpha:0});
 const lines=q('.ink-line');if(lines.length)tl.fromTo(lines,{drawSVG:'0%'},{drawSVG:'100%',duration:1.1,stagger:.15},.55);
 tl.addLabel('step-0',Math.max(1.85,tl.duration()));
 for(let step=1;step<count;step++){
  const begin=tl.duration()+.12;
  const prev=q(`[data-phase="${step-1}"]`),next=q(`[data-phase="${step}"]`);
  if(prev.length)tl.to(prev,{autoAlpha:0,y:-18,duration:.35,ease:'power2.in'},begin);
  if(next.length)tl.fromTo(next,{autoAlpha:0,y:45,clipPath:'inset(0 0 100% 0)'},{autoAlpha:1,y:0,clipPath:'inset(0 0 0% 0)',duration:.95,immediateRender:false},begin+.2);
  if(next.length)tl.set(next,{clipPath:'none'},begin+1.16);
  tl.to(q('.camera'),{x:step%2===0?-6:6,y:step%2===0?0:-3,scale:1+step*.003,duration:1.25},begin);
  if(id===0){tl.fromTo(q('.names>div'),{y:35,autoAlpha:0},{y:0,autoAlpha:1,stagger:.12,immediateRender:false},begin+.2);tl.to(q('.opening-photo'),{x:-15,rotation:6,duration:1.2},begin)}
  if(id===1){
   if(step===1)tl.to(q('.china-document'),{rotation:3,x:20,y:-18,duration:1.2},begin);
   if(step===2)tl.to(q('.red-disc'),{scale:.92,x:12,duration:1.1},begin);
   if(step===3){tl.to(q('.mao'),{x:-160,autoAlpha:0,duration:.9},begin);tl.to(q('.deng'),{x:0,autoAlpha:1,duration:1.1},begin+.2);tl.to(q('.red-disc'),{scale:1.04,x:25},begin);tl.to(q('.china-document'),{y:-50,rotation:-3},begin);tl.to(q('.china-arrow path'),{morphSVG:'M8 88C150 118 240 10 415 40M383 15L420 39L392 70',duration:1.2},begin)}
  }
  if(id===2&&step===1){tl.fromTo(q('.energy-bar'),{scaleX:0},{scaleX:1,duration:1.3,immediateRender:false},begin+.45);tl.fromTo(q('.stat-paper'),{rotation:-5,scale:.9},{rotation:2,scale:1,immediateRender:false,duration:1.2},begin+.1)}
  if(id===3){
   if(step<3){const el=q(`[data-phase="${step}"] .reform-word`);const s=new SplitText(el,{type:'chars',aria:'auto'});splits.push(s);tl.fromTo(s.chars,{y:85,rotationX:-60,autoAlpha:0},{y:0,rotationX:0,autoAlpha:1,stagger:.035,duration:.8,immediateRender:false},begin+.15)}
   if(step===3){tl.to(q('.reform-connection'),{autoAlpha:.8},begin+.3);tl.fromTo(q('.reform-connection .ink-line'),{drawSVG:'0%'},{drawSVG:'100%',duration:1.3,immediateRender:false},begin+.3);tl.to(q('.reform-cut'),{y:20,scale:.98},begin)}
  }
  if(id===4){
   if(step===1)tl.to(q('.collapse-berlin'),{autoAlpha:.12,scale:1.12,duration:1.2},begin);
   if(step===2){tl.fromTo(q('.year-1991'),{scale:1.6,y:95},{scale:1,y:0,duration:1.5,immediateRender:false},begin+.1);tl.fromTo(q('.shattered .map-piece'),{x:0,y:0,rotation:0},{x:(i)=>((i%5)-2)*45,y:(i)=>((i%3)-1)*60,rotation:(i)=>(i%2?1:-1)*7,duration:1.6,stagger:.025,immediateRender:false},begin+.2)}
   if(step===3){tl.to(q('.collapse-title, .collapse-timeline'),{autoAlpha:0,duration:.4},begin);tl.fromTo(q('.conclusion'),{rotation:-4,scale:.91},{rotation:0,scale:1,duration:1.2,immediateRender:false},begin+.15);tl.fromTo(q('.conclusion-rule'),{scaleX:0},{scaleX:1,duration:1,immediateRender:false},begin+.5)}
  }
  tl.addLabel(`step-${step}`,tl.duration()+.05);
 }
 return {tl,dispose:()=>{splits.forEach(s=>s.revert());tl.kill()}};
}
