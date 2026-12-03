import assert from 'node:assert/strict';
const elements=new Map(),events={};
const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},listeners:{},setAttribute(){},addEventListener(k,f){this.listeners[k]=f},focus(){}});return elements.get(id)};
globalThis.localStorage={getItem(){return 'vi'},setItem(){}};globalThis.document={querySelector:el,querySelectorAll(){return []},documentElement:{}};globalThis.window={addEventListener(k,f){events[k]=f},scrollTo(){}};globalThis.location={hash:'#chat-demo'};
await import('../workspace/app.js');
for(const language of ['vi','en']){el('#lang').onchange({target:{value:language}});assert(el('#app').innerHTML.includes('chat-demo-form'));assert(el('#app').innerHTML.includes(language==='vi'?'không phải ChatGPT':'not ChatGPT'));el('#chat-demo-input').value='<script>alert(1)</script> SoP';el('#chat-demo-form').listeners.submit({preventDefault(){}});assert(el('#app').innerHTML.includes('&lt;script&gt;'));assert(!el('#app').innerHTML.includes('<script>alert'));assert(el('#app').innerHTML.includes(language==='vi'?'phản hồi mẫu':'scripted example'));el('#chat-demo-clear').listeners.click();assert(!el('#app').innerHTML.includes('&lt;script&gt;'));}
console.log('PASS: bilingual local demo, send/receive, clear, escaping and explicit simulated-response label.');
