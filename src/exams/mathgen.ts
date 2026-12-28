// 40 extra maths cards. Answers are computed, so they cannot be mistyped.
const v=(n)=>Number.isInteger(n)?String(n):String(Math.round(n*100)/100).replace('.',',');
// three wrong options, always different from the right one and from each other
const num=(q,a,why,suf='')=>{const out=[];const d=Math.abs(a)>=50?10:Math.abs(a)>=10?2:1;for(const c of [a+d,a-d,a*2,a+2*d,a+3*d,a-3*d]){if(out.length<3&&c!==a&&!out.includes(c)&&(a<0||c>=0))out.push(c)}return [q,v(a)+suf,...out.map(x=>v(x)+suf),why]};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const T=(name,pts,f)=>[1,2,3,4].map(k=>[`${name} · ${k}`,pts,[0,1,2,3].map(i=>f((k-1)*4+i+1))]);
const groups=[
 T('Foiz masalalari',['a sonining p foizi: a·p/100.'],n=>{const p=[10,20,25,5,40,15,60,30][n%8],a=40*(n+2);return num(`${a} ning ${p}% ini toping.`,a*p/100,`${a}·${p}/100.`)}),
 T('Chiziqli tenglamalar',['Noma’lumli hadlar bir tomonga, sonlar ikkinchi tomonga o‘tadi.'],n=>{const k=n%5+2,x=n+2,b=n*3%11+1;return num(`${k}x + ${b} = ${k*x+b}. x = ?`,x,`${k}x = ${k*x}.`)}),
 T('Kvadrat ildizlar',['√(a²) = |a|; √(ab) = √a·√b.'],n=>{const a=n+4;return num(`√${a*a} + √${(n%4+1)**2} = ?`,a+n%4+1,`${a} + ${n%4+1}.`)}),
 T('Darajalar',['aᵐ·aⁿ = aᵐ⁺ⁿ.'],n=>{const b=[2,3,4,5][n%4],e=2+(n>8?1:0)+(n%2);return num(`${b} ning ${e}-darajasi nechaga teng?`,b**e,`${Array(e).fill(b).join('·')}.`)}),
 T('EKUB',['EKUB — sonlarning eng katta umumiy bo‘luvchisi.'],n=>{const g=n%6+3,a=g*(n%3+2),b=g*(n%3+3);return num(`EKUB(${a}; ${b}) = ?`,gcd(a,b),'Umumiy bo‘luvchilarning eng kattasi.')}),
 T('Arifmetik progressiya',['aₙ = a₁ + (n−1)d.'],n=>{const a=n%7+1,d=n%5+2,m=8+n%6;return num(`a₁ = ${a}, d = ${d}. a${m} hadini toping.`,a+(m-1)*d,`${a} + ${m-1}·${d}.`)}),
 T('To‘g‘ri to‘rtburchak va uchburchak',['S = a·b; uchburchak yuzi a·h/2.'],n=>{const a=n+5,b=2*(n%6+2);return n%2?num(`Asosi ${a}, balandligi ${b} bo‘lgan uchburchak yuzi?`,a*b/2,`${a}·${b}/2.`):num(`Tomonlari ${a} va ${b} bo‘lgan to‘rtburchak perimetri?`,2*(a+b),`2·(${a}+${b}).`)}),
 T('Pifagor teoremasi',['c² = a² + b².'],n=>{const [a,b,c]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][n%4],k=1+Math.floor((n-1)/4)%4;return num(`Katetlari ${a*k} va ${b*k}. Gipotenuza?`,c*k,`√(${(a*k)**2} + ${(b*k)**2}).`)}),
 T('O‘rtacha qiymat',['O‘rtacha = yig‘indi / sonlar soni.'],n=>{const m=n+10,d=n%4+1;return num(`${m-d}, ${m}, ${m+d*2}, ${m-d} sonlarining o‘rtacha qiymati?`,m,`Yig‘indi ${4*m} : 4.`)}),
 T('Tezlik, vaqt, yo‘l',['s = v·t.'],n=>{const s=40+5*n,t=2+n%4;return n%2?num(`Tezlik ${s} km/soat, vaqt ${t} soat. Yo‘l?`,s*t,`${s}·${t}.`,' km'):num(`${s*t} km yo‘l ${t} soatda bosildi. Tezlik?`,s,`${s*t}:${t}.`,' km/soat')}),
];
export default groups.flat().map(([name,pts,qs],i)=>['mg'+(i+1),name,pts,qs]);
