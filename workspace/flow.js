import {scoreProfile} from './scoring.js';
export const motivationKeys=['drive','experience','meaning','match','future','turning'];
export const isLoR=d=>d.type==='LoR (optional)';
export const mainDocuments=c=>(c.documents||[]).filter(d=>!isLoR(d)&&(c.essayChoice!=='questions'||d.type!=='SoP / Motivation letter'));
export function hasEssay(c){return c.essayChoice!=='questions'&&Boolean((c.sop||'').trim()||mainDocuments(c).some(d=>d.type==='SoP / Motivation letter'));}
export const essayMode=c=>hasEssay(c)?'improve_existing_essay':'develop_new_essay';
export function missingMotivation(c){return motivationKeys.filter(k=>typeof c.story?.[k]!=='string'||!c.story[k].trim());}
export function canPrepare(c){return Boolean(c.program?.trim())&&(hasEssay(c)||!missingMotivation(c).length);}
export const numericProfile=c=>{const s=scoreProfile(c);return {...s,points:s.total,index:s.total,assessed:s.dimensions.filter(d=>d.value!==null).length}};
