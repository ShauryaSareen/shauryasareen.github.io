// A form is a binary heap. Index 1 is the root, 2i is wrong and 2i+1 correct.
export const policies=['Adaptive','Fixed','Random forms']
export function evaluate(forms,theta,offset=0,scale=15,floor=.2){
 if(![theta,offset,scale,floor].every(Number.isFinite)||scale<=0||floor<0||floor>=1)throw Error('Invalid model')
 const p=Array.from({length:30},(_,i)=>floor+(1-floor)/(1+Math.exp((48+5*i+offset-theta)/scale)))
 let sets=forms.map(([items,leaf])=>{
   let bias=0,mse=0,hits=0,width=0,mass=0
   let w=new Float64Array(2048);w[1]=1
   for(let i=1;i<1024;i++){
     const r=p[items.length===10?items[Math.floor(Math.log2(i))]:items[i-1]]
     w[2*i]=w[i]*(1-r);w[2*i+1]=w[i]*r
   }
   for(let i=0;i<1024;i++){
     const [m,l,h]=leaf[i],q=w[i+1024],d=m-theta
     bias+=d*q;mse+=d*d*q;width+=(h-l)*q;hits+=(l<=theta&&theta<=h)?q:0;mass+=q
   }
   if(!(Math.abs(mass-1)<1e-10))throw Error('Probability mass error')
   return [bias,mse,width,hits*100]
 })
 return [[sets[0]],[sets[1]],sets.slice(2)].map((group,i)=>{
   let [bias,mse,width,coverage]=group[0].map((_,k)=>group.reduce((s,row)=>s+row[k],0)/group.length)
   return {policy:policies[i],bias,rmse:Math.sqrt(mse),width,coverage}
 })
}

// Independent simulated sessions. Random form is chosen uniformly per session.
export function sample(forms,theta,offset,scale,floor,n,seed){
 if(!Number.isInteger(n)||n<1||n>100000||!Number.isInteger(seed)||seed<0||seed>4294967295)throw Error('Invalid sample settings')
 const draw=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const p=Array.from({length:30},(_,i)=>floor+(1-floor)/(1+Math.exp((48+5*i+offset-theta)/scale)))
 return policies.map((policy,j)=>{
  let bias=0,mse=0,width=0,hits=0
  for(let r=0;r<n;r++){
   const [items,leaf]=forms[j===2?2+Math.floor((forms.length-2)*draw()):j]
   let id=1
   for(let k=0;k<10;k++)id=id*2+Number(draw()<p[items.length===10?items[k]:items[id-1]])
   let [m,l,h]=leaf[id-1024],d=m-theta
   bias+=d;mse+=d*d;width+=h-l;hits+=Number(l<=theta&&theta<=h)
  }
  return {policy,bias:bias/n,rmse:Math.sqrt(mse/n),width:width/n,coverage:100*hits/n}
 })
}
