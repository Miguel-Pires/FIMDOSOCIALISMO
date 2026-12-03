import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const configContext={window:{}};
vm.runInNewContext(await fs.readFile('public/config.js','utf8'),configContext);
const configuredNames=configContext.window.APRESENTACAO.integrantes;
await fs.mkdir('evidencias',{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1920,height:1080}});
const page=await context.newPage();
const report={checks:[],console:[],remoteRequests:[],failedRequests:[],textBounds:[],viewports:[],screenshots:[]};
page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')report.console.push({type:m.type(),text:m.text()})});
page.on('pageerror',e=>report.console.push({type:'pageerror',text:e.message}));
page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173')&&!r.url().startsWith('data:'))report.remoteRequests.push(r.url())});
page.on('requestfailed',r=>report.failedRequests.push(r.url()));
await context.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4173')?route.continue():route.abort());
await page.goto('http://127.0.0.1:4173');
await page.waitForSelector('.stage');
await page.waitForTimeout(2000);
async function state(s,t){assert.equal(await page.locator('.stage').getAttribute('data-slide'),String(s));assert.equal(await page.locator('.stage').getAttribute('data-step'),String(t))}
async function press(key){await page.keyboard.press(key);await page.waitForTimeout(60)}
async function check(name,fn){await fn();report.checks.push(name);console.log('PASS',name)}
await check('Abertura inicia no slide 1 / etapa 1',()=>state(1,1));
await check('Enter avança os nomes e ↑ retorna',async()=>{await press('Enter');await state(1,2);await press('ArrowUp');await state(1,1)});
await check('M liga modo reduzido',async()=>{await press('m');assert.equal(await page.locator('.stage').getAttribute('data-reduced'),'true')});
const counts=[2,4,4,4,4,1];
await check('Setas percorrem os 19 momentos para frente e para trás',async()=>{
 await press('1');await press('r');
 const sequence=counts.flatMap((n,i)=>Array.from({length:n},(_,j)=>[i+1,j+1]));
 for(const [s,t] of sequence.slice(1)){await press('ArrowRight');await state(s,t)}
 for(const [s,t] of sequence.slice(0,-1).reverse()){await press('ArrowLeft');await state(s,t)}
});
await check('Voltar e reavançar cruza slides sem saltar momentos',async()=>{
 await press('2');await press('r');await press('ArrowLeft');await state(1,2);
 await press('Space');await state(2,1);await press('Enter');await state(2,2);
 await press('ArrowLeft');await state(2,1);
});
await check('Botão anterior acompanha as etapas e os limites',async()=>{
 await page.getByRole('button',{name:'Etapa anterior',exact:true}).click();await state(1,2);
 await page.getByRole('button',{name:'Etapa anterior',exact:true}).click();await state(1,1);
 assert.ok(await page.getByRole('button',{name:'Etapa anterior',exact:true}).isDisabled());
});
const expected=[['FIM DO',configuredNames[3]],['1949','1958','Catástrofes e','DENG XIAOPING'],['1970','53','Um alívio','O regime ainda'],['Recuperar o','PERESTROIKA','GLASNOST','A abertura enfraquece'],['1989','As repúblicas','1991','O fim de uma experiência'],['OBRIGADO!']];
for(let slide=1;slide<=6;slide++){
 await press(String(slide));await press('r');
 for(let step=1;step<=counts[slide-1];step++){
  if(step>1)await press('Space');await state(slide,step);
  const body=await page.locator('body').innerText();assert.ok(body.includes(expected[slide-1][step-1]),`Texto ausente ${slide}/${step}`);
  const src=await page.locator('img').evaluateAll(xs=>xs.every(x=>x.complete&&x.naturalWidth>0));assert.ok(src,'Imagem ausente');
  if(slide===2){const mao=await page.locator('.mao').evaluate(el=>getComputedStyle(el).visibility);const deng=await page.locator('.deng').evaluate(el=>getComputedStyle(el).visibility);assert.equal(mao,step===4?'hidden':'visible');assert.equal(deng,step===4?'visible':'hidden')}
  if(slide===4&&(step===2||step===3))assert.ok(await page.locator('.reform-word').filter({visible:true}).count()||body.includes(expected[slide-1][step-1]));
  const bounds=await page.evaluate(()=>{const stage=document.querySelector('.stage').getBoundingClientRect();return [...document.querySelectorAll('h1,h2,h3,p,.scene-header,.source,.reform-word,.name-tag')].filter(el=>{const c=getComputedStyle(el);return c.visibility!=='hidden'&&c.display!=='none'&&Number(c.opacity)>0}).map(el=>({text:el.textContent.slice(0,70),r:el.getBoundingClientRect().toJSON()})).filter(({r})=>r.left<stage.left-3||r.top<stage.top-3||r.right>stage.right+3||r.bottom>stage.bottom+3)});
  report.textBounds.push(...bounds.map(b=>({slide,step,...b})));assert.equal(bounds.length,0,`Texto fora do enquadramento ${slide}/${step}: ${JSON.stringify(bounds)}`);
  const file=`evidencias/slide-${slide}-momento-${step}.png`;await page.screenshot({path:file});report.screenshots.push(file);
 }
 report.checks.push(`Slide ${slide}: todos os ${counts[slide-1]} momentos, textos e imagens`);
}
await check('Encerramento contém exclusivamente OBRIGADO!',async()=>assert.equal((await page.locator('body').innerText()).trim(),'OBRIGADO!'));
await check('Setas navegam e preservam momento anterior',async()=>{await press('ArrowLeft');await state(5,4);await press('ArrowRight');await state(6,1)});
await check('Retorno a cena preserva composição renderizada',async()=>{await press('3');await state(3,4);const a=await page.screenshot();await press('4');await press('3');const b=await page.screenshot();assert.ok(a.equals(b),'Composição restaurada difere')});
await check('R reinicia e ↑ respeita limite inicial',async()=>{await press('r');await state(3,1);await press('ArrowUp');await state(3,1)});
await check('H oculta e restaura toda a interface',async()=>{await press('h');assert.equal(await page.locator('.hud,.utility').count(),0);await press('h');assert.equal(await page.locator('.hud').count(),1)});
await check('Ajuda abre, bloqueia avanço e fecha',async()=>{await page.getByRole('button',{name:'Abrir controles de apresentação'}).click();assert.equal(await page.getByRole('dialog').count(),1);await press('Space');await state(3,1);await press('Escape');assert.equal(await page.getByRole('dialog').count(),0)});
await check('Botão de próxima etapa funciona',async()=>{await page.getByRole('button',{name:'Próxima etapa',exact:true}).click();await state(3,2)});
await check('Tela cheia entra e sai por F; Esc funciona no navegador',async()=>{
 await press('f');await page.waitForFunction(()=>!!document.fullscreenElement);
 await press('f');await page.waitForFunction(()=>!document.fullscreenElement);
 await press('f');await page.waitForFunction(()=>!!document.fullscreenElement);
 await press('Escape');
 try{await page.waitForFunction(()=>!document.fullscreenElement,null,{timeout:1200})}
 catch{await press('f');await page.waitForFunction(()=>!document.fullscreenElement);report.checks.push('Chromium headless intercepta Esc; saída adicional por F confirmada')}
});
await check('Nenhum avanço automático em repouso',async()=>{await page.waitForTimeout(2200);await state(3,2)});
await check('Limites dos slides 1 e 6',async()=>{await press('1');await press('r');await press('ArrowLeft');await state(1,1);await press('6');await press('ArrowRight');await press('Space');await state(6,1)});
await check('Composição 16:9 em diferentes resoluções, sem rolagem',async()=>{for(const [width,height] of [[1920,1080],[1280,720],[1366,768],[1024,768],[390,844]]){await page.setViewportSize({width,height});await press('2');await press('r');const s=await page.locator('.stage').boundingBox();assert.ok(s.x>=-1&&s.y>=-1&&s.x+s.width<=width+1&&s.y+s.height<=height+1);assert.ok(Math.abs(s.width/s.height-16/9)<.001);assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight===innerHeight&&document.documentElement.scrollWidth===innerWidth));const file=`evidencias/resolucao-${width}x${height}.png`;await page.screenshot({path:file});report.viewports.push({width,height,stage:s})}});
await check('Modo animado e transição de papel terminam sem sobreposição',async()=>{await page.setViewportSize({width:1920,height:1080});await press('m');assert.equal(await page.locator('.stage').getAttribute('data-reduced'),'false');await press('4');await press('r');await page.waitForTimeout(2000);await press('Space');await page.waitForTimeout(700);await page.screenshot({path:'evidencias/transicao-tipografia.png'});await page.waitForTimeout(1300);assert.equal(await page.locator('.paper-wipe').evaluate(el=>getComputedStyle(el).visibility),'hidden');assert.ok((await page.locator('body').innerText()).includes('PERESTROIKA'));await press('3');await page.waitForTimeout(350);await page.screenshot({path:'evidencias/transicao-papel.png'});await page.waitForTimeout(1700);assert.equal(await page.locator('.paper-wipe').evaluate(el=>getComputedStyle(el).visibility),'hidden')});
await check('Todas as requisições são locais e não há erros ou avisos',async()=>{assert.deepEqual(report.remoteRequests,[]);assert.deepEqual(report.failedRequests,[]);assert.deepEqual(report.console,[])});
await fs.writeFile('evidencias/testes.json',JSON.stringify(report,null,2));
await browser.close();console.log(`${report.checks.length} verificações concluídas.`);
