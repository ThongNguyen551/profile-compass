import {experienceYears} from './relevance.js';
export const defaultWeights=[30,5,5,5,10,5,5,5];
export const dimensions=[{id:'gpa',label:'GPA',short:'GPA'},{id:'rank',label:'University context',short:'University'},{id:'industry',label:'Industry experience',short:'Industry'},{id:'research',label:'Research experience',short:'Research'},{id:'publications',label:'Publications',short:'Papers'},{id:'leadership',label:'Leadership',short:'Leadership'},{id:'awards',label:'Honors & awards',short:'Awards'},{id:'tests',label:'Certificates',short:'Tests'}];
export const anchors={pub:['0 · No publication','1 · Local / unspecified publication','2 · International, or first-author local','3 · First-author international / Q3–Q4 / multiple international','4 · Q1–Q2 with strong authorship / multiple reputable papers','5 · Multiple top-tier publications with leading authorship']};
const num=(x,max=Infinity)=>x!==''&&x!==null&&x!==undefined&&typeof x!=='boolean'&&Number.isFinite(Number(x))&&Number(x)>=0&&Number(x)<=max?Number(x):null;
const integer=(x,max=Infinity)=>{const v=num(x,max);return v!==null&&Number.isInteger(v)?v:null};
const workBand=y=>y===null?null:y<1?0:y<2?1:y<5?2:3;
export function selectedDegree(c){return (c.degrees||[]).find(d=>d.id===c.degreeId)||null;}
export function scoreProfile(c){
 const degree=selectedDegree(c),g=num(degree?.gpa,10),rank=integer(degree?.rank,1),pub=integer(c.pub,5),lead=integer(c.leadershipCount),award=integer(c.awardCount),english=integer(c.english,1),admission=integer(c.admission,1);
 const industry=experienceYears(c.experienceRecords,'industry',c.noIndustry),research=experienceYears(c.experienceRecords,'research',c.noResearch);
 const gBand=g===null?null:g<7?0:g<7.5?1:g<8?2:g<8.5?3:g<9?4:5;
 const countBand=a=>a===null?null:a===0?0:a<=5?1:a<=10?2:a<=20?3:4;
 const band=[gBand,rank,workBand(industry.years),workBand(research.years),pub,countBand(lead),countBand(award),english===null||admission===null?null:(english+admission)/2];
 const max=[5,1,3,3,5,4,4,1],weights=Array.isArray(c.weights)&&c.weights.length===8?c.weights:defaultWeights,weightTotal=weights.reduce((a,b)=>a+b,0);
 const ds=dimensions.map((d,i)=>({...d,weight:weights[i],value:band[i]===null?null:Math.round(band[i]/max[i]*100)/10,points:band[i]===null||!weightTotal?null:band[i]/max[i]*weights[i]/weightTotal*10,evidence:Boolean(String(c.evidence?.[d.id]||'').trim())}));
 const complete=weightTotal>0&&ds.every(d=>d.weight===0||d.value!==null),total=complete?Math.round(ds.reduce((s,d)=>s+(d.points||0),0)*10)/10:null;
 return {dimensions:ds,complete,total,maximum:10,industry,research,coverage:weightTotal?Math.round(ds.reduce((s,d)=>s+(d.evidence?d.weight:0),0)/weightTotal*100):0};
}
export function applicationScore(c){const contextReady=Boolean(c.field?.trim()&&c.program?.trim()&&(c.targetKeywords?.trim()||c.motivationBrief?.trim()));const cv=contextReady?scoreProfile(c).total:null,q=c.qualitative||{},share=c.essayChoice!=='questions',essay=share&&Boolean((c.sop||'').trim()||(c.documents||[]).some(d=>d.type==='SoP / Motivation letter')),hasLor=(c.documents||[]).some(d=>d.type==='LoR (optional)');
 const sop=essay&&q.sopConfirmed&&String(q.sopSource||'').trim()?num(q.sopScore,10):null;
 const lor=hasLor&&q.lorConfirmed&&String(q.lorSource||'').trim()?num(q.lorScore,10):null;
 return {cv,sop,lor,total:cv===null||sop===null||lor===null?null:Math.round((cv*.7+sop*.2+lor*.1)*10)/10,weights:{cv:70,sop:20,lor:10}};
}
export function migrateProfile(c){
 c.facts||={};c.story||={};c.evidence||={};c.qualitative||={};c.experienceRecords||=[];
 if(!Array.isArray(c.degrees)){c.degrees=[];if(c.gpa!==''&&c.gpa!==undefined){const id=crypto.randomUUID();c.degrees.push({id,degree:'',major:'',school:'',gpa:c.gpa,rank:c.rank??'',conversion:c.conversion||'',note:c.facts.education||''});c.degreeId=id}}
 if(c.rubricVersion!==3){c.previousRubric={weights:c.weights,motivation:c.motivation,achievements:c.achievements,years:c.years,aiResult:c.aiResult};c.weights=[...defaultWeights];c.rubricVersion=3;c.aiResult=null;c.aiRequest=null;c.customName='';c.customSource='';c.customCycle='';c.official=false;}
 c.leadershipCount??='';c.awardCount??='';c.essayChoice||='share';c.targetKeywords||='';c.motivationBrief||='';return c;
}
