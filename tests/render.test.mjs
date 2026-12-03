import assert from 'node:assert/strict';
const elements=new Map(),events={};
const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},setAttribute(){},addEventListener(){}});return elements.get(id)};
globalThis.localStorage={getItem(){return 'vi'},setItem(){}};globalThis.document={querySelector:el,querySelectorAll(){return []},documentElement:{},title:''};globalThis.window={addEventListener(k,fn){events[k]=fn},scrollTo(){}};globalThis.location={hash:'#overview'};
await import('../workspace/app.js');
for(const language of ['vi','en']){el('#lang').onchange({target:{value:language}});assert.equal(document.documentElement.lang,language);for(const route of ['overview','profile','documents','chatgpt','assessment','roadmap','story','references','method']){location.hash='#'+route;events.hashchange();const html=el('#app').innerHTML;assert(html.length>500,route);assert(!html.includes('undefined'),route);assert(!html.includes('NaN'),route);if(route==='chatgpt'){assert(html.includes('https://chatgpt.com/'));assert(!html.includes('https://chatgpt.com/?'));assert(html.includes(language==='vi'?'Tạo hướng dẫn':'Prepare instructions'));}}}
console.log('PASS: all 9 page templates render in Vietnamese and English; ChatGPT link contains no profile data.');
