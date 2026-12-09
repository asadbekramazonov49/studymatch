// @ts-nocheck
// Studymatch+: scholarships, visa steps and university notes for students from Uzbekistan.
// A rough guide, not official: amounts and rules change every year. Links go to the official pages.

const t = (en, ru, uz) => ({ en, ru, uz });

// Open to Uzbek citizens for study in any country.
export const SCHOL_ALL = [
  { n: 'El-yurt umidi Foundation', d: t('Uzbekistan’s state foundation that pays for Uzbek citizens to study at leading universities abroad, mostly master’s and PhD, with some bachelor’s places.', 'Государственный фонд Узбекистана, оплачивающий учёбу граждан в ведущих зарубежных вузах — в основном магистратура и PhD, есть места на бакалавриат.', 'O‘zbekiston fuqarolarining xorijdagi yetakchi universitetlarda o‘qishini moliyalashtiradigan davlat jamg‘armasi: asosan magistratura va PhD, bakalavriat uchun ham o‘rinlar bor.'), u: 'https://eyuf.uz/' },
];
const ERASMUS = { n: 'Erasmus Mundus Joint Masters', d: t('Full scholarships for joint master’s programmes taught in two or more European countries. Open to students from any country.', 'Полные стипендии на совместные магистерские программы в двух и более странах Европы. Открыты для студентов из любой страны.', 'Ikki va undan ortiq Yevropa davlatida o‘qitiladigan qo‘shma magistratura dasturlari uchun to‘liq grant. Istalgan davlat talabalari uchun ochiq.'), u: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en' };
const EU = ['Germany', 'Netherlands', 'France', 'Italy', 'Spain', 'Sweden', 'Belgium', 'Denmark', 'Ireland', 'Finland', 'Austria', 'Portugal'];

export const SCHOL = {
  'United States': [
    { n: 'Need-based financial aid', d: t('Many private universities give aid based on family income. A few are need-blind for international students and meet full need (see the note on the university).', 'Многие частные университеты дают помощь по доходу семьи. Некоторые рассматривают иностранцев без учёта финансов и покрывают всю потребность (см. заметку об университете).', 'Ko‘p xususiy universitetlar oila daromadiga qarab moddiy yordam beradi. Ayrimlari xorijliklarni moliyaviy holatiga qaramay qabul qiladi va ehtiyojni to‘liq qoplaydi (universitet haqidagi izohga qarang).'), u: 'https://bigfuture.collegeboard.org/pay-for-college' },
    { n: 'Fulbright Foreign Student Program', d: t('Funds master’s and PhD study in the US. Uzbekistan takes part through the US Embassy in Tashkent.', 'Финансирует магистратуру и PhD в США. Узбекистан участвует через посольство США в Ташкенте.', 'AQShda magistratura va PhD o‘qishini moliyalashtiradi. O‘zbekiston Toshkentdagi AQSh elchixonasi orqali ishtirok etadi.'), u: 'https://foreign.fulbrightonline.org/' },
  ],
  'United Kingdom': [
    { n: 'Chevening Scholarships', d: t('UK government scholarship for a one-year master’s. Covers tuition, living costs and flights. Uzbekistan is eligible.', 'Стипендия правительства Великобритании на годичную магистратуру: обучение, проживание и перелёт. Узбекистан участвует.', 'Buyuk Britaniya hukumatining bir yillik magistratura granti: o‘qish, yashash va parvoz xarajatlari. O‘zbekiston ishtirok etadi.'), u: 'https://www.chevening.org/' },
    { n: 'University scholarships', d: t('Most UK universities have scholarships for international students, usually partial. Search the university’s “international scholarships” page.', 'У большинства британских вузов есть стипендии для иностранцев, обычно частичные. Ищите страницу «international scholarships».', 'Ko‘p Britaniya universitetlarida xorijliklar uchun grantlar bor, odatda qisman. Universitetning “international scholarships” sahifasini qidiring.'), u: 'https://study-uk.britishcouncil.org/scholarships-funding' },
  ],
  Germany: [
    { n: 'DAAD scholarships', d: t('German Academic Exchange Service scholarships, mainly for master’s and PhD. Most public universities charge no tuition (Baden-Württemberg charges non-EU students).', 'Стипендии DAAD, в основном на магистратуру и PhD. Большинство государственных вузов не берут плату за обучение (Баден-Вюртемберг берёт с граждан не из ЕС).', 'DAAD grantlari, asosan magistratura va PhD uchun. Ko‘p davlat universitetlarida o‘qish bepul (Baden-Vyurtemberg Yevropa Ittifoqidan tashqari talabalardan to‘lov oladi).'), u: 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/' },
  ],
  China: [
    { n: 'Chinese Government Scholarship (CSC)', d: t('Covers tuition, housing and a monthly allowance for bachelor’s, master’s and PhD. Apply through the embassy or the university.', 'Покрывает обучение, проживание и ежемесячную стипендию на бакалавриат, магистратуру и PhD. Подача через посольство или вуз.', 'Bakalavriat, magistratura va PhD uchun o‘qish, yotoqxona va oylik stipendiyani qoplaydi. Elchixona yoki universitet orqali topshiriladi.'), u: 'https://www.campuschina.org/' },
  ],
  'South Korea': [
    { n: 'Global Korea Scholarship (GKS)', d: t('Korean government scholarship for bachelor’s, master’s and PhD, with a year of Korean language first. Uzbekistan is eligible.', 'Стипендия правительства Кореи на бакалавриат, магистратуру и PhD, с годом изучения корейского. Узбекистан участвует.', 'Koreya hukumatining bakalavriat, magistratura va PhD granti, avval bir yil koreys tili. O‘zbekiston ishtirok etadi.'), u: 'https://www.studyinkorea.go.kr/' },
  ],
  Japan: [
    { n: 'MEXT scholarship', d: t('Japanese government scholarship covering tuition, a monthly allowance and flights. Apply through the Embassy of Japan in Tashkent.', 'Стипендия правительства Японии: обучение, ежемесячная выплата и перелёт. Подача через посольство Японии в Ташкенте.', 'Yaponiya hukumati granti: o‘qish, oylik to‘lov va parvoz. Toshkentdagi Yaponiya elchixonasi orqali topshiriladi.'), u: 'https://www.studyinjapan.go.jp/en/planning/scholarships/' },
  ],
  'Türkiye': [
    { n: 'Türkiye Bursları', d: t('Turkish government scholarship for all levels: tuition, housing, health insurance and a monthly allowance.', 'Стипендия правительства Турции для всех уровней: обучение, жильё, страховка и ежемесячная выплата.', 'Turkiya hukumatining barcha bosqichlar uchun granti: o‘qish, yotoqxona, sug‘urta va oylik to‘lov.'), u: 'https://www.turkiyeburslari.gov.tr/' },
  ],
  Netherlands: [
    { n: 'NL Scholarship', d: t('A one-off grant of €5,000 for the first year of a bachelor’s or master’s at a participating Dutch university.', 'Разовый грант €5 000 на первый год бакалавриата или магистратуры в участвующем вузе Нидерландов.', 'Ishtirokchi Niderlandiya universitetida bakalavriat yoki magistraturaning birinchi yili uchun bir martalik €5 000 grant.'), u: 'https://www.studyinnl.org/finances/nl-scholarship' },
  ],
  France: [
    { n: 'Eiffel Excellence Scholarship', d: t('French government scholarship for master’s and PhD students, nominated by the French university.', 'Стипендия правительства Франции для магистрантов и аспирантов, по выдвижению французского вуза.', 'Fransiya hukumatining magistrant va doktorantlar uchun granti, fransuz universiteti tavsiyasi bilan.'), u: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence' },
  ],
  Switzerland: [
    { n: 'Swiss Government Excellence Scholarships', d: t('For research, PhD and postdoctoral stays. Check whether Uzbekistan is on this year’s country list.', 'Для исследований, PhD и постдока. Проверьте, есть ли Узбекистан в списке стран этого года.', 'Tadqiqot, PhD va postdok uchun. O‘zbekiston shu yilgi davlatlar ro‘yxatida bor-yo‘qligini tekshiring.'), u: 'https://www.sbfi.admin.ch/scholarships_eng' },
  ],
  Italy: [
    { n: 'Regional DSU grants', d: t('Need-based regional grants that can cover tuition, housing and meals. Popular with students from Central Asia.', 'Региональные гранты по доходу семьи: могут покрыть обучение, жильё и питание. Популярны у студентов из Центральной Азии.', 'Oila daromadiga qarab beriladigan hududiy grantlar: o‘qish, yotoqxona va ovqatni qoplashi mumkin. Markaziy Osiyo talabalari orasida mashhur.'), u: 'https://www.universitaly.it/' },
    { n: 'Italian government scholarships', d: t('Scholarships from the Italian Ministry of Foreign Affairs for foreign students, mostly master’s and PhD.', 'Стипендии МИД Италии для иностранных студентов, в основном магистратура и PhD.', 'Italiya Tashqi ishlar vazirligining xorijiy talabalar uchun grantlari, asosan magistratura va PhD.'), u: 'https://studyinitaly.esteri.it/' },
  ],
  Sweden: [
    { n: 'Swedish Institute Scholarships', d: t('Full master’s scholarships for selected countries. Check whether Uzbekistan is on this year’s list.', 'Полные стипендии на магистратуру для отдельных стран. Проверьте, есть ли Узбекистан в списке этого года.', 'Tanlangan davlatlar uchun to‘liq magistratura grantlari. O‘zbekiston shu yilgi ro‘yxatda bor-yo‘qligini tekshiring.'), u: 'https://si.se/en/apply/scholarships/' },
  ],
  Ireland: [
    { n: 'Government of Ireland International Education Scholarship', d: t('€10,000 and a tuition waiver for one year, for students from outside the EU.', '€10 000 и освобождение от платы за год обучения для студентов не из ЕС.', 'Yevropa Ittifoqidan tashqari talabalar uchun €10 000 va bir yillik o‘qish to‘lovidan ozod qilish.'), u: 'https://hea.ie/policy/internationalisation/goi-ies/' },
  ],
  Canada: [
    { n: 'Lester B. Pearson Scholarship (University of Toronto)', d: t('Covers tuition, books and living costs for four years of a bachelor’s. The school nominates you.', 'Покрывает обучение, книги и проживание на четыре года бакалавриата. Выдвигает школа.', 'Bakalavriatning to‘rt yili uchun o‘qish, kitob va yashash xarajatlarini qoplaydi. Maktab tavsiya qiladi.'), u: 'https://future.utoronto.ca/pearson/' },
    { n: 'UBC International Scholars', d: t('Need-based and merit awards for international students starting a bachelor’s at the University of British Columbia.', 'Награды по потребности и за заслуги для иностранцев, поступающих на бакалавриат в UBC.', 'UBC bakalavriatiga kiruvchi xorijliklar uchun ehtiyoj va yutuqqa qarab beriladigan grantlar.'), u: 'https://you.ubc.ca/financial-planning/scholarships-awards-international-students/' },
  ],
  Australia: [
    { n: 'University scholarships', d: t('Most Australian scholarships for Uzbek students come from the universities themselves. Use the official scholarship search.', 'Большинство стипендий в Австралии для студентов из Узбекистана дают сами вузы. Пользуйтесь официальным поиском.', 'Avstraliyada o‘zbek talabalari uchun grantlarning ko‘pini universitetlarning o‘zi beradi. Rasmiy qidiruvdan foydalaning.'), u: 'https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships' },
  ],
  'Hong Kong SAR China': [
    { n: 'Hong Kong PhD Fellowship Scheme', d: t('A monthly stipend and travel allowance for PhD students. For bachelor’s, check each university’s entrance scholarships.', 'Ежемесячная стипендия и средства на поездки для аспирантов. Для бакалавриата смотрите стипендии вузов.', 'Doktorantlar uchun oylik stipendiya va safar puli. Bakalavriat uchun har bir universitetning kirish grantlarini ko‘ring.'), u: 'https://cerg1.ugc.edu.hk/hkpfs/' },
  ],
  Singapore: [
    { n: 'MOE Tuition Grant', d: t('Lowers tuition at public universities. In return you work in Singapore for three years after graduating.', 'Снижает плату в государственных вузах. Взамен нужно отработать в Сингапуре три года после выпуска.', 'Davlat universitetlarida o‘qish narxini kamaytiradi. Evaziga bitirgach Singapurda uch yil ishlaysiz.'), u: 'https://tgonline.moe.gov.sg/' },
  ],
  'Saudi Arabia': [
    { n: 'Study in Saudi scholarships', d: t('Saudi universities offer full scholarships to international students, including housing and a monthly allowance.', 'Саудовские вузы дают иностранцам полные стипендии с жильём и ежемесячной выплатой.', 'Saudiya universitetlari xorijliklarga yotoqxona va oylik to‘lov bilan to‘liq grant beradi.'), u: 'https://studyinsaudi.moe.gov.sa/' },
  ],
  Malaysia: [
    { n: 'University scholarships', d: t('Tuition in Malaysia is relatively low, and many universities give partial scholarships to international students.', 'Обучение в Малайзии относительно недорогое, многие вузы дают иностранцам частичные стипендии.', 'Malayziyada o‘qish nisbatan arzon, ko‘p universitetlar xorijliklarga qisman grant beradi.'), u: 'https://educationmalaysia.gov.my/' },
  ],
};
EU.forEach((c) => { SCHOL[c] = [...(SCHOL[c] || []), ERASMUS]; });

// How the student visa works for Uzbek citizens
const SCHENGEN = (name) => ({ n: name, d: t('A national (type D) student visa from that country’s embassy. You usually need the admission letter, proof of money for living costs, health insurance and a place to live.', 'Национальная студенческая виза (тип D) в посольстве страны. Обычно нужны письмо о зачислении, подтверждение средств, страховка и жильё.', 'Shu davlat elchixonasidan milliy (D turi) talaba vizasi. Odatda qabul xati, yashash uchun pul borligini tasdiq, sug‘urta va turar joy kerak.') });
export const VISA_INFO = {
  'United States': { n: 'F-1 student visa', d: t('The university sends a Form I-20. You pay the SEVIS fee, fill in the DS-160 and have an interview at the US Embassy in Tashkent. Show that you can pay for your studies.', 'Вуз присылает форму I-20. Вы оплачиваете сбор SEVIS, заполняете DS-160 и проходите собеседование в посольстве США в Ташкенте. Нужно показать, что можете оплатить учёбу.', 'Universitet I-20 formasini yuboradi. SEVIS to‘lovini to‘laysiz, DS-160 ni to‘ldirasiz va Toshkentdagi AQSh elchixonasida suhbatdan o‘tasiz. O‘qishni to‘lay olishingizni ko‘rsatish kerak.') },
  'United Kingdom': { n: 'Student visa', d: t('The university gives you a CAS number. Apply online, show money for tuition and living costs, pay the health surcharge, and take a TB test at an approved clinic.', 'Вуз выдаёт номер CAS. Подайте заявку онлайн, подтвердите средства на учёбу и проживание, оплатите медицинский сбор и сдайте тест на туберкулёз в одобренной клинике.', 'Universitet CAS raqamini beradi. Onlayn ariza topshirasiz, o‘qish va yashash uchun pulni tasdiqlaysiz, tibbiy yig‘imni to‘laysiz va tasdiqlangan klinikada sil (TB) testini topshirasiz.') },
  Canada: { n: 'Study permit', d: t('Apply online with the letter of acceptance and the provincial attestation letter (PAL), proof of funds, and biometrics at a visa centre.', 'Подайте онлайн с письмом о зачислении и провинциальным письмом (PAL), подтверждением средств и биометрией в визовом центре.', 'Qabul xati va viloyat xati (PAL), mablag‘ tasdig‘i bilan onlayn topshirasiz, viza markazida biometrika topshirasiz.') },
  Australia: { n: 'Student visa (subclass 500)', d: t('Apply online with a Confirmation of Enrolment (CoE), proof of funds, health cover (OSHC) and an English test result.', 'Подайте онлайн с подтверждением зачисления (CoE), средствами, страховкой OSHC и результатом теста по английскому.', 'Qabul tasdig‘i (CoE), mablag‘, OSHC sug‘urtasi va ingliz tili natijasi bilan onlayn topshirasiz.') },
  'New Zealand': { n: 'Student visa', d: t('Apply online with an offer of place, proof of funds and health insurance.', 'Подайте онлайн с приглашением вуза, подтверждением средств и страховкой.', 'Universitet taklifi, mablag‘ tasdig‘i va sug‘urta bilan onlayn topshirasiz.') },
  Germany: { n: 'National student visa', d: t('Book an appointment at the German Embassy in Tashkent. You need the admission letter, health insurance and a blocked account (about €11,904 for a year in 2026).', 'Запишитесь в посольство Германии в Ташкенте. Нужны письмо о зачислении, страховка и блокированный счёт (около €11 904 на год в 2026 году).', 'Toshkentdagi Germaniya elchixonasiga yoziling. Qabul xati, sug‘urta va bloklangan hisob (2026 yilda bir yilga taxminan €11 904) kerak.') },
  China: { n: 'X1 student visa', d: t('The university sends an admission letter and a JW201/JW202 form. Apply at the Chinese Embassy, then get a residence permit within 30 days of arriving.', 'Вуз присылает письмо о зачислении и форму JW201/JW202. Подайте в посольство Китая, затем оформите вид на жительство в течение 30 дней после приезда.', 'Universitet qabul xati va JW201/JW202 formasini yuboradi. Xitoy elchixonasiga topshirasiz, kelganingizdan keyin 30 kun ichida yashash ruxsatnomasini olasiz.') },
  'South Korea': { n: 'D-2 student visa', d: t('Apply at the Korean Embassy in Tashkent with the admission letter, proof of funds and your diploma with an apostille.', 'Подайте в посольство Кореи в Ташкенте с письмом о зачислении, подтверждением средств и дипломом с апостилем.', 'Qabul xati, mablag‘ tasdig‘i va apostilli diplom bilan Toshkentdagi Koreya elchixonasiga topshirasiz.') },
  Japan: { n: 'Student visa', d: t('The university applies for a Certificate of Eligibility (CoE) for you. Then apply at the Embassy of Japan in Tashkent.', 'Вуз оформляет для вас сертификат соответствия (CoE). Затем подайте в посольство Японии в Ташкенте.', 'Universitet siz uchun muvofiqlik sertifikatini (CoE) oladi. Keyin Toshkentdagi Yaponiya elchixonasiga topshirasiz.') },
  Singapore: { n: 'Student’s Pass', d: t('The university registers you, then you apply online to the Immigration and Checkpoints Authority (ICA).', 'Вуз регистрирует вас, затем вы подаёте онлайн в службу ICA.', 'Universitet sizni ro‘yxatdan o‘tkazadi, keyin ICA ga onlayn ariza berasiz.') },
  'Hong Kong SAR China': { n: 'Student visa', d: t('The university sponsors your visa application to the Hong Kong Immigration Department.', 'Вуз выступает спонсором вашей визы в иммиграционной службе Гонконга.', 'Universitet Gonkong immigratsiya xizmatiga vizangiz uchun homiylik qiladi.') },
  Malaysia: { n: 'Student Pass', d: t('The university applies through EMGS. You get a visa approval letter, then a single-entry visa.', 'Вуз подаёт через EMGS. Вы получаете письмо одобрения, затем однократную визу.', 'Universitet EMGS orqali topshiradi. Viza tasdiq xatini, keyin bir martalik vizani olasiz.') },
  'United Arab Emirates': { n: 'Student residence visa', d: t('The university sponsors your entry permit and residence visa.', 'Вуз спонсирует разрешение на въезд и резидентскую визу.', 'Universitet kirish ruxsati va rezident vizangizga homiylik qiladi.') },
  'Türkiye': { n: 'Student visa and residence permit', d: t('Apply for a student visa at the Turkish Embassy, then a residence permit after you arrive.', 'Получите студенческую визу в посольстве Турции, затем вид на жительство после приезда.', 'Turkiya elchixonasida talaba vizasini olasiz, kelgach yashash ruxsatnomasini rasmiylashtirasiz.') },
  Switzerland: { n: 'National (type D) visa and residence permit', d: t('Apply at the Swiss embassy with the admission letter and proof of funds. You get a residence permit in Switzerland.', 'Подайте в посольство Швейцарии с письмом о зачислении и подтверждением средств. Вид на жительство оформляется в Швейцарии.', 'Qabul xati va mablag‘ tasdig‘i bilan Shveytsariya elchixonasiga topshirasiz. Yashash ruxsatnomasi Shveytsariyada beriladi.') },
  France: { n: 'Long-stay student visa (VLS-TS)', d: t('Go through Campus France (Études en France), then apply at the French visa centre.', 'Пройдите процедуру Campus France (Études en France), затем подайте в визовый центр Франции.', 'Campus France (Études en France) jarayonidan o‘tasiz, keyin Fransiya viza markaziga topshirasiz.') },
  Italy: { n: 'Type D study visa', d: t('Pre-enrol through Universitaly, then apply at the Italian visa centre. You get a residence permit within 8 days of arriving.', 'Пройдите предзачисление через Universitaly, затем подайте в визовый центр Италии. Вид на жительство — в течение 8 дней после приезда.', 'Universitaly orqali oldindan ro‘yxatdan o‘tasiz, keyin Italiya viza markaziga topshirasiz. Kelgach 8 kun ichida yashash ruxsatnomasi olinadi.') },
  Netherlands: { n: 'MVV and residence permit', d: t('The university applies for you. You collect the entry visa (MVV) at the embassy.', 'Вуз подаёт за вас. Въездную визу (MVV) получаете в посольстве.', 'Universitet siz uchun topshiradi. Kirish vizasini (MVV) elchixonadan olasiz.') },
};
['Spain', 'Sweden', 'Belgium', 'Denmark', 'Finland', 'Austria', 'Portugal', 'Ireland', 'Norway'].forEach((c) => { if (!VISA_INFO[c]) VISA_INFO[c] = SCHENGEN(c === 'Ireland' ? 'Study visa (D)' : 'Student visa / residence permit'); });

// Notes for well-known US universities. Testing policies change: checked December 2026.
const req = t('SAT or ACT required.', 'SAT или ACT обязательны.', 'SAT yoki ACT majburiy.');
const blind = t('Need-blind for international students and meets full demonstrated need.', 'Рассматривает иностранцев без учёта финансов и покрывает всю подтверждённую потребность.', 'Xorijliklarni moliyaviy holatiga qaramay qabul qiladi va tasdiqlangan ehtiyojni to‘liq qoplaydi.');
const aware = t('Need-aware for international students: asking for aid can affect admission, but admitted students get generous aid.', 'Для иностранцев учитывает финансы: запрос помощи может влиять на решение, но принятым дают щедрую помощь.', 'Xorijliklar uchun moliyaviy holatni hisobga oladi: yordam so‘rash qarorga ta’sir qilishi mumkin, lekin qabul qilinganlarga katta yordam beriladi.');
export const UNI_NOTES = {
  MIT: { sat: req, aid: blind },
  'Harvard University': { sat: req, aid: blind },
  'Princeton University': { sat: t('Test-optional now; SAT or ACT required for students entering from fall 2028 (check the admissions page).', 'Пока тесты по желанию; SAT или ACT обязательны для поступающих с осени 2028 (проверьте сайт приёмной комиссии).', 'Hozircha ixtiyoriy; 2028 yil kuzidan kiruvchilar uchun SAT yoki ACT majburiy (qabul sahifasini tekshiring).'), aid: blind },
  'Yale University': { sat: req, aid: t('Meets full demonstrated need for all admitted students, including international students.', 'Покрывает всю подтверждённую потребность всех принятых, включая иностранцев.', 'Barcha qabul qilinganlar, jumladan xorijliklarning tasdiqlangan ehtiyojini to‘liq qoplaydi.') },
  'Stanford University': { sat: req, aid: aware },
  'Brown University': { sat: req, aid: t('Need-blind for international students from the class entering in 2025, and meets full need.', 'С набора 2025 года рассматривает иностранцев без учёта финансов и покрывает всю потребность.', '2025 yilgi qabuldan boshlab xorijliklarni moliyaviy holatiga qaramay qabul qiladi va ehtiyojni to‘liq qoplaydi.') },
  'Dartmouth College': { sat: req, aid: blind },
  'University of Pennsylvania': { sat: req, aid: aware },
  'Cornell University': { sat: req, aid: aware },
  'Columbia University': { sat: t('Test-optional for the 2026–27 cycle.', 'Тесты по желанию в цикле 2026–27.', '2026–27 qabul mavsumida test ixtiyoriy.'), aid: aware },
  'University of Chicago': { sat: t('Test-optional.', 'Тесты по желанию.', 'Test ixtiyoriy.'), aid: aware },
};
export const NOTES_CHECKED = 'December 2026';
