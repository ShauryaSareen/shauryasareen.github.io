(()=>{
let sorted=[...papers].sort((a,b)=>a.dir.localeCompare(b.dir)),p=papers.find(x=>x.doi===new URLSearchParams(location.search).get('id')),host=document.getElementById('archive')
const ideas=[
'Rotations erase the location of the first letter. A step must survive the passage from words to classes, even for repeating words with fewer distinct rotations.',
'A tour can favour one swap over another. Counting the edges by swap type makes this extra constraint visible.',
'Short rotation orbits explain the missing words. The construction also has to realise the remaining readings with fixed sensor offsets.',
'Reversal and complementation identify words. Parity controls which class sizes can fit an alternating one-bit path.',
'The central position takes part in every move. A cyclic lift distributes swaps among the remaining positions.',
'Every tree supplies a different set of permitted swaps. The argument combines finite checks with an induction that routes paths between smaller pieces.',
'At the boundary of the band, a move in one direction is forbidden. Symmetric deletion and local joins connect smaller cycles.',
'With no spare cell, each word beginning and ending in one needs the whole board. With one spare cell the proof packs incompatible words for a lower bound and groups selected boards into subcubes for an upper bound.',
'Returning to a class does not determine the orientation of the final word. The asymptotic argument uses Vine’s realization theorem. The two-change result has a different scope.',
'A candidate period must satisfy every sensor simultaneously. Projecting transition times while retaining their labels excludes a competing period at length 18.',
'A single high-degree vertex can obstruct a local construction. The hypothesis controls the excess along paths, and the argument uses Vine’s partition criterion.',
'Good representatives for successive pairs may disagree on the shared middle word. The listing has to choose one representative per class consistently.',
'The number of overlapping windows grows with the board. The leading cost must account for how much work can be shared by a single edit.',
'Every reserved edge must survive the assembly. The small cycle below illustrates the constraint only. The theorem has much larger size requirements.',
'A switch that works for one return may split the other tour. The argument compares the two chord crossing matrices over the binary field.'
]
let links=[[7,9,12],[5,6],[10],[12],[2,6],[2,5,14],[1,9],[13],[7,1],[3],[1,12],[4,1],[8],[6,15],[14]]
let url=q=>'/papers/?id='+q.doi
if(p){
 let i=sorted.indexOf(p);document.title=p.title+' · Shaurya Sareen'
 host.innerHTML=`<div class=wide><a href="/papers/">← All preprints</a><br><small>Paper ${i+1} / 15 · 2026 · Unrefereed</small><h1>${p.title}</h1><p>${p.q}</p>${walkthrough(p.doi)}<p>Small illustration · The example is not a proof.</p><h2>The obstacle</h2><p>${ideas[i]}</p><h2>Result</h2><p>${p.desc}</p><h2>${p.scope}</h2><p>${p.detail}</p><p>AI systems assisted substantially with discovery, proof development, verification and writing. See the manuscript for the specific attribution.</p><p><a href="${repo}blob/main/${p.pdf}">Manuscript</a> · <a href="${repo}tree/main/${p.dir}">Project files</a> · <a href="https://doi.org/10.5281/zenodo.${p.doi}">Zenodo</a></p><code>Sareen, S. (2026). ${p.title}. v${p.version}. Zenodo. doi:10.5281/zenodo.${p.doi}</code><h3>Related questions</h3>${links[i].map(n=>'<p><a href="'+url(sorted[n-1])+'">'+sorted[n-1].title+' →</a></p>').join('')}</div>`
 host.querySelector('details').open=true;return
}
let bar=host.querySelector('.bar'),filter=document.createElement('select');filter.setAttribute('aria-label','Verification method')
for(let name of ['All verification methods',...new Set(papers.map(x=>x.scope))])filter.add(new Option(name))
bar.append(filter)
function refresh(){archive();for(let a of host.querySelectorAll('article'))a.hidden=filter.selectedIndex>0&&papers.find(p=>'p'+p.doi===a.id).scope!==filter.value}
filter.onchange=$('topic').onchange=$('query').oninput=refresh
bar.insertAdjacentHTML('beforebegin','<div class="atlas"><label>Follow a research connection <select id="branch"></select></label><div id="related"></div></div><p>2026 · All 15 are preprints. <a href="/linguistics/#data">Computational linguistics materials ↗</a></p>')
sorted.forEach((x,j)=>$('branch').add(new Option((j+1)+' · '+x.title)))
$('branch').onchange=()=>{let i=$('branch').selectedIndex;$('related').innerHTML=[i+1,...links[i]].map(n=>'<a href="'+url(sorted[n-1])+'">'+sorted[n-1].title+'</a>').join(' ↔ ')}
$('branch').onchange()
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
})()
