export const normalize=s=>String(s||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const domains=[['machine learning','hoc may','deep learning','tri tue nhan tao','artificial intelligence'],['computer vision','thi giac may','image processing','xu ly anh'],['data science','khoa hoc du lieu','data analysis','phan tich du lieu'],['public health','y te cong cong','epidemiology','dich te'],['sustainability','sustainable development','phat trien ben vung','climate','khi hau'],['education','giao duc','teaching','giang day'],['finance','tai chinh','fintech'],['leadership','lanh dao','community','cong dong']];
export function suggestRelevance(record,target){
 const context=normalize([target.field,target.motivationBrief].join(' '));const inferred=domains.flat().filter(k=>context.includes(normalize(k)));const keywords=[...new Set([...String(target.targetKeywords||'').split(/[,;\n]+/),target.field||'',...inferred].map(x=>normalize(x).trim()).filter(x=>x.length>=2))];
 const text=' '+normalize([record.role,record.organization,record.description,record.skills].join(' ')).replace(/[^a-z0-9+#]+/g,' ')+' ';
 const contains=k=>text.includes(' '+normalize(k).replace(/[^a-z0-9+#]+/g,' ').trim()+' ');
 const direct=keywords.filter(contains),related=[];
 for(const group of domains){if(group.some(k=>keywords.some(q=>q===normalize(k)))){for(const k of group)if(contains(k)&&!direct.includes(k))related.push(k)}}
 return {kind:direct.length||related.length?'possible_match':'insufficient_keyword_evidence',matched:direct,related:[...new Set(related)],hasKeywords:keywords.length>0};
}
export function experienceYears(records,type,none=false,now=new Date()){
 const rows=(records||[]).filter(r=>r.type===type);
 if(!rows.length)return {years:none?0:null,pending:!none,months:none?0:null};
 const intervals=[];
 for(const r of rows){if(!['yes','no'].includes(r.relevance))return {years:null,pending:true,months:null};if(r.relevance==='no')continue;
 const month=x=>{const m=/^(\d{4})-(\d{2})$/.exec(x||'');if(!m||+m[2]<1||+m[2]>12)return null;return +m[1]*12+(+m[2]-1)};
 const start=month(r.start),end=r.ongoing?now.getFullYear()*12+now.getMonth():month(r.end);
 if(start===null||end===null||end<start||end>now.getFullYear()*12+now.getMonth())return {years:null,pending:true,months:null};intervals.push([start,end+1]);
 }
 intervals.sort((a,b)=>a[0]-b[0]);let months=0,low=null,high=null;
 for(const [s,e]of intervals){if(low===null){low=s;high=e}else if(s<=high)high=Math.max(high,e);else{months+=high-low;low=s;high=e}}if(low!==null)months+=high-low;
 return {years:Math.round(months/12*100)/100,months,pending:false};
}
