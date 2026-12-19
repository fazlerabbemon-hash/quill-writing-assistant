const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm')
const code=name=>fs.readFileSync('Chrome/'+name+'.js','utf8')
const engine=code('rules')+'\n'+code('check')+'\n'
const {fixAll}=vm.runInNewContext(engine+';({fixAll})')
for(let [a,b] of [
 ["She dont have a idea. We was waiting for teh the emial.","She doesn't have an idea. We were waiting for the email."],
 ["i has a apple.","I have an apple."],["They is ready.","They are ready."],["Acme ভালো আছে।","Acme ভালো আছে।"],["they didnt went.","They didn't go."],["I should of called.","I should have called."],["hello world! how are you?","Hello world! How are you?"],["https://example.com/teh","https://example.com/teh"],["I received the order.","I received the order."]])assert.equal(fixAll(a),b)
const listeners={},box=element(),field={isConnected:true,matches:()=>true,closest:()=>null,value:'They is ready.',focus(){},setSelectionRange(a,b){this.a=a;this.b=b}}
function element(){return {style:{},children:[],append(...items){this.children.push(...items)},replaceChildren(){this.children=[]},remove(){this.removed=true},attachShadow(){return {querySelector:()=>box}}}}
const document={createElement:element,documentElement:element(),addEventListener:(e,fn)=>listeners[e]=fn,execCommand:(cmd,_,t)=>{field.value=field.value.slice(0,field.a)+t+field.value.slice(field.b);return true}}
const chrome={storage:{local:{get:async()=>({})},onChanged:{addListener(){}}}}
vm.runInNewContext(engine+code('inline'),{document,chrome,setTimeout:f=>f(),clearTimeout(){}})
listeners.input({target:field})
box.children[0].onclick()
box.children[2].children.at(-1).onclick()
assert.equal(field.value,'They are ready.')
assert.equal(box.children.length,0)
console.log('9 text checks and simulated inline correction passed.')

