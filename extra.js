(()=>{
const get=id=>document.getElementById(id)
if(get('folioDemo')){
 let ctx
 function hearNote(n,t){
 ctx=ctx||new AudioContext();ctx.resume();let o=ctx.createOscillator(),v=ctx.createGain(),a=ctx.currentTime+t;o.frequency.value=261.626*2**(n/12);o.connect(v);v.connect(ctx.destination);v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(.12,a+.025);v.gain.exponentialRampToValueAtTime(.0001,a+.56);o.start(a);o.stop(a+.59)}
 function circle(v,hear){
 let [note,start]=L.notes[v],end=L.notes[L.map[v]][1],gap=v==='i'?8:7
 get('clock').innerHTML=svg(line(polar(start,12),polar(end,12),gold,4)+range(12).map(i=>dot(polar(i,12),17,[start,end].includes(i)?gold:ink)+label(polar(i,12),['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][i],[start,end].includes(i)?ink:white,15)).join('')+label([240,112],'+'+gap),'Pitch classes')
 get('interval').textContent=v+' → '+L.map[v]+'   /   '+note+' → '+L.notes[L.map[v]][0]+'. '+(gap===8?'Seven semitones from E gives B, outside the five vowels. Eight reaches C, the only output still free.':'Move up seven semitones. Try i to hear the exception.')
 if(hear){hearNote(start,0);hearNote(start+gap,.62)}
 }
 get('chooseNote').innerHTML=Object.keys(L.map).map(x=>'<button>'+x+'</button>').join('')
 get('chooseNote').onclick=e=>{if(e.target.tagName==='BUTTON')circle(e.target.textContent,true)};circle('a',false)
 for(let [name,words] of [['Voza',[['saza','friend'],['posaza','trusted friend'],['sazena','group of friends'],['posazena','inner circle']]],['Lumasori',[['meva-ta','child · completed action'],['mari','sea'],['kilo-ra','watched · witnessed'],['ma','statement']]]]){
 let host=get('ex'+name)
 for(let [word,gloss] of words){
 let b=document.createElement('button');b.className=name;b.textContent=spell(word,name).out;b.setAttribute('aria-label',word);b.onfocus=b.onpointerenter=b.onclick=()=>get('out'+name).textContent=word+' · '+gloss;host.append(b)}
 host.firstChild.onclick()
 }
 get('worksheet').onclick=()=>{get('practicepage').innerHTML=Object.entries(maps).map(([n,arr])=>'<h2>'+n+'</h2>'+arr.slice(0,8).map(o=>'<p><span class="'+n+'" style="font-size:28px">'+String.fromCodePoint(o.code)+'</span> '+o.text+'  __________________________________</p>').join('')).join('');document.body.classList.add('printsheet');print();document.body.classList.remove('printsheet');get('practicepage').innerHTML=''}
 let savedPages=JSON.parse(localStorage.getItem('bookmarks')||'[]')
 function volumes(){
 let q=get('booksearch').value.toLowerCase();get('volumes').replaceChildren()
 for(let [name,chapters] of Object.entries(window.pages))chapters.forEach((title,i)=>{
 let k=name+' '+(i+1),yes=savedPages.includes(k)
 if(get('bookmarked').checked&&!yes||!(k+' '+title).toLowerCase().includes(q))return
 let a=document.createElement('a'),b=document.createElement('button'),d=document.createElement('div');a.href=name+'-Grammar.pdf#page='+(i+1);a.target='_blank';a.textContent=k+' · '+title.slice(0,60);b.textContent=yes?'★':'☆';b.setAttribute('aria-label','Bookmark '+k);b.onclick=()=>{savedPages=yes?savedPages.filter(x=>x!==k):[...savedPages,k];localStorage.setItem('bookmarks',JSON.stringify(savedPages));volumes()};d.append(b,a);get('volumes').append(d)
 })}
 get('booksearch').oninput=get('bookmarked').onchange=volumes;volumes()
 new MutationObserver(()=>get('word').animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],matchMedia('(prefers-reduced-motion: reduce)').matches?0:320)).observe(get('word'),{childList:true,characterData:true,subtree:true})
}
if(get('field')){
 const words=['loan','money','account','deposit','river','shore','water','stream']
 function paint(){
 let t=get('mix').value/100,p=[100+280*t,111],points=words.map((w,i)=>[i<4?55+i*31:425-(i-4)*31,[40,170,70,198][i%4]])
 let order=range(8).sort((i,j)=>Math.hypot(points[i][0]-p[0],points[i][1]-p[1])-Math.hypot(points[j][0]-p[0],points[j][1]-p[1]))
 get('field').innerHTML=svg(order.slice(0,3).map(i=>line(points[i],p,'#99abcc')).join('')+points.map((q,i)=>label(q,words[i],i<4?blue:gold)).join('')+dot(p,27,red)+label(p,'bank',ink),'Illustrative word neighbourhood')
 get('nearest').textContent='Closest in this sketch · '+order.slice(0,3).map(i=>words[i]).join(', ')
 }
 get('mix').oninput=paint;paint()
 get('downloadFigure').onclick=()=>{let a=document.createElement('a'),copy=get('curve').cloneNode(true);copy.setAttribute('xmlns','http://www.w3.org/2000/svg');a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(copy.outerHTML);a.download='context-'+[...document.querySelectorAll('#models [aria-pressed=true],#measures [aria-pressed=true]')].map(b=>b.textContent).join('-')+'.svg';a.click()}
}
if(get('treeLab')){
 let labels='12345'.split(''),counts=[0,0,0,0],parents=[0,1,2,1]
 const paint=()=>{
 let q=[[46,70],[162,70],[280,70],[400,70],[273,175]]
 get('treePic').innerHTML=svg(parents.map((a,i)=>line(q[a],q[i+1],[blue,gold,red,'#a8edc5'][i],4)).join('')+q.map((p,j)=>dot(p,20,ink)+label(p,labels[j])+label([p[0],p[1]-38],'site '+(j+1),blue,13)).join(''),'Tree of permitted swaps')
 get('treeActions').innerHTML=parents.map((a,i)=>'<button data-edge="'+i+'">'+(a+1)+' ↔ '+(i+2)+' · '+counts[i]+'</button>').join(' ')}
 get('treeActions').onclick=e=>{if(!e.target.dataset.edge)return;let i=+e.target.dataset.edge,a=parents[i];[labels[a],labels[i+1]]=[labels[i+1],labels[a]];counts[i]++;paint()}
 get('shape').onchange=e=>{parents=e.target.value.split('').map(Number);labels='12345'.split('');counts.fill(0);paint()};paint()
 get('angle').oninput=()=>get('solid').innerHTML=svg(poly(4,+get('angle').value/100,0),'Permutahedron projected into the plane');get('angle').oninput()
}
})()
