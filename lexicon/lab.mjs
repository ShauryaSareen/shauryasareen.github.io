import {evaluate,sample} from './compare.mjs'
import {grid,start,update,prob,gain} from './model.mjs'
import {bank} from './bank.mjs'
const $=id=>document.getElementById(id)
function dial(id,title,min,max,step,value){
 return `<label for="${id}"><span class="line">${title} <output id="${id}Value">${value}</output></span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
}
function listen(ids,fn){
 const draw=()=>fn(...ids.map(id=>{const v=+$(id).value;$(id+'Value').value=v;return v}))
 for(const id of ids)$(id).oninput=draw
 draw()
}
const f=x=>x.toFixed(2)
export function lab(main,frame){
 main.innerHTML=`<div class="eyebrow">Measurement lab &nbsp; / &nbsp; 01</div><h1>What can one word tell us?</h1>
 <p>Move the difficulty slider to compare the two possible answers. The starting curve can come from your current assessment.</p>
 <div class="columns"><section class="card">
 <label>Starting distribution <select id="from"><option>Initial prior</option><option>Current assessment</option></select></label>
 ${dial('diff','Word difficulty',48,193,5,123)}
 ${dial('ability','Hypothetical ability',40,210,1,120)}
 <p id="ptext"></p>
 <svg id="response" viewBox="0 0 400 180" role="img" aria-label="Model probability of a correct response as ability increases"></svg>
 <small>Ability in model units · Horizontal guide marks random guessing at 20%.</small>
 </section><section class="card dark"><div class="eyebrow">Before and after</div>
 <div class="stat" id="prior"></div><small>Starting mean · dashed curve</small>
 <svg id="curves" viewBox="0 0 400 180" role="img" aria-label="Starting distribution and distributions after a correct or incorrect response"></svg>
 <div id="after" aria-live="polite"></div></section></div>
 <section class="card foot"><h3>Why choose this difficulty?</h3><p id="explain"></p><a href="#compare">Compare three ways to choose items →</a></section>`
 function redraw(b,t){
 const s=$('from').selectedIndex?frame:start(),yes=update(s,b,true),no=update(s,b,false)
 const x=u=>28+361*(u-40)/170,y=p=>143-p*130
 const pts=Array.from({length:171},(_,i)=>x(i+40)+','+y(prob(i+40,b))).join(' ')
 const predicted=prob(t,b)
 $('ptext').textContent='At ability '+t+', the model predicts a '+f(100*predicted)+'% chance of answering correctly.'
 $('response').innerHTML=[0,.2,.6,1].map(p=>`<text x="0" y="${y(p)+4}" font-size="11">${100*p}%</text><path stroke="#abc1b7" d="M28 ${y(p)}H390" stroke-dasharray="${p===.2?'4 3':'0'}"/>`).join('')+`<polyline stroke="#14614b" stroke-width="3" fill="none" points="${pts}"/><path stroke="#b55521" d="M${x(t)} 143V${y(predicted)}"/><circle cx="${x(t)}" cy="${y(predicted)}" r="6" fill="#b55521"/>`+[40,80,120,160,200].map(u=>`<text x="${x(u)}" y="164" font-size="12" text-anchor="middle">${u}</text>`).join('')
 const peak=Math.max(...s.weights,...yes.weights,...no.weights)
 $('prior').textContent=f(s.mean)
 $('curves').innerHTML=[s,no,yes].map((z,j)=>`<polyline stroke="${['#fff','#ffbc91','#d8f79e'][j]}" stroke-width="${j?3:1.5}" stroke-dasharray="${j?'0':'5 4'}" fill="none" points="${z.weights.map((w,i)=>15+370*i/860+','+(145-131*w/peak)).join(' ')}"/>`).join('')+[0,100,200,300].map(u=>`<text x="${15+370*(u+80)/430}" y="167" text-anchor="middle" fill="#fff" font-size="12">${u}</text>`).join('')
 $('after').innerHTML=[yes,no].map((z,i)=>`<p style="color:${i?'#ffbc91':'#d8f79e'}">${i?'Incorrect':'Correct'} · mean ${f(z.mean)}<br>95% interval &nbsp; ${z.lo} – ${z.hi}</p>`).join('')
 let best=Math.max(...bank.map(q=>gain(s,q.b))),g=gain(s,b)
 $('explain').textContent='Expected variance reduction is '+f(g)+' squared units here, versus '+f(best)+' at the best of all 30 difficulties. The quiz excludes words already shown. This lab allows every difficulty. Moving hypothetical ability affects the response probability only. The posterior integrates over all possible abilities.'
 }
 $('from').onchange=()=>$('diff').oninput()
 listen(['diff','ability'],redraw)
}
let forms
export async function compare(main){
 main.innerHTML='<p>Loading the 32 test designs…</p>'
 try{forms??=await (await fetch('forms.json')).json()}catch{if(location.hash==='#compare')main.innerHTML='<p>Comparison data unavailable. Reload or open the offline edition.</p>';return}
 if(location.hash!=='#compare')return
 main.innerHTML=`<div class="eyebrow">Measurement lab &nbsp; / &nbsp; 02</div><h1>Does adapting help?</h1><p>Hold the scorer fixed. Change how a synthetic respondent answers, then compare three ten-word tests.</p>
 <div class="sim"><section class="card"><div class="eyebrow">Response assumptions</div>
 ${dial('theta','True ability',40,210,1,120)}${dial('offset','Difficulty shift',-30,30,1,0)}${dial('scale','Logistic scale',5,35,1,15)}${dial('floor','Lower asymptote',0,.4,.01,.2)}
 <small>A positive shift makes words harder. A larger scale flattens the response curve. The scorer still assumes 0 shift, scale 15 and floor 0.20.</small>
 <div class="buttons"><button id="baseline">Reset</button><button id="hard">Harder at 190</button></div></section>
 <div class="card"><div class="eyebrow">Root mean squared error · lower is better</div><div id="bars"></div>
 <table><thead><tr><th>Selection</th><th>Bias</th><th>Width</th><th>Coverage</th></tr></thead><tbody id="metrics"></tbody></table>
 <p id="finding" aria-live="polite"></p><button id="download" class="primary">Save these results ↓</button></div></div>
 <section class="card foot"><h3>How close does a sample get?</h3>
<p>Compare simulated sessions with the path sums above. A larger sample usually reduces sampling noise. Changing the seed generates another reproducible run.</p>
<div class="buttons"><label>Sessions per method <select id="size"><option>100</option><option>1000</option><option selected>10000</option><option>100000</option></select></label>
<label>Seed <input type="number" min="0" max="4294967295" step="1" id="seed" value="20261231" required></label>
<button class="primary" id="run">Simulate</button></div>
<div id="sampled" aria-live="polite"></div></section>
<section class="card foot"><h3>What’s being compared?</h3>
 <p><b>Adaptive</b> chooses the next unused item with the largest expected drop in variance. <b>Fixed</b> uses ten evenly spaced difficulties from 53 to 188. <b>Random forms</b> pools 30 seeded ten-word sets sampled without replacement within each form.</p>
 <p>Each design has 1,024 answer paths. We sum their probabilities instead of sampling respondents. Results are exact for these forms up to numerical precision. Other random forms could give different results. No learner data were used.</p>
 <p>Bias is average signed error. Width measures the mean span of the 95% interval. Coverage is the chance it contains the chosen true ability. A short interval can still miss the truth.</p>
 <div class="buttons"><a href="comparison.csv" download>105-row benchmark ↓</a><a href="Lexicon-Report.pdf">Technical report ↗</a><a href="#results">Original simulations →</a></div></section>`
 function draw(theta,offset,scale,floor){
 $('sampled').replaceChildren()
 $('size').onchange=$('seed').oninput=()=>$('sampled').replaceChildren()
 $('run').onclick=()=>{
  if(!$('seed').reportValidity())return
  const n=+$('size').value,seed=+$('seed').value
  const sim=sample(forms,theta,offset,scale,floor,n,seed)
  $('sampled').innerHTML='<table><thead><tr><th>Selection</th><th>RMSE</th><th>Exact RMSE</th><th>Coverage</th></tr></thead><tbody>'+sim.map((r,i)=>'<tr><td>'+r.policy+'</td><td>'+f(r.rmse)+'</td><td>'+f(rows[i].rmse)+'</td><td>'+f(r.coverage)+'%</td></tr>').join('')+'</tbody></table><p>'+n.toLocaleString()+' sessions per method · Seed '+seed+' · Coverage standard error at most '+f(50/Math.sqrt(n))+' percentage points per method under independent sampling.</p><button class="link" id="sampleCSV">Save simulation CSV ↓</button>'
  $('sampleCSV').onclick=()=>{
   const data=['theta,offset,scale,floor,sessions_per_policy,seed,policy,bias,rmse,mean_width,coverage_pct',...sim.map(r=>[theta,offset,scale,floor,n,seed,r.policy,r.bias,r.rmse,r.width,r.coverage].join(','))].join('\n')
   let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download='lexicon-sample.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
 }
 let rows=evaluate(forms,theta,offset,scale,floor),max=Math.max(...rows.map(x=>x.rmse))
 $('bars').innerHTML=rows.map((r,i)=>`<div class="line"><span>${r.policy}</span><b>${f(r.rmse)}</b></div><div class="rail"><div style="width:${100*r.rmse/max}%;background:${['#176348','#819d67','#bd754c'][i]}"></div></div>`).join('')
 $('metrics').innerHTML=rows.map(r=>`<tr><td>${r.policy}</td><td>${f(r.bias)}</td><td>${f(r.width)}</td><td>${f(r.coverage)}%</td></tr>`).join('')
 const delta=100*(rows[0].rmse/rows[1].rmse-1)
 $('finding').textContent='At '+theta+', adaptive RMSE is '+f(Math.abs(delta))+'% '+(delta>0?'higher':'lower')+' than fixed RMSE. The adaptive interval misses the true value on '+f(100-rows[0].coverage)+'% of paths by probability.'
 $('download').onclick=()=>{
 let data=['theta,offset,scale,floor,policy,bias,rmse,mean_width,coverage_pct',...rows.map(r=>[theta,offset,scale,floor,r.policy,r.bias,r.rmse,r.width,r.coverage].join(','))].join('\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download='lexicon-scenario.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 }
 let ids=['theta','offset','scale','floor'];listen(ids,draw)
 for(const [id,values] of [['baseline',[120,0,15,.2]],['hard',[190,10,15,.2]]])$(id).onclick=()=>{ids.forEach((x,i)=>$(x).value=values[i]);$('theta').oninput()}
}
