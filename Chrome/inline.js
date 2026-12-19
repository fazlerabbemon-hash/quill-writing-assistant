(()=>{
 let field,timer,opened=false,paused=false
 const host=document.createElement('div'),root=host.attachShadow({mode:'closed'})
 host.style.cssText='all:initial!important;position:fixed!important;right:18px!important;bottom:22px!important;z-index:2147483647!important'
 root.innerHTML='<style>section{font:14px Segoe UI,sans-serif;background:white;color:#173632;border-radius:16px;box-shadow:0 4px 32px #1234;max-height:45vh;overflow:auto;max-width:310px}button{font:inherit;border:none;cursor:pointer;background:#edf6f3;color:#14574a;padding:10px 14px;border-radius:14px}button:hover{background:#d4f5e8}header{padding:10px 16px;font-weight:600}article{padding:10px 14px;border-top:1px solid #ddd;overflow-wrap:anywhere}del{color:#a43944}small{display:block;color:#667873;margin-bottom:6px}</style><section></section>'
 const box=root.querySelector('section')
 function button(label,fn,parent=box){
  let b=document.createElement('button');b.textContent=label;b.onmousedown=e=>e.preventDefault();b.onclick=fn;parent.append(b);return b
 }
 function valid(f){return f&&f.isConnected&&(f.matches('textarea,input[type=text],input:not([type])')||f.isContentEditable)&&!f.disabled&&!f.readOnly&&!f.closest('[spellcheck=false],[autocomplete^=cc-],[autocomplete*=password],[autocomplete=one-time-code],[aria-secret=true]')&&!/password|passcode|secret|token|otp|cardnumber|cvv/i.test([f.name,f.id,f.autocomplete].join(' '))}
 const read=f=>f.isContentEditable?f.innerText:f.value
 function apply(f,s,h){
  if(!valid(f)||read(f)!==s)return scan()
  f.focus()
  if(!f.isContentEditable)f.setSelectionRange(h.i,h.end)
  else{
   let w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),node,pos=0,ok=false
   while(node=w.nextNode()){
    let start=s.indexOf(node.data,pos)
    if(start<0)break
    pos=start+node.length
    if(start<=h.i&&pos>=h.end){
     let sel=getSelection();sel.setBaseAndExtent(node,h.i-start,node,h.end-start)
     ok=sel.toString()===h.old;break
    }
   }
   if(!ok){box.textContent='Use the Quill toolbar editor for this formatted text.';return}
  }
  if(!document.execCommand('insertText',false,h.next)&&!f.isContentEditable&&read(f)===s){
   f.setRangeText(h.next,h.i,h.end,'end');f.dispatchEvent(new Event('input',{bubbles:true}))
  }
  scan()
 }
 function scan(){
  host.remove();box.replaceChildren()
  if(paused||!valid(field))return
  let f=field,s=read(f)
  if(!s||s.length>20000)return
  let hits=review(s)
  if(!hits.length)return
  document.documentElement.append(host)
  let b=button('Q  ·  '+hits.length+(opened?'   −':' suggestions'),()=>{opened=!opened;scan()})
  b.style.cssText='background:#106657;color:white;font-weight:600'
  if(!opened)return
  button('Hide',()=>host.remove())
  for(let h of hits.slice(0,12)){
   let a=document.createElement('article'),small=document.createElement('small'),d=document.createElement('del')
   small.textContent=h.why;d.textContent=h.old;a.append(small,d,' → ');button(h.next,()=>apply(f,s,h),a);box.append(a)
  }
 }
 function update(e){
  if(e.target===host)return
  if(field!==e.target){opened=false;host.remove()}
  field=e.target;clearTimeout(timer);timer=setTimeout(scan,400)
 }
 document.addEventListener('input',update,true);document.addEventListener('focusin',update,true)
 document.addEventListener('pointerdown',e=>{if(e.target!==host&&!field?.contains(e.target)){clearTimeout(timer);host.remove()}},true)
 chrome.storage.local.get('paused').then(v=>{paused=!!v.paused;scan()})
 chrome.storage.onChanged.addListener(v=>{if(v.paused){paused=v.paused.newValue;scan()}})
})()
