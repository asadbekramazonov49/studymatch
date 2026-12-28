// @ts-nocheck
import TARIX from './tarix';
import { MATH, ONA } from './matona';
import CEFR from './cefr';
import MATHGEN from './mathgen';
import TARIX2 from './bank/tarix2.txt?raw';
import ONA2 from './bank/ona2.txt?raw';
import CEFR2 from './bank/cefr2.txt?raw';
import BIO from './bank/bio.txt?raw';
import KIMYO from './bank/kimyo.txt?raw';
import FIZIKA from './bank/fizika.txt?raw';
import GEO from './bank/geo.txt?raw';
import HUQUQ from './bank/huquq.txt?raw';
import RUS from './bank/rus.txt?raw';
import NEMIS from './bank/nemis.txt?raw';
import FRANSUZ from './bank/fransuz.txt?raw';

// Deterministic shuffle so the right answer is not always first and stays in place between visits.
const mk=(seed,[q,right,a,b,c,ex])=>{const opts=[a,b,c];let h=0;for(const ch of seed+q)h=(h*31+ch.charCodeAt(0))>>>0;const ans=h%4;opts.splice(ans,0,right);return {q,opts,ans,ex}};
const build=(cat,list)=>list.map(([id,name,pts,qs])=>({id,cat,name,pts,qs:qs.map(x=>mk(id,x))}));

// Bank files: "#Card title", then four "question|answer" lines. The wrong options are the other answers on the card.
const bank=(cat,text)=>text.split(/^#/m).filter(x=>x.trim()).map((block,i)=>{
  const [name,...lines]=block.trim().split('\n');const rows=lines.map(l=>l.split('|'));
  const id=`${cat}-b${i+1}`;
  return {id,cat,name,pts:rows.map(([q,a])=>`${q} → ${a}`),qs:rows.map(([q,a],j)=>mk(id,[q,a,...rows.filter((_,k)=>k!==j).map(r=>r[1]),`${q} → ${a}`]))};
});

export const EXAM_SETS=[
  ...build('tarix',TARIX),...bank('tarix',TARIX2),
  ...build('math',MATH),...build('math',MATHGEN),
  ...build('ona',ONA),...bank('ona',ONA2),
  ...bank('bio',BIO),...bank('kimyo',KIMYO),...bank('fizika',FIZIKA),...bank('geo',GEO),...bank('huquq',HUQUQ),
  ...build('cefr',CEFR),...bank('cefr',CEFR2),
  ...bank('rus',RUS),...bank('nemis',NEMIS),...bank('fransuz',FRANSUZ),
];
export const EXAM_CATS=[['tarix','O‘zbekiston tarixi'],['math','Matematika'],['ona','Ona tili va adabiyot'],['bio','Biologiya'],['kimyo','Kimyo'],['fizika','Fizika'],['geo','Geografiya'],['huquq','Huquq'],['cefr','Ingliz tili (CEFR)'],['rus','Rus tili'],['nemis','Nemis tili'],['fransuz','Fransuz tili']];
const U='https://gov.uz/oz/uzbmb';
const nat=n=>({t:`DTM va Milliy sertifikat: ${n}`,u:U,d:'Mavzu bo‘yicha mashq savollari. Bular o‘tgan yillardagi rasmiy test savollari emas. Imtihon tartibi, sanalar va sertifikat talablarini rasmiy saytdan tekshiring.'});
const lang=n=>({t:`${n}: til sertifikatiga tayyorgarlik`,u:U,d:'Asosiy so‘z boyligi va grammatika mashqlari. To‘liq imtihonda tinglash, o‘qish, yozish va gapirish ham bor. Tartibni rasmiy saytdan tekshiring.'});
export const EXAM_INFO={
 tarix:{t:'DTM va Milliy sertifikat: O‘zbekiston tarixi',u:U,d:'Milliy sertifikat natijasi 75 ballik shkalada, 46 balldan C dan A+ gacha daraja beriladi. DTMning 2025/2026 tartibida tarix majburiy fanlar qatorida (10 savol, har biri 1,1 ball). Joriy yil tartibini rasmiy saytdan tekshiring.'},
 math:{t:'DTM va Milliy sertifikat: Matematika',u:U,d:'DTMda matematika majburiy fan sifatida ham, mutaxassislik fani sifatida ham tushadi. Joriy yil tartibini rasmiy saytdan tekshiring.'},
 ona:{t:'DTM va Milliy sertifikat: Ona tili va adabiyot',u:U,d:'Ona tili milliy sertifikat fanlaridan biri. Imtihon sanalari va tartibi Bilim va malakalarni baholash agentligi saytida e’lon qilinadi.'},
 bio:nat('Biologiya'),kimyo:nat('Kimyo'),fizika:nat('Fizika'),geo:nat('Geografiya'),huquq:nat('Huquq'),
 cefr:{t:'CEFR (ko‘p darajali) imtihon',u:U,d:'Bitta imtihonda B1, B2 yoki C1 darajasi aniqlanadi. To‘rt ko‘nikma: listening, reading, writing, speaking. Quyidagi mashqlar grammatika va so‘z boyligini mustahkamlaydi.'},
 rus:lang('Rus tili'),nemis:lang('Nemis tili'),fransuz:lang('Fransuz tili'),
};
