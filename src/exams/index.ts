// @ts-nocheck
import TARIX from './tarix';
import { MATH, ONA } from './matona';
import CEFR from './cefr';

// Deterministic shuffle so the right answer is not always first and stays in place between visits.
const mk=(seed,[q,right,a,b,c,ex])=>{const opts=[a,b,c];let h=0;for(const ch of seed+q)h=(h*31+ch.charCodeAt(0))>>>0;const ans=h%4;opts.splice(ans,0,right);return {q,opts,ans,ex}};
const build=(cat,list)=>list.map(([id,name,pts,qs])=>({id,cat,name,pts,qs:qs.map(x=>mk(id,x))}));

export const EXAM_SETS=[...build('tarix',TARIX),...build('math',MATH),...build('ona',ONA),...build('cefr',CEFR)];
export const EXAM_CATS=[['tarix','O‘zbekiston tarixi'],['math','Matematika'],['ona','Ona tili va adabiyot'],['cefr','CEFR English']];
export const EXAM_INFO={
 tarix:{t:'DTM va Milliy sertifikat: O‘zbekiston tarixi',u:'https://gov.uz/oz/uzbmb',d:'Milliy sertifikat natijasi 75 ballik shkalada, 46 balldan C dan A+ gacha daraja beriladi. DTMning 2025/2026 tartibida tarix majburiy fanlar qatorida (10 savol, har biri 1,1 ball). Joriy yil tartibini rasmiy saytdan tekshiring.'},
 math:{t:'DTM va Milliy sertifikat: Matematika',u:'https://gov.uz/oz/uzbmb',d:'DTMda matematika majburiy fan sifatida ham, mutaxassislik fani sifatida ham tushadi. Joriy yil tartibini rasmiy saytdan tekshiring.'},
 ona:{t:'DTM va Milliy sertifikat: Ona tili va adabiyot',u:'https://gov.uz/oz/uzbmb',d:'Ona tili milliy sertifikat fanlaridan biri. Imtihon sanalari va tartibi Bilim va malakalarni baholash agentligi saytida e’lon qilinadi.'},
 cefr:{t:'CEFR (ko‘p darajali) imtihon',u:'https://gov.uz/oz/uzbmb',d:'Bitta imtihonda B1, B2 yoki C1 darajasi aniqlanadi. To‘rt ko‘nikma: listening, reading, writing, speaking. Quyidagi mashqlar grammatika va so‘z boyligini mustahkamlaydi.'},
};
