const gold='#ffbf69',blue='#84c7ff',red='#ff7975',ink='#101b31',white='#f4f7ff',tau=2*Math.PI,range=n=>Array.from({length:n},(_,i)=>i),polar=(i,n,r=79)=>[240+r*Math.sin(i*tau/n),112-r*Math.cos(i*tau/n)]
function svg(content,label,h=224){return `<svg class="diagram" role="img" aria-label="${label}" viewBox="0 0 480 ${h}">${content}</svg>`}
const line=([x,y],[a,b],c=blue,w=2)=>`<path d="M${x},${y}L${a},${b}" fill="none" stroke="${c}" stroke-width="${w}"/>`, dot=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${blue}" />`,label=([x,y],s,c=white,z=17)=>`<text x="${x}" y="${y+z*.34}" font-size="${z}" font-family="monospace" fill="${c}" text-anchor="middle">${s}</text>`
function beads(w){return dot([240,112],78,'none')+[...w].map((v,i)=>dot(polar(i,w.length),18,v==1?gold:ink)+label(polar(i,w.length),v,v==1?ink:white)).join('')}
function poly(n,t,step){
 let perm=x=>x.length===1?[x]:[...x].flatMap(c=>perm(x.replace(c,'')).map(y=>c+y))
 let words=n===4?perm('1234'):range(8).map(i=>(i^(i>>1)).toString(2).padStart(3,'0'))
 let pts=words.map(w=>{let [a,b,c,d]=[...w].map(Number),[x,y,z]=n===4?[(a-b)*16,(a+b-2*c)*9.24,(a+b+c-3*d)*6.53]:[a*103-51,b*103-51,c*103-51],u=x*Math.cos(t)-z*Math.sin(t),v=x*Math.sin(t)+z*Math.cos(t);return [240+u,y*.84+v*.48+109]})
 let s=''
 words.forEach((w,i)=>words.slice(i+1).forEach((v,j)=>{let k=i+j+1,ix=[...w].map((x,l)=>x==v[l]?-1:l).filter(x=>x>=0)
 if(n===4?ix.length===2&&Math.abs(ix[0]-ix[1])===1:ix.length===1)s+=line(pts[i],pts[k],n===4?[blue,gold,red][ix[0]]:'#496186',2)}))
 if(n===3)for(let i=0;i<step;i++)s+=line(pts[i],pts[(i+1)%8],gold,4)
 return s+pts.map((p,i)=>dot(p,n===4?4:7,i===step%8?red:white)+(n===3?label([p[0]+(p[0]<240?-29:29),p[1]],words[i],white,14):'')).join('')
}
function film(){
 let f=document.getElementById('cinema');if(!f)return
 f.innerHTML='<div id="sceneArt"></div><output id="spoken"></output><input id="scrub" type="range" min="0" max="54" step=".1" value="0" aria-label="Animation time"><button id="goFilm">Play · 54s</button> <button id="restartFilm">Replay</button>'
 let r=f.querySelector('input'),btn=f.querySelector('button'),playing=false,t0=0,quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
 function draw(t){
 let part=Math.floor(t/9),k=Math.min(7,Math.floor(t%9)),v=part===0?k:k^(k>>1),binary=x=>x.toString(2).padStart(3,'0'),a=binary(v),b=binary(part===0?(k+1)%8:v^((k+1)%8)^(((k+1)%8)>>1)^v),m=part<2?label([240,44],part?'GRAY ORDER':'BINARY ORDER',blue)+[...a].map((x,i)=>label([160+i*80,95],x,white,48)+line([160+i*80,128],[160+i*80,144],x===b[i]?blue:gold)+label([160+i*80,180],b[i],x===b[i]?white:gold,48)).join(''):part===4?beads(binary(v)+'01'):poly(part===5?4:3,t*.36,part===2?0:part===3?Math.floor(t%9):8)
 f.querySelector('#sceneArt').innerHTML=svg(m,'Gray code introduction')
 f.querySelector('output').textContent=['Count from zero. Watch 011 become 100. Three digits change at once.','Reorder the same eight words. Only the gold digit changes at each step.','Give each digit an axis. The eight possible words are now the corners of a cube.','Trace one edge per change. Can you get back to the beginning after visiting every corner once?','Bend a word into a necklace. If you rotate it, should it count as a new word?','Replace bits with four objects. Each edge swaps neighbours. Can you use each colour equally often?','Try one move below. Then see how the question changes across the fifteen papers.'][part]
 }
 function tick(){if(!playing)return;let t=Math.min(54,(performance.now()-t0)/1000);r.value=t;draw(t);if(t<54)requestAnimationFrame(tick);else stop()}
 function stop(){playing=false;btn.textContent=+r.value===54?'Replay':'Play'}
 btn.onclick=()=>{if(playing)return stop();if(+r.value===54)r.value=0;playing=true;t0=performance.now()-1000*r.value;btn.textContent='Pause';tick()}
 r.oninput=()=>{stop();draw(+r.value)};f.lastElementChild.onclick=()=>{r.value=0;r.oninput();btn.click()};draw(0)
}
film()
function scan(w,k,i){
 let pad='0'.repeat(k-1),s=pad+w+pad,dx=420/s.length,start=30+i*dx
 return svg(`<rect x="${start}" y="23" width="${k*dx}" height="48" rx="4" stroke="${gold}" stroke-width="3" fill="#483c32"/>`+[...s].map((v,j)=>label([30+(j+.5)*dx,46],v,j<pad.length||j>=pad.length+w.length?'#9eafc7':white,23)).join('')+label([240,102],'Window '+(i+1)+'   →   '+s.slice(i,i+k),gold,22),'Zero-padded board',128)
}
function scanBoard(w,k){
 let box=document.getElementById('scanner');box.innerHTML='<div></div><label>Slide the gold frame <input type="range" aria-label="Window position" min="0" max="'+(w.length+k-2)+'" value="'+Math.max(0,w.indexOf('1'))+'"></label><p>Dim zeros outside the board never change. Every word in the moving frame counts, even if you never slide it yourself.</p>'
 let r=box.querySelector('input');r.oninput=()=>box.firstChild.innerHTML=scan(w,k,+r.value);r.oninput()
}
function diagram(key,i){
 let no=Object.keys(lessons).sort((a,b)=>papers.find(p=>p.doi==a).dir.localeCompare(papers.find(p=>p.doi==b).dir)).indexOf(String(key))+1
 let [,frames]=lessons[key],w=frames[i],m='',n=w.length
 if([1,3,7,9,12].includes(no))m=beads(w)+(no===7?label([78,108],'weight '+[...w].filter(x=>+x).length,gold):no===9?label([76,108],'offset '+i,gold):'')
 else if(no===4)m=[...w].map((x,k)=>dot([112+64*k,105],24,+x?gold:ink)+label([112+64*k,105],x,+x?ink:white)).join('')+label([240,170],['Original','Reflection','Complement'][i])
 else if(no===8||no===13)return scan(w,3,i)
 else if(no===10)m=[['15 bits',32760,32768],['18 bits',262080,262144]].map(([name,x,y],j)=>label([240,42+j*90],name+'   '+x+' of '+y,white)+line([40,78+j*90],[440,78+j*90],'#485470',16)+line([40,78+j*90],[40+400*x/y,78+j*90],j==i?gold:blue,16)).join('')
 else if(no===15)m=[0,1].map(k=>{let p=range(4).map(j=>[polar(j,4,65)[0]+(k?112:-112),polar(j,4,65)[1]]);return p.map((a,j)=>{let to=(j+2*Number(w[j%2])+(k?3:1))%4;return line(a,p[to],j%2?blue:gold,4)+label([a[0],a[1]-20],(j+1)+'→'+(to+1))}).join('')+p.map((a,j)=>dot(a,12,ink)+label(a,j+1)).join('')}).join('')
 else if(no===14)m=frames.map((s,j)=>line(polar(j,6),polar(j+1,6),j===0||j===2?gold:blue,4)).join('')+frames.map((s,j)=>label(polar(j,6),s,j===i?red:white)).join('')
 else{
 let pos=range(n).map(j=>no===5?[[240,48],[125,160],[355,160]][j]:no===6?[[60,60],[165,60],[270,60],[385,60],[165,165]][j]:[240+(j-(n-1)/2)*95,105])
 let edges=no===5?[[0,1],[0,2]]:no===6?[[0,1],[1,2],[2,3],[1,4]]:range(n-1).map(j=>[j,j+1])
 m=edges.map(([a,b],j)=>line(pos[a],pos[b],j%2?gold:blue,5)).join('')+pos.map((p,j)=>dot(p,23,no===11?(+w[j]?gold:ink):[blue,gold,red,'#bfe6c4','#c7b2ff'][+w[j]-1])+label(p,w[j],no===11&&!+w[j]?white:ink,21)).join('')
 }
 return svg(m,'Illustration of '+lessons[key][0])
}
function ring(x,h,P,t,j){
 let m=dot([240,112],75,'none')+dot([240,112],64,'none')
 h.forEach((o,l)=>{let p=polar(o,P),q=polar(l,h.length,99);m+=line(p,q,l==j?gold:'#537090')+dot(p,3,l==j?gold:white)+dot(q,11,l==j?gold:ink)+label(q,x[l],j==l?ink:white,14)})
 return svg(m+line([240,112],polar(-t,P,60),gold,4)+label([240,112],t,white),'Sensor offsets on inner ring, readings on outer ring')
}
