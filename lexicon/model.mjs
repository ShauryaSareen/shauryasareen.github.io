// Five-choice Lexicon response model. A point is a discrete quadrature node.
export const grid=Array.from({length:861},(_,i)=>i/2-80)
export const prob=(t,b)=>.2+.8/(1+Math.exp((b-t)/15))
const cache=new Map()
function likelihood(b){
 if(!Number.isFinite(b))throw Error('Invalid difficulty')
 if(!cache.has(b))cache.set(b,grid.map(t=>prob(t,b)))
 return cache.get(b)
}
function summary(w){
 const mass=w.reduce((a,b)=>a+b,0)
 const weights=w.map(x=>x/mass)
 const mean=weights.reduce((a,v,i)=>a+v*grid[i],0)
 const sd=Math.sqrt(weights.reduce((a,v,i)=>a+v*(grid[i]-mean)**2,0))
 function q(f){let s=0;return grid.find((_,i)=>(s+=weights[i])>=f)}
 return {weights,mean,sd,lo:q(.025),hi:q(.975)}
}
export const start=()=>summary(grid.map(t=>Math.exp(-.5*((t-120)/35)**2)))
export function update(state,b,y){
 if(typeof y!=='boolean')throw Error('Response must be boolean')
 const p=likelihood(b)
 return summary(state.weights.map((w,i)=>w*(y?p[i]:1-p[i])))
}
export function gain({mean,weights},b){
 const p=likelihood(b)
 let m=0,c=0
 for(let i=0;i<p.length;i++){
  const v=p[i]*weights[i]
  m+=v;c+=v*(grid[i]-mean)
 }
 return c*c/(m*(1-m))
}
export function choose(state,items){
 let best=-1,pick
 for(const item of items){
  const g=gain(state,item.b)
  if(g>best){best=g;pick=item}
 }
 if(!pick)throw Error('No unseen items')
 return pick
}
