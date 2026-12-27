// @ts-nocheck
// Admission hub: DTM resources, academic lyceum documents and university entrance exams.
// Figures are from the 2026 admission cycle. Update them when the 2027 rules are published.
import React,{useState} from 'react';
import { LANG } from './i18n';

const L=(uz,ru,en)=>LANG==='ru'?ru:LANG==='en'?en:uz;
const card='rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900';
const link='underline text-violet-600 dark:text-violet-300';
const A=({u,children})=><a className={link} href={u} target="_blank" rel="noopener noreferrer">{children}</a>;
const H=({children})=><h3 className="font-semibold text-lg mb-2">{children}</h3>;

function Table({head,rows,foot}){return <div className="overflow-x-auto"><table className="w-full text-sm">
  <thead><tr className="text-left text-slate-500">{head.map((h,i)=><th key={i} className="py-1.5 pr-3 font-medium">{h}</th>)}</tr></thead>
  <tbody>{rows.map((r,i)=><tr key={i} className="border-t border-slate-100 dark:border-white/5">{r.map((c,j)=><td key={j} className="py-2 pr-3 align-top">{c}</td>)}</tr>)}</tbody>
  {foot&&<tfoot><tr className="border-t-2 border-slate-200 dark:border-white/10 font-bold">{foot.map((c,j)=><td key={j} className="py-2 pr-3">{c}</td>)}</tr></tfoot>}
</table></div>}

function Checklist({id,items}){
  const key='sm-docs-'+id;
  const [on,setOn]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch(e){return []}});
  const flip=i=>{const v=on.includes(i)?on.filter(x=>x!==i):[...on,i];setOn(v);try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}};
  return <div><p className="text-xs text-slate-500 mb-2">{L('Tayyor bo‘lganini belgilang','Отмечайте готовое','Tick what is ready')}: {on.filter(i=>i<items.length).length}/{items.length}</p>
    {items.map((t,i)=><label key={i} className="flex gap-3 items-start py-2 text-sm cursor-pointer border-t border-slate-100 dark:border-white/5"><input type="checkbox" className="mt-1 w-4 h-4 accent-violet-600" checked={on.includes(i)} onChange={()=>flip(i)}/><span className={on.includes(i)?'line-through text-slate-400':''}>{t}</span></label>)}</div>;
}

// DTM bachelor's score: 3 compulsory subjects x 10 x 1.1, first major 30 x 3.1, second major 30 x 2.1.
function Calculator(){
  const F=[['ona',L('Ona tili (majburiy)','Родной язык (обязательный)','Native language (compulsory)'),10,1.1],
    ['math',L('Matematika (majburiy)','Математика (обязательная)','Maths (compulsory)'),10,1.1],
    ['tarix',L('O‘zbekiston tarixi (majburiy)','История Узбекистана (обязательная)','History of Uzbekistan (compulsory)'),10,1.1],
    ['m1',L('1-mutaxassislik fani','1-й профильный предмет','First major subject'),30,3.1],
    ['m2',L('2-mutaxassislik fani','2-й профильный предмет','Second major subject'),30,2.1]];
  const [v,setV]=useState({});
  const total=F.reduce((s,[k,,n,p])=>s+Math.min(n,Math.max(0,Math.floor(+v[k]||0)))*p,0);
  return <div className={`${card} p-5`}><H>{L('DTM ball kalkulyatori','Калькулятор баллов DTM','DTM score calculator')}</H>
    <p className="text-sm text-slate-500 mb-3">{L('Nechta savolga to‘g‘ri javob berganingizni yozing.','Введите число правильных ответов.','Type how many answers you got right.')}</p>
    {F.map(([k,l,n,p])=><label key={k} className="flex items-center justify-between gap-3 py-1.5 text-sm"><span>{l}<span className="text-slate-400"> · {n} × {p}</span></span><input type="number" inputMode="numeric" min="0" max={n} value={v[k]??''} onChange={e=>setV({...v,[k]:e.target.value===''?'':String(Math.min(n,Math.max(0,Math.floor(+e.target.value))))})} placeholder="0" className="w-20 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent px-3 py-2 text-right tabular-nums"/></label>)}
    <p className="mt-3 text-3xl font-bold tabular-nums">{total.toFixed(1)} <span className="text-base text-slate-500 font-medium">/ 189</span></p>
  </div>;
}

function Dtm({openTests}){return <div className="grid lg:grid-cols-2 gap-4">
  <div className={`${card} p-5`}><H>{L('Test tuzilishi (bakalavriat)','Структура теста (бакалавриат)','Test structure (bachelor’s)')}</H>
    <Table head={[L('Blok','Блок','Block'),L('Savol','Вопросы','Questions'),L('Ball','Балл','Points'),L('Jami','Всего','Total')]}
      rows={[[L('Majburiy: ona tili, matematika, tarix','Обязательные: родной язык, математика, история','Compulsory: language, maths, history'),'3 × 10','1.1','33'],[L('1-mutaxassislik fani','1-й профильный','First major'),'30','3.1','93'],[L('2-mutaxassislik fani','2-й профильный','Second major'),'30','2.1','63']]}
      foot={[L('Jami','Итого','Total'),'90','','189']}/></div>
  <Calculator/>
  <div className={`${card} p-5`}><H>{L('Rasmiy saytlar','Официальные сайты','Official websites')}</H><ul className="space-y-2 text-sm">
    <li><A u="https://my.uzbmb.uz">my.uzbmb.uz</A>: {L('ro‘yxatdan o‘tish va shaxsiy kabinet','регистрация и личный кабинет','registration and your cabinet')}</li>
    <li><A u="https://gov.uz/oz/uzbmb">gov.uz/oz/uzbmb</A>: {L('Bilim va malakalarni baholash agentligi e’lonlari','объявления Агентства оценки знаний','Knowledge Assessment Agency news')}</li>
    <li><A u="https://lex.uz">lex.uz</A>: {L('qaror va nizomlarning rasmiy matni','официальные тексты постановлений','official texts of the rules')}</li></ul></div>
  <div className={`${card} p-5`}><H>{L('Qanday tayyorlanish kerak','Как готовиться','How to prepare')}</H><ol className="list-decimal pl-5 space-y-1.5 text-sm">
    <li>{L('Vaqtning ko‘p qismini 1-mutaxassislik faniga ajrating: u jami ballning deyarli yarmi.','Больше всего времени отдайте 1-му профильному предмету: это почти половина баллов.','Give most time to your first major: it is almost half of the score.')}</li>
    <li>{L('Majburiy fanlardan har kuni ozgina yeching.','Обязательные предметы решайте понемногу каждый день.','Practise the compulsory subjects a little every day.')}</li>
    <li>{L('Har hafta bitta to‘liq sinov testi ishlang va xatolarni daftarga yozing.','Раз в неделю пишите полный пробный тест и ведите тетрадь ошибок.','Take one full mock a week and keep a mistake notebook.')}</li></ol>
    <button onClick={openTests} className="mt-4 rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700">{L('Mavzuli testlarni ochish','Открыть тесты по темам','Open topic tests')}</button></div>
</div>}

function Lyceum(){return <div className="grid lg:grid-cols-2 gap-4">
  <div className={`${card} p-5`}><H>{L('Akademik litsey uchun hujjatlar','Документы в академический лицей','Documents for an academic lyceum')}</H>
    <Checklist id="lyceum" items={[L('ID-karta yoki tug‘ilganlik haqida guvohnoma','ID-карта или свидетельство о рождении','ID card or birth certificate'),L('3,5×4,5 sm rangli rasm (elektron shaklda)','Цветное фото 3,5×4,5 см (электронное)','3.5×4.5 cm colour photo (digital)'),L('9-sinf shahodatnomasi (attestat)','Аттестат за 9 класс','Grade 9 certificate'),L('Tibbiy ma’lumotnoma (ayrim litseylar so‘raydi)','Медсправка (просят некоторые лицеи)','Medical certificate (some lyceums ask)'),L('Sertifikat yoki olimpiada diplomi, bo‘lsa','Сертификат или диплом олимпиады, если есть','Certificate or olympiad diploma, if you have one')]}/></div>
  <div className={`${card} p-5`}><H>{L('Kirish testi','Вступительный тест','Entrance test')}</H>
    <Table head={[L('Blok','Блок','Block'),L('Savol','Вопросы','Questions'),L('Ball','Балл','Points'),L('Jami','Всего','Total')]}
      rows={[[L('IQ (mantiqiy qobiliyat)','IQ (логика)','IQ (reasoning)'),'20','1.1','22'],[L('Yo‘nalishning 1-fani','1-й предмет направления','Track subject 1'),'20','3.1','62'],[L('Yo‘nalishning 2-fani','2-й предмет направления','Track subject 2'),'20','3.1','62']]}
      foot={[L('Jami','Итого','Total'),'60','','146']}/></div>
  <div className={`${card} p-5`}><H>{L('Qanday topshiriladi','Как подать','How to apply')}</H><ol className="list-decimal pl-5 space-y-1.5 text-sm">
    <li><A u="https://my.edu.uz">my.edu.uz</A> {L('portalida onlayn ariza bering.',': подайте заявление онлайн.',': apply online.')}</li>
    <li>{L('Uchtagacha litseyni tanlash mumkin (ta’lim tili bir xil bo‘lsin).','Можно выбрать до трёх лицеев (с одним языком обучения).','You can choose up to three lyceums (same language of study).')}</li>
    <li>{L('Ruxsatnomani oling va imtihonga boring.','Получите пропуск и приходите на экзамен.','Get your exam pass and sit the test.')}</li></ol></div>
  <div className={`${card} p-5`}><H>{L('2026-yilgi muddatlar (namuna)','Сроки 2026 года (для ориентира)','2026 dates (for reference)')}</H>
    <Table head={[L('Bosqich','Этап','Step'),L('Sana','Дата','Date')]} rows={[[L('Akademik litsey: ariza','Лицей: заявления','Lyceum: applications'),L('10-iyun – 10-iyul','10 июня – 10 июля','10 June – 10 July')],[L('Akademik litsey: imtihon','Лицей: экзамен','Lyceum: exam'),L('24–25-iyul','24–25 июля','24–25 July')],[L('Prezident maktablari (5-sinfga): ariza','Президентские школы (в 5 класс): заявления','Presidential schools (grade 5): applications'),L('25-may – 14-iyun','25 мая – 14 июня','25 May – 14 June')],[L('Ixtisoslashtirilgan maktablar: ariza','Специализированные школы: заявления','Specialised schools: applications'),L('15-may – 4-iyun','15 мая – 4 июня','15 May – 4 June')]]}/>
    <p className="text-sm mt-2"><A u="https://ariza.piima.uz">ariza.piima.uz</A>: {L('Prezident maktablariga ariza','заявления в Президентские школы','Presidential school applications')}</p></div>
</div>}

function University(){return <div className="grid lg:grid-cols-2 gap-4">
  <div className={`${card} p-5`}><H>{L('Qadamma-qadam','Пошагово','Step by step')}</H><ol className="list-decimal pl-5 space-y-2 text-sm">
    <li><A u="https://my.uzbmb.uz">my.uzbmb.uz</A> {L('da ro‘yxatdan o‘ting (pasport/ID, JSHSHIR, telefon raqami).',': зарегистрируйтесь (паспорт/ID, ПИНФЛ, телефон).',': register (passport/ID, personal number, phone).')}</li>
    <li>{L('Test topshiring (iyul–avgust).','Сдайте тест (июль–август).','Sit the test (July–August).')}</li>
    <li>{L('Ballingizni bilgach, 15 kun ichida OTM, yo‘nalish va ta’lim shaklini tanlang.','Узнав балл, за 15 дней выберите вуз, направление и форму обучения.','After your score, choose university, programme and study form within 15 days.')}</li>
    <li>{L('Tavsiya etilmasangiz, qo‘shimcha tanlovni kuzating (2026-yilda 56,7 balldan).','Не прошли? Следите за дополнительным отбором (в 2026 году от 56,7 балла).','Not placed? Watch the extra selection round (from 56.7 points in 2026).')}</li></ol></div>
  <div className={`${card} p-5`}><H>{L('Hujjatlar','Документы','Documents')}</H>
    <Checklist id="university" items={[L('Pasport yoki ID-karta','Паспорт или ID-карта','Passport or ID card'),L('JSHSHIR (shaxsiy raqam)','ПИНФЛ (личный номер)','Personal identification number'),L('Attestat yoki diplom (maktab, litsey, kollej)','Аттестат или диплом (школа, лицей, колледж)','School, lyceum or college certificate'),L('Ishlaydigan telefon raqami','Действующий номер телефона','A working phone number'),L('Milliy yoki chet tili sertifikati, bo‘lsa','Национальный или языковой сертификат, если есть','National or language certificate, if any'),L('Imtiyoz hujjati, bo‘lsa','Документ о льготе, если есть','Proof of a benefit, if any')]}/></div>
  <div className={`${card} p-5`}><H>{L('Sertifikat nima beradi','Что даёт сертификат','What a certificate gives')}</H><ul className="list-disc pl-5 space-y-1.5 text-sm">
    <li>{L('Chet tili B2 (masalan, IELTS 5.5) va yuqori: chet tili fanidan maksimal ball. Filologiya yo‘nalishlarida C1 talab qilinadi.','Язык B2 (например, IELTS 5.5) и выше: максимальный балл по языку. Для филологии нужен C1.','Language level B2 (e.g. IELTS 5.5) or higher: full marks for that language. Philology needs C1.')}</li>
    <li>{L('Fan bo‘yicha milliy sertifikat: A+ va A maksimal ball, B va C mutanosib ball beradi.','Нацсертификат по предмету: A+ и A дают максимум, B и C пропорционально.','National subject certificate: A+ and A give full marks, B and C a share.')}</li>
    <li>{L('Sertifikat amal qilish muddati tugamagan bo‘lishi kerak.','Срок действия сертификата не должен истечь.','The certificate must still be valid.')}</li></ul></div>
  <div className={`${card} p-5`}><H>{L('2026-yilgi muddatlar (namuna)','Сроки 2026 года (для ориентира)','2026 dates (for reference)')}</H>
    <Table head={[L('Bosqich','Этап','Step'),L('Sana','Дата','Date')]} rows={[[L('Ro‘yxatdan o‘tish','Регистрация','Registration'),L('5–25-iyun','5–25 июня','5–25 June')],[L('Test sinovlari','Тестирование','Tests'),L('Iyul–avgust','Июль–август','July–August')],[L('Qo‘shimcha tanlov','Дополнительный отбор','Extra selection'),L('22–28-avgust','22–28 августа','22–28 August')]]}/>
    <p className="text-sm text-slate-500 mt-2">{L('Xalqaro universitetlar (masalan, INHA, IT Park University) o‘z imtihonini o‘tkazadi.','Международные вузы (например, INHA, IT Park University) проводят свои экзамены.','International universities (e.g. INHA, IT Park University) run their own exams.')} <A u="https://inha.uz/prospective-students/admissions/application-guideline/">INHA</A> · <A u="https://itpu.uz/en/bacheloradmission">IT Park University</A></p></div>
</div>}

export function Admission({openTests}){
  const [tab,setTab]=useState(()=>{try{return localStorage.getItem('sm-adm')||'dtm'}catch(e){return 'dtm'}});
  const pick=v=>{setTab(v);try{localStorage.setItem('sm-adm',v)}catch(e){}};
  const tabs=[['dtm',L('DTM','DTM','DTM')],['lyceum',L('Litsey hujjatlari','Документы в лицей','Lyceum documents')],['uni',L('Universitetga kirish','Поступление в вуз','University entrance')]];
  return <div>
    <h2 className="font-display text-2xl sm:text-3xl">{L('Qabul: DTM, litsey va universitet','Поступление: DTM, лицей и вуз','Admission: DTM, lyceum and university')}</h2>
    <p className="text-slate-500 mt-1 mb-4">{L('Hujjatlar, imtihon tuzilishi, muddatlar va rasmiy havolalar bir joyda.','Документы, структура экзаменов, сроки и официальные ссылки в одном месте.','Documents, exam structure, dates and official links in one place.')}</p>
    <div role="tablist" className="flex flex-wrap gap-2 mb-4">{tabs.map(([k,l])=><button key={k} role="tab" aria-selected={tab===k} onClick={()=>pick(k)} className={`rounded-xl px-4 py-2.5 text-sm font-semibold border ${tab===k?'bg-violet-600 border-violet-600 text-white':'border-slate-200 dark:border-white/10 hover:border-violet-400'}`}>{l}</button>)}</div>
    <p className="rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-200 text-sm px-4 py-3 mb-4">{L('Ma’lumotlar 2026-yilgi qabulga oid. 2027-yil qoidalari hali e’lon qilinmagan bo‘lishi mumkin, topshirishdan oldin rasmiy saytdan tekshiring.','Данные относятся к приёму 2026 года. Правила 2027 года могут отличаться: проверьте на официальном сайте перед подачей.','These details are from the 2026 admission. 2027 rules may differ: check the official site before applying.')}</p>
    {tab==='lyceum'?<Lyceum/>:tab==='uni'?<University/>:<Dtm openTests={openTests}/>}
  </div>;
}
