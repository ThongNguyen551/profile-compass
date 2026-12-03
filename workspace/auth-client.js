export const defaultAuth = () => ({
  phase: 'loading', signedIn: false,
  signInPath: '/signin-with-chatgpt?return_to=%2F%23account',
  signOutPath: '/signout-with-chatgpt?return_to=%2F%23account',
  automaticEvaluation: { available: false, reason: 'chatgpt_plan_inference_not_configured' },
});
function authPath(value, pathname) {
  if(typeof value !== 'string' || !value.startsWith(pathname+'?')) throw Error('auth-path');
  const u = new URL(value,'https://site.local');
  const target = u.searchParams.get('return_to');
  if(u.origin!=='https://site.local' || u.pathname!==pathname || target!=='/#account') throw Error('auth-path');
  return u.pathname+u.search;
}
export async function loadAuthStatus(fetcher=fetch) {
  try {
    const response=await fetcher('/api/auth-status',{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!response.ok) throw Error('status');
    const data=await response.json();
    if(typeof data.signedIn!=='boolean' || data.identityProvider!=='chatgpt')throw Error('payload');
    return {...defaultAuth(),phase:'ready',signedIn:data.signedIn,
      signInPath:authPath(data.signInPath,'/signin-with-chatgpt'),
      signOutPath:authPath(data.signOutPath,'/signout-with-chatgpt')};
  } catch {
    return {...defaultAuth(),phase:'error'};
  }
}
