// Deterministic suggestions only. Nothing is applied until the visitor confirms.
export function scanCV(text){const suggestions=[];const add=(key,value,match)=>suggestions.push({key,value,evidence:match.slice(0,220),apply:false});
 const g=/\b(?:GPA|CGPA|grade point average|điểm trung bình)\s*[:=]?\s*(\d+(?:[.,]\d+)?)\s*(?:\/|out of)\s*(4(?:\.0)?|10(?:\.0)?|100)\b/ig;
 for(const m of text.matchAll(g))add('gpaOriginal',m[1].replace(',','.')+'/'+m[2],m[0]);
 const i=/\bIELTS\s*(?:(?:academic|overall|score|band)\s*[:=]?\s*){0,3}(\d(?:\.\d)?)\b/i.exec(text);if(i&&+i[1]<=9)add('ielts',i[1],i[0]);
 const t=/\bTOEFL\s*(?:(?:iBT|score|total)\s*[:=]?\s*){0,3}(\d{2,3})\b/i.exec(text);if(t&&+t[1]<=120)add('toefl',t[1],t[0]);
 for(const m of text.matchAll(/\b(GRE|GMAT)\s*(?:total|score)?\s*[:=]?\s*(\d{3})\b/ig))add(m[1].toLowerCase(),m[2],m[0]);
 return suggestions;
}
