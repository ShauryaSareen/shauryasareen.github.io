import {lab,compare} from './lab.mjs'
import {start,grid,choose,update,gain,prob} from './model.mjs'
import {bank} from './bank.mjs'
const main=document.querySelector('main'),$=id=>document.getElementById(id)
let frames=[start()],answers=[],mode='Curve',current,selected,options
function draw(k){
 const s=frames[k],n=answers.length
 $('value').textContent=s.mean.toFixed(1)
 $('bounds').textContent=s.lo+' – '+s.hi
 $('step').textContent=k?'Answer '+k+' of '+n:'Starting distribution'
 const curve=mode==='Curve'
 const X=t=>20+360*(t+80)/430
 const ticks=curve?[0,60,120,180,240,300]:Array.from({length:6},(_,i)=>i*2)
 let graph=''
 if(curve){
  const peak=Math.max(...s.weights,...frames[Math.max(0,k-1)].weights)
  const line=f=>grid.map((t,i)=>X(t)+','+(165-148*f.weights[i]/peak)).join(' ')
  graph='<polygon points="20,165 '+line(s)+' 380,165" fill="#cbe995" opacity=".18"/><polyline points="'+line(frames[Math.max(0,k-1)])+'" stroke="#b6cfc4" stroke-dasharray="4 5" fill="none" stroke-width="2"/><polyline points="'+line(s)+'" stroke="#dcf5ab" fill="none" stroke-width="3"/><path stroke="#fff" stroke-dasharray="3 3" d="M'+X(s.mean)+' 12V165"/>'
 }else{
  graph=[-40,100,240].map(t=>'<text x="0" y="'+(165-150*(t+80)/430)+'" font-size="10" fill="#c4dcd0">'+t+'</text>').join('')
  const points=frames.slice(0,k+1).map((f,i)=>[20+36*i,165-150*(f.mean+80)/430])
  graph+=points.map(([x,y],i)=>'<path stroke="#9abfae" stroke-width="4" d="M'+x+' '+(165-150*(frames[i].hi+80)/430)+'V'+(165-150*(frames[i].lo+80)/430)+'"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#e4fda4"/>').join('')+'<polyline fill="none" stroke="#e4fda4" stroke-width="2" points="'+points.join(' ')+'"/>'
 }
 $('plot').innerHTML=[15,65,115,165].map(y=>'<path stroke="#ffffff25" d="M20 '+y+'H380"/>').join('')+graph+ticks.map(t=>'<text fill="#d0e3d9" text-anchor="middle" x="'+(curve?X(t):20+36*t)+'" y="186" font-size="13">'+t+'</text>').join('')
 $('legend').textContent=curve?'Model units · Dashed curve shows the prior.':'Answers · Vertical bars show 95% credible intervals.'
 if(curve&&k){
 const before=frames[k-1],a=answers[k-1],l=grid.map(t=>a.ok?prob(t,a.item.b):1-prob(t,a.item.b))
 $('plot').insertAdjacentHTML('beforeend','<polyline fill="none" stroke="#ffbd86" stroke-width="1.7" points="'+grid.map((t,i)=>X(t)+','+(165-l[i]*148)).join(' ')+'"/>')
 let path=$('plot').querySelectorAll('polyline')[1]
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let ani=document.createElementNS('http://www.w3.org/2000/svg','animate');ani.setAttribute('attributeName','points');ani.setAttribute('from',$('plot').querySelector('polyline').getAttribute('points'));ani.setAttribute('to',path.getAttribute('points'));ani.setAttribute('dur','.45s');path.append(ani);ani.beginElement()}
 $('legend').textContent='Dashed = previous · peach = likelihood (0–1) · lime = updated distribution. Difficulty '+a.item.b+'. Change in variance '+(before.sd**2-s.sd**2).toFixed(1)+'.'
 }
 $('plot').setAttribute('aria-label',mode+' at step '+k+', mean '+s.mean.toFixed(1)+', interval '+s.lo+' to '+s.hi)
}
function test(){
 const n=answers.length,done=n===10
 if(!done&&!current){
  current=choose(frames[n],bank.filter(i=>!answers.some(a=>a.item===i)))
  options=[...current.options]
  for(let i=4;i;i--){let j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
 }
 main.innerHTML=`<h1>Adaptive vocabulary</h1><p>Choose the closest meaning. Each answer shapes the next question.</p>
 <div class="columns"><section class="card"><div class="line"><span class="eyebrow">${done?'Complete':'Question '+String(n+1).padStart(2,'0')+' / 10'}</span><button class="link muted" id="reset">Restart</button></div>
 <div class="track">${Array.from({length:10},(_,i)=>'<i class="'+(i<n?'done':i===n?'now':'')+'"></i>').join('')}</div>
 ${done?`<h2>${answers.filter(a=>a.ok).length} of 10 correct</h2><p>Review your answers below. Repeating familiar words can raise your score.</p><button class="primary" id="again">Try again ↻</button>${answers.map(a=>`<div class="review"><b class="${a.ok?'':'bad'}">${a.ok?'✓':'✗'} ${a.item.word}</b> · ${a.item.options[0]}${a.ok?'':'<small>You chose '+a.response+'</small>'}</div>`).join('')}`:
 `<h2 class="word" tabindex="-1">${current.word}</h2><p>Which definition fits best?</p>${options.map((v,i)=>`<button class="opt" aria-pressed="${v===selected}"><b>${'ABCDE'[i]}</b>${v}</button>`).join('')}<div class="line actions"><small>One answer per word</small><button id="next" class="primary" ${selected?'':'disabled'}>${n===9?'See results':'Next word'} →</button></div>`}
 </section><aside><div class="card dark"><div class="line"><span class="eyebrow">Ability estimate</span><div class="switch">${['Curve','History'].map(m=>'<button class="'+(mode===m?'on':'')+'">'+m+'</button>').join('')}</div></div>
 <div class="line"><span id="value" class="stat"></span><div><small>95% credible interval</small><div id="bounds"></div></div></div>
 <svg id="plot" role="img" viewBox="0 0 400 195"></svg><small id="legend"></small><p class="line muted"><span id="step"></span><span>Replay</span></p><input type="range" id="replay" aria-label="Replay answers" min="0" max="${n}" value="${n}" ${n?'':'disabled'}></div>
 <div class="info"><h3>Reading the estimate</h3>${!done?`<p>The next item has the largest expected drop in variance among remaining words ( ${gain(frames[n],current.b).toFixed(1)} units² ).</p>`:""}<p>${n?'The curve shows which values fit your answers. A tighter curve indicates less uncertainty.':'Everyone starts at 120. This is a modelling assumption before you answer any questions.'} The scale is experimental and has no IQ or percentile interpretation.</p><a href="#method">How scoring works →</a> · <a href="#lab">Try the model lab →</a></div></aside></div>`
 $('replay').oninput=e=>draw(+e.target.value)
 document.querySelectorAll('.switch button').forEach(b=>b.onclick=()=>{
  mode=b.textContent;document.querySelectorAll('.switch button').forEach(x=>x.classList.toggle('on',x===b));draw(+$('replay').value)
 })
 draw(n)
 function reset(){frames=[start()];answers=[];current=selected=null;mode='Curve';test();scrollTo(0,0)}
 $('reset').onclick=()=>{if(!n||confirm('Clear this attempt?'))reset()}
 if(done){$('again').onclick=reset;return}
 const buttons=document.querySelectorAll('.opt')
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  selected=options[i];buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));$('next').disabled=false
 })
 $('next').onclick=()=>{
  if(!selected||n!==answers.length)return
  const ok=selected===current.options[0]
  answers.push({item:current,response:selected,ok})
  frames.push(update(frames[n],current.b,ok));current=selected=null;test()
  main.querySelector('.word')?.focus({preventScroll:true});scrollTo(0,0)
 }
}
function route(){
 const tab=location.hash.slice(1)||'test'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+tab))
 scrollTo(0,0)
 if(tab==='method')main.innerHTML=`<article><h1>Inside the model</h1><p>This ten-word demo uses the Lexicon Studio response model. Each answer changes both the estimate and the next word. An incorrect answer to a relatively easy question usually shifts the curve further left than missing a difficult one.</p>
 <h2>01 &nbsp; Predict a response</h2><p>θ is a possible vocabulary rating. Each word has an illustrative difficulty b. A five-choice question has a guessing floor of 0.20. At θ = b the model predicts a 60% chance of a correct answer.</p><code>P(correct | θ, b) = 0.2 + 0.8 / (1 + exp((b − θ) / 15))</code>
 <h2>02 &nbsp; Update the curve</h2><p>The starting curve is a normal distribution with mean 120 and standard deviation 35, evaluated every 0.5 units from −80 to 350. For a correct answer multiply every weight by its predicted probability. For an error use the complementary probability. Divide by the new total.</p><code>w′(θ) ∝ w(θ) × P(θ)ʸ × (1 − P(θ))¹⁻ʸ</code><p>Here y is 1 for correct and 0 for incorrect. The reported estimate is the weighted mean. The central 95% interval runs between the 2.5th and 97.5th percentiles of these weights.</p>
 <h2>03 &nbsp; Pick the next word</h2><p>For every unused question we calculate the expected reduction in variance, averaging over both possible outcomes. Choose the largest gain. Here m is the current weighted average of P.</p><code>Gain = Cov(θ, P)² / [m (1 − m)]</code><p>This uses the full grid and the unrounded mean. Each word appears at most once in a run.</p>
 <h2>04 &nbsp; Interpret with care</h2><p>These 30 questions use hand-assigned difficulties. The model assumes independent responses given ability and fixed guessing and slope parameters. Familiarity, language background and distractor quality can violate those assumptions. This demonstration has no population norms or diagnostic use.</p><a href="#results">Explore simulation results →</a></article>`
 else if(tab==='lab')lab(main,frames.at(-1))
 else if(tab==='compare')compare(main)
 else if(tab==='results')results()
 else test()
}
async function results(){
 main.innerHTML='<article><h1>Simulation results</h1><p>Loading results…</p></article>'
 try{
 const data=await (await fetch('results.json')).json()
 if(location.hash!=='#results')return
 main.innerHTML=`<article><h1>140,000 simulated tests</h1><p><a href="#compare">Compare adaptive, fixed and random forms →</a></p><p>We simulated 10,000 ten-word sessions at each of seven fixed ability values in two scenarios. Every session used the same adaptive rule as the demo. No human responses were used.</p>
 <label>Scenario &nbsp; <select id="scenario"><option value="0">Matched difficulties</option><option value="10">Words 10 units harder</option></select></label>
 <h2>How often did the interval cover the true value?</h2><table><thead><tr><th>True θ</th><th>Bias</th><th>RMSE</th><th>Width</th><th>Coverage</th></tr></thead><tbody id="rows"></tbody></table><p id="detail"></p>
 <p>Bias is the average signed error. RMSE gives the typical error in model units, with extra weight on larger errors. Width is the mean span of the 95% credible interval. Coverage counts how often that interval included the simulated ability.</p><h2>Verification</h2><p>A separate Python calculation reproduced all 2,047 possible estimate states, including every final answer pattern. Simulations test the mathematics under assumptions. Real readers are needed to calibrate item difficulty.</p><a href="results.json">Raw results (JSON)</a> · <a href="#method">Read the method</a></article>`
 const show=()=>{
 $('rows').innerHTML=data.filter(d=>d.offset===+$('scenario').value).map(d=>'<tr>'+[d.theta,d.bias,d.rmse,d.width,d.coverage+'%'].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
 $('detail').textContent=+$('scenario').value?'When every item was 10 units harder than assumed, coverage at 190 fell to 78.63%. Difficulty calibration matters.':'At 120, coverage was 96.14%. At 190 it dropped to 91.11%. With only ten responses, the prior pulls extreme estimates toward the centre.'
 }
 $('scenario').onchange=show;show()
 }catch{if(location.hash==='#results')main.innerHTML='<p>Could not load the simulation file. Refresh to retry.</p>'}
}
window.onhashchange=route;route()
