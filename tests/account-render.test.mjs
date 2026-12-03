import assert from 'node:assert/strict';
const elements=new Map(),events={};
const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},setAttribute(){},addEventListener(){}});return elements.get(id)};
globalThis.localStorage={getItem(){return 'vi'},setItem(){}};globalThis.document={querySelector:el,querySelectorAll(){return []},documentElement:{},title:''};globalThis.window={addEventListener(k,fn){events[k]=fn},scrollTo(){}};globalThis.location={hash:'#account'};
for(const signedIn of [false,true]){
 globalThis.fetch=async()=>({ok:true,json:async()=>({signedIn,identityProvider:'chatgpt',signInPath:'/signin-with-chatgpt?return_to=%2F%23account',signOutPath:'/signout-with-chatgpt?return_to=%2F%23account'})});
 await import('../workspace/app.js?auth='+signedIn);await new Promise(resolve=>setTimeout(resolve,0));
 for(const lang of ['vi','en']){el('#lang').onchange({target:{value:lang}});const html=el('#app').innerHTML;if(signedIn){assert(html.includes('/signout-with-chatgpt?'));assert(el('#auth-controls').innerHTML.includes(lang==='vi'?'Đã đăng nhập':'Signed in'));}else{assert(html.includes('Continue with ChatGPT'));assert(html.includes('/signin-with-chatgpt?'));assert(html.includes('target="_top"'));}assert(html.includes('disabled aria-disabled="true"'));assert(html.includes(lang==='vi'?'Chưa được bật':'Not enabled'));}
}
console.log('PASS: signed-in/signed-out account UI in both languages, native top-level auth links, and automatic evaluation remains explicitly unavailable.');
