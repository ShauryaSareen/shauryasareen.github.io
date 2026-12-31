import {choose,grid,gain,prob,start,update} from '/lexicon/model.mjs'
import {bank} from '/lexicon/bank.mjs'
const id=s=>document.getElementById(s)
let tick
id('raceStart').onclick=async()=>{
 clearInterval(tick)
 const forms=await (await fetch('forms.json')).json()
 let models=[start(),start(),start()],indices=[1,1,1],t=0,seed=147
 function run(){
 let text=''
 seed=seed*16807%2147483647
 models=models.map((s,j)=>{
 let f=forms[j][0],i=f.length===10?f[t]:f[indices[j]-1],b=bank[i].b,yes=seed/2147483647<prob(120,b)
 indices[j]=2*indices[j]+Number(yes)
 let next=update(s,b,yes),mx=Math.max(...next.weights)
 text+='<div>'+['Adaptive','Fixed','One random form'][j]+' · '+next.mean.toFixed(1)+' · 95% interval '+next.lo+'–'+next.hi+'<svg viewBox="0 0 410 60" style="width:100%;display:block" role="img" aria-label="Posterior distribution"><path stroke="#a85d37" d="M191 0V60"/><polyline fill="none" stroke="#424cc7" stroke-width="2" points="'+next.weights.map((w,k)=>[410*k/860,57-54*w/mx]).join(' ')+'"/></svg></div>'
 return next})
 id('raceView').innerHTML='<p>Question '+(++t)+' of 10 · true ability 120</p>'+text
 if(t===10)clearInterval(tick)
 }
 run();tick=setInterval(run,850)
}
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea')||e.repeat)return;let i='abcde'.indexOf(e.key.toLowerCase());if(i>=0)document.querySelectorAll('.opt')[i]?.click()})
id('focusMode').onclick=()=>{document.body.classList.toggle('quiet');id('focusMode').textContent=document.body.classList.contains('quiet')?'Show analysis':'Focus mode'}
window.addEventListener('hashchange',()=>{document.body.classList.remove('quiet');id('focusMode').textContent='Focus mode'})
