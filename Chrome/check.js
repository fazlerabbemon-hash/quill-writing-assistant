const compiled=rules.map(([p,b,c])=>[new RegExp(p,'gi'),b,c])
function review(s){
 const hits=[]
 for(const [pattern,fix,why] of compiled){
  for(const m of s.matchAll(pattern)){
   let old=m[0],i=m.index,end=i+old.length
   if(/[\w@\/#.-]/.test(s[i-1]||'') && /[a-z]/i.test(old[0]) && s[i-1]!='.')continue
   if(/^[@\/_]/.test(s.slice(end,end+1)))continue
   let next=fix.replace(/\$(\d)/g,(_,n)=>m[n])
   if(/^[A-Z]/.test(old))next=next[0].toUpperCase()+next.slice(1)
   if(/^i\b/.test(next))next='I'+next.slice(1)
   if(next!=old&&!hits.some(h=>h.i<end&&i<h.end))hits.push({i,end,old,next,why})
   if(hits.length>=60)return hits
  }
 }
 for(const m of s.matchAll(/(?:^|[!?\.]\s+)([a-z])(?=[a-z]+(?:\s|$|[!?,.]))/g)){
  const i=m.index+m[0].length-1
  if(!hits.some(h=>h.i<=i&&h.end>i)&&hits.length<60)hits.push({i,end:i+1,old:m[1],next:m[1].toUpperCase(),why:'Capitalization'})
 }
 return hits.sort((a,b)=>a.i-b.i)
}
function change(s,h){return s.slice(0,h.i)+h.next+s.slice(h.end)}
function fixAll(s){
 for(let n=0;n<4;n++){
  let h=review(s)
  if(!h.length)break
  for(const x of h.sort((a,b)=>b.i-a.i))s=change(s,x)
 }
 return s
}
