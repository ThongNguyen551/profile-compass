import assert from 'node:assert/strict';
const elements=new Map(),events={};
const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},setAttribute(){},addEventListener(){}});return elements.get(id)};
globalThis.localStorage={getItem(){return 'en'},setItem(){}};globalThis.document={querySelector:el,querySelectorAll(){return []},documentElement:{},title:''};globalThis.window={addEventListener(k,fn){events[k]=fn},scrollTo(){}};globalThis.location={hash:'#profile'};
await import('../workspace/app.js');
for(const language of ['vi','en']){el('#lang').onchange({target:{value:language}});location.hash='#profile';events.hashchange();let html=el('#app').innerHTML;assert(!html.includes('data-key="motivation"'));assert(!html.includes('data-section="story"'));assert(!html.includes('value="SoP / Motivation letter"'));assert(!html.includes('value="LoR (optional)"'));assert(html.includes('data-section="facts"'));
location.hash='#assessment';events.hashchange();html=el('#app').innerHTML;assert(!html.includes('/ 70'));location.hash='#story';events.hashchange();html=el('#app').innerHTML;assert.equal((html.match(/textarea required/g)||[]).length,6);assert(html.includes('data-key="turning"'));
location.hash='#documents';events.hashchange();html=el('#app').innerHTML;assert(html.includes('data-essay-choice="questions"'));assert(html.includes('value="SoP / Motivation letter"'));assert(!html.includes('value="LoR (optional)"'));
location.hash='#references';events.hashchange();html=el('#app').innerHTML;assert(html.includes('value="LoR (optional)"'));assert(!html.includes('value="SoP / Motivation letter"'));assert(html.includes('data-action="copy-lor-prompt"'));
assert(el('#nav').innerHTML.includes('viewBox="0 0 24 24"'));assert(el('#nav').innerHTML.includes('class="nav-text"'));}
console.log('PASS: factual-only candidate portal, 10-point numeric stage, separate reflection form, isolated essay and LoR uploads, SVG icon alignment markup.');
