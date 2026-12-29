// @ts-nocheck
import React,{useState,useMemo,useEffect,useRef} from 'react';
import ReactDOM from 'react-dom/client';
import { createPortal } from 'react-dom';
import { tr, LANG, setLang as setLang0 } from './i18n';
import { MAJORS, MAJOR_CATS, GUIDES, SCHOOLS, SAMPLE_TESTS, VISA, TYPICAL } from './data';
import { SAT_MOCK, SAT_MOCK_MINS, IELTS_MOCK, IELTS_MOCK2, SAT_TESTS, WRITING_PROMPTS, BAND_CRITERIA, SAT_DRILLS, FORMULAS, STRATEGIES, SAT_LINKS } from './prep';
import { SCHOL, SCHOL_ALL, VISA_INFO, UNI_NOTES, NOTES_CHECKED } from './abroad';
import {qhash,TOKEN_ITEMS} from './tokens';
import { VOCAB_SETS } from './vocab';
import { Admission } from './admission';
import { Lessons } from './lessons';
import LESSONS from './lessons.data';
import SAT_LESSONS from './satlessons.data';
import { EXAM_SETS, EXAM_CATS, EXAM_INFO } from './exams';
import { UNI_REQ, UNI_REQ_CHECKED } from './unireq';
import { Scholarships, ScholarTeaser } from './scholar';
import { Mistakes } from './mistakes';
import { useStudy, initStudy, syncStudy, recordAnswers } from './study';
import { daysLeft } from './apps';
const L3=(o)=>o[LANG]||o.en;



const P={phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',video:'<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',clip:'<path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',building:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="M12 2 20 7H4z"/>',book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',msg:'<path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',star:'<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',check:'<path d="M20 6 9 17l-5-5"/>',plus:'<path d="M5 12h14M12 5v14"/>',file:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6"/>',cap:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'};
const I=({n,c='w-5 h-5',sw=2})=><svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html:P[n]}}/>;

let PEOPLE=[];


const QS=`1|MIT|United States|Cambridge|massachusetts-institute-technology-mit
2|Imperial College London|United Kingdom|London|imperial-college-london
2|Stanford University|United States|Stanford|stanford-university
4|University of Oxford|United Kingdom|Oxford|university-oxford
5|Harvard University|United States|Cambridge|harvard-university
6|University of Cambridge|United Kingdom|Cambridge|university-cambridge
7|Caltech|United States|Pasadena|california-institute-technology-caltech
8|ETH Zurich|Switzerland|Zürich|eth-zurich
8|UCL|United Kingdom|London|ucl
10|National University of Singapore (NUS)|Singapore|Singapore|national-university-singapore-nus
11|The University of Hong Kong|Hong Kong SAR China|Hong Kong|university-hong-kong
12|Nanyang Technological University (NTU)|Singapore|Singapore|nanyang-technological-university-singapore-ntu-singapore
13|Peking University|China|Beijing|peking-university
14|Tsinghua University|China|Beijing|tsinghua-university
15|University of Pennsylvania|United States|Philadelphia|university-pennsylvania
16|Cornell University|United States|Ithaca|cornell-university
16|Yale University|United States|New Haven|yale-university
18|The Chinese University of Hong Kong (CUHK)|Hong Kong SAR China|Hong Kong|chinese-university-hong-kong-cuhk
19|UNSW Sydney|Australia|Sydney|university-new-south-wales-unsw-sydney
20|Johns Hopkins University|United States|Baltimore|johns-hopkins-university
20|UC Berkeley|United States|Berkeley|university-california-berkeley-ucb
22|EPFL|Switzerland|Lausanne|epfl-ecole-polytechnique-federale-de-lausanne
22|The University of Melbourne|Australia|Melbourne|university-melbourne
24|University of Chicago|United States|Chicago|university-chicago
25|Technical University of Munich|Germany|Munich|technical-university-munich
26|Fudan University|China|Shanghai|fudan-university
27|Princeton University|United States|Princeton|princeton-university
28|The University of Sydney|Australia|Sydney|university-sydney
29|Australian National University (ANU)|Australia|Canberra|australian-national-university-anu
30|McGill University|Canada|Montreal|mcgill-university
31|Monash University|Australia|Melbourne|monash-university
32|University of Toronto|Canada|Toronto|university-toronto
33|HKUST|Hong Kong SAR China|Hong Kong|hong-kong-university-science-technology
34|Université PSL|France|Paris|universite-psl
35|The University of Edinburgh|United Kingdom|Edinburgh|university-edinburgh
36|Shanghai Jiao Tong University|China|Shanghai|shanghai-jiao-tong-university
37|King’s College London|United Kingdom|London|kings-college-london
38|Seoul National University|South Korea|Seoul|seoul-national-university
39|The University of Tokyo|Japan|Tokyo|university-tokyo
40|The University of Manchester|United Kingdom|Manchester|university-manchester
40|The University of Queensland|Australia|Brisbane|university-queensland
42|Yonsei University|South Korea|Seoul|yonsei-university
43|Columbia University|United States|New York City|columbia-university
43|Institut Polytechnique de Paris|France|Paris|institut-polytechnique-de-paris
45|Northwestern University|United States|Evanston|northwestern-university
45|University of British Columbia|Canada|Vancouver|university-british-columbia
47|Zhejiang University|China|Hangzhou|zhejiang-university
48|Delft University of Technology|Netherlands|Delft|delft-university-technology
49|UCLA|United States|Los Angeles|university-california-los-angeles-ucla
50|The Hong Kong Polytechnic University|Hong Kong SAR China|Hong Kong|hong-kong-polytechnic-university
51|University of Michigan-Ann Arbor|United States|Ann Arbor|university-michigan-ann-arbor
52|City University of Hong Kong|Hong Kong SAR China|Hong Kong|city-university-hong-kong-cityuhk
52|Korea University|South Korea|Seoul|korea-university
54|National Taiwan University (NTU)|Taiwan|Taipei|national-taiwan-university-ntu
55|Carnegie Mellon University|United States|Pittsburgh|carnegie-mellon-university
56|Universiti Malaya (UM)|Malaysia|Kuala Lumpur|universiti-malaya-um
57|University of Bristol|United Kingdom|Bristol|university-bristol
58|New York University (NYU)|United States|New York City|new-york-university-nyu
59|KU Leuven|Belgium|Leuven|ku-leuven
60|University of Amsterdam|Netherlands|Amsterdam|university-amsterdam
61|Ludwig-Maximilians-Universität München|Germany|Munich|ludwig-maximilians-universitat-munchen
62|London School of Economics (LSE)|United Kingdom|London|london-school-economics-political-science-lse
63|KFUPM|Saudi Arabia|Dhahran|kfupm
64|Kyoto University|Japan|Kyoto|kyoto-university
65|KAIST|South Korea|Daejeon|kaist
66|Brown University|United States|Providence|brown-university
67|The University of Auckland|New Zealand|Auckland|university-auckland
68|University of Warwick|United Kingdom|Coventry|university-warwick
68|University of Birmingham|United Kingdom|Birmingham|university-birmingham
70|Duke University|United States|Durham|duke-university
71|Lund University|Sweden|Lund|lund-university
72|University of Texas at Austin|United States|Austin|university-texas-austin
73|Sorbonne University|France|Paris|sorbonne-university
74|University of Illinois Urbana-Champaign|United States|Champaign|university-illinois-urbana-champaign
75|Trinity College Dublin|Ireland|Dublin|trinity-college-dublin-university-dublin
76|Université Paris-Saclay|France|Paris|universite-paris-saclay
77|The University of Western Australia|Australia|Perth|university-western-australia
77|University of Leeds|United Kingdom|Leeds|university-leeds
79|Adelaide University|Australia|Adelaide|adelaide-university
80|University of Glasgow|United Kingdom|Glasgow|university-glasgow
81|UC San Diego|United States|San Diego|university-california-san-diego-ucsd
82|KTH Royal Institute of Technology|Sweden|Stockholm|kth-royal-institute-technology
82|The University of Sheffield|United Kingdom|Sheffield|university-sheffield
84|Universidad de Buenos Aires (UBA)|Argentina|Buenos Aires|universidad-de-buenos-aires-uba
85|Durham University|United Kingdom|Durham|durham-university
86|Universität Heidelberg|Germany|Heidelberg|universitat-heidelberg
87|Politecnico di Milano|Italy|Milan|politecnico-di-milano
87|University of Technology Sydney (UTS)|Australia|Sydney|university-technology-sydney-uts
87|Uppsala University|Sweden|Uppsala|uppsala-university
90|Nanjing University|China|Nanjing|nanjing-university
90|University of Copenhagen|Denmark|Copenhagen|university-copenhagen
92|Pennsylvania State University|United States|University Park|pennsylvania-state-university
92|University of Washington|United States|Seattle|university-washington
94|Boston University|United States|Boston|boston-university
95|The University of Osaka|Japan|Osaka|university-osaka
96|University of Alberta|Canada|Edmonton|university-alberta
97|Institute of Science Tokyo|Japan|Tokyo|institute-science-tokyo
97|University of Nottingham|United Kingdom|Nottingham|university-nottingham
98|Freie Universität Berlin|Germany|Berlin|freie-universitaet-berlin
98|University of Zurich|Switzerland|Zürich|university-zurich
100|Purdue University|United States|West Lafayette|purdue-university
100|University College Dublin|Ireland|Dublin|university-college-dublin
102|Tohoku University|Japan
103|Queen Mary University of London|United Kingdom
104|RWTH Aachen University|Germany
105|Technical University of Denmark|Denmark
106|Pohang University of Science And Technology (POSTECH)|South Korea
107|King Saud University|Saudi Arabia
108|Sungkyunkwan University (SKKU)|South Korea
109|Qatar University|Qatar
110|KIT, Karlsruhe Institute of Technology|Germany
111|Sapienza University of Rome|Italy
111|University of Southampton|United Kingdom
113|University of Waterloo|Canada
113|Utrecht University|Netherlands
115|Lomonosov Moscow State University|Russia
115|University of St Andrews|United Kingdom
118|Indian Institute of Technology Delhi (IITD)|India
119|Leiden University|Netherlands
119|Pontificia Universidad Católica de Chile (UC)|Chile
119|RMIT University|Australia
122|Rice University|United States
123|Alma Mater Studiorum - Università di Bologna|Italy
123|University of Helsinki|Finland
125|University of Bath|United Kingdom
126|Aalto University|Finland
126|Macquarie University|Australia
128|Aarhus University|Denmark
128|Universiti Sains Malaysia (USM)|Malaysia
130|Universiti Kebangsaan Malaysia (UKM)|Malaysia
131|University of Oslo|Norway
131|University of Wisconsin-Madison|United States
133|Universidade de São Paulo|Brazil
134|Indian Institute of Technology Bombay (IITB)|India
134|University of Science and Technology of China|China
136|University of Exeter|United Kingdom
137|University of California, Davis|United States
138|Universiti Putra Malaysia (UPM)|Malaysia
139|University of Liverpool|United Kingdom
140|Humboldt-Universität zu Berlin|Germany
140|University of Vienna|Austria
142|Georgia Institute of Technology|United States
142|National Tsing Hua University (NTHU)|Taiwan
142|Western University|Canada
145|Universidad Nacional Autónoma de México (UNAM)|Mexico
146|Tongji University|China
147|Khalifa University|United Arab Emirates
148|Erasmus University Rotterdam|Netherlands
149|Newcastle University|United Kingdom
150|Ghent University|Belgium
150|University of Basel|Switzerland
152|Eindhoven University of Technology|Netherlands
153|University of Southern California|United States
154|Wageningen University & Research|Netherlands
155|Hanyang University|South Korea
156|Nagoya University|Japan
157|University of Groningen|Netherlands
158|Technische Universität Berlin (TU Berlin)|Germany
158|Universiti Teknologi Malaysia|Malaysia
158|University of North Carolina at Chapel Hill|United States
158|University of York|United Kingdom
162|Université de Montréal|Canada
162|Washington University in St. Louis|United States
164|Lancaster University|United Kingdom
165|Universitat de Barcelona|Spain
165|Wuhan University|China
167|Stockholm University|Sweden
168|University of Geneva|Switzerland
169|Texas A&M University|United States
170|Indian Institute of Technology Madras (IITM)|India
171|Kyushu University|Japan
172|Arizona State University|United States
173|University of California, Santa Barbara (UCSB)|United States
174|Chalmers University of Technology|Sweden
174|McMaster University|Canada
174|Queen’s University Belfast|United Kingdom
177|Al-Farabi Kazakh National University|Kazakhstan
177|National Yang Ming Chiao Tung University (NYCU)|Taiwan
179|Cardiff University|United Kingdom
179|Hokkaido University|Japan
179|Queen’s University at Kingston|Canada
182|Michigan State University|United States
183|Emory University|United States
184|University of Cape Town|South Africa
185|Technische Universität Dresden|Germany
185|Universidad de Chile|Chile
185|Vrije Universiteit Amsterdam|Netherlands
188|Tecnológico de Monterrey|Mexico
189|Curtin University|Australia
190|Harbin Institute of Technology|China
191|National Cheng Kung University (NCKU)|Taiwan
191|Technische Universität Wien|Austria
191|Universitas Indonesia|Indonesia
191|University of Bern|Switzerland
195|University of Wollongong|Australia
196|Université catholique de Louvain (UCLouvain)|Belgium
196|University of Reading|United Kingdom
198|University of Otago|New Zealand
199|Complutense University of Madrid|Spain
200|King Abdulaziz University (KAU)|Saudi Arabia
201|The Ohio State University|United States
201|Waseda University|Japan
203|Loughborough University|United Kingdom
204|Università di Padova|Italy
205|Indian Institute of Technology Kharagpur (IIT-KGP)|India
206|Gadjah Mada University|Indonesia
206|Politecnico di Torino|Italy
208|Tel Aviv University|Israel
209|Rheinische Friedrich-Wilhelms-Universität Bonn|Germany
209|Universität Hamburg|Germany
211|Universitat Autònoma de Barcelona|Spain
212|Chulalongkorn University|Thailand
213|Hamad Bin Khalifa University (HBKU)|Qatar
213|Keio University|Japan
215|Massey University|New Zealand
216|Hong Kong Baptist University|Hong Kong SAR China
217|United Arab Emirates University|United Arab Emirates
218|Friedrich-Alexander-Universität Erlangen-Nürnberg|Germany
218|The Hebrew University of Jerusalem|Israel
220|University College Cork|Ireland
221|Indian Institute of Science (IISc) Bangalore|India
221|Indian Institute of Technology Kanpur (IITK)|India
223|American University of Beirut (AUB)|Lebanon
223|University of Twente|Netherlands
225|University of Gothenburg|Sweden
226|Universidad Autónoma de Madrid|Spain
227|Deakin University|Australia
228|University of Florida|United States
228|University of Ottawa|Canada
230|Eberhard Karls Universität Tübingen|Germany
230|Griffith University|Australia
230|University of Strathclyde|United Kingdom
233|Universidad de los Andes|Colombia
233|University of Lausanne|Switzerland
235|École Normale Supérieure de Lyon|France
235|Tianjin University|China
237|Beijing Normal University|China
237|University of Lisbon|Portugal
239|Central European University|Austria
240|Queensland University of Technology (QUT)|Australia
241|La Trobe University|Australia
241|Victoria University of Wellington|New Zealand
243|Beijing Institute of Technology|China
244|The University of Newcastle, Australia|Australia
245|Albert-Ludwigs-Universität Freiburg|Germany
246|Université Paris 1 Panthéon-Sorbonne|France
246|University of Surrey|United Kingdom
248|Université libre de Bruxelles|Belgium
249|University of Calgary|Canada
250|Technical University of Darmstadt|Germany
251|University of Rochester|United States
252|University of California, Irvine|United States
252|University of Maryland, College Park|United States
254|Maastricht University|Netherlands
255|University of Minnesota (System)|United States
255|University of Porto|Portugal
257|University of Canterbury|New Zealand
258|American University of Sharjah|United Arab Emirates
258|Sun Yat-sen University|China
260|University of Massachusetts Amherst|United States
261|Universiti Teknologi PETRONAS (UTP)|Malaysia
261|University of Göttingen|Germany
263|Universitat Pompeu Fabra (Barcelona)|Spain
264|Norwegian University of Science and Technology|Norway
265|Vanderbilt University|United States
266|Singapore University of Technology and Design|Singapore
267|University of Macau|Macao SAR China
268|University of Virginia|United States
269|University of Cologne|Germany
270|Dartmouth College|United States
270|University of Milan|Italy
272|Taylor’s University|Malaysia
273|Charles University|Czechia
273|University of Sussex|United Kingdom
275|University of Galway|Ireland
276|Universitas Airlangga|Indonesia
277|Universidade Estadual de Campinas (Unicamp)|Brazil
277|University of Antwerp|Belgium
279|Istanbul Technical University|Türkiye
279|University of Navarra|Spain
279|University of Pittsburgh|United States
282|UCSI University|Malaysia
283|Radboud University|Netherlands
283|University of Bergen|Norway
283|University of Sharjah|United Arab Emirates
283|University of Southern Denmark (SDU)|Denmark
287|Institut Teknologi Bandung (ITB)|Indonesia
288|University of Aberdeen|United Kingdom
289|Georgetown University|United States
289|University of Warsaw|Poland
291|Swinburne University of Technology|Australia
292|University of Johannesburg|South Africa
293|Universidad Nacional de Colombia|Colombia
293|University of Waikato|New Zealand
295|Vrije Universiteit Brussel (VUB)|Belgium
296|Stellenbosch University|South Africa
296|Xi’an Jiaotong University|China
298|Dalhousie University|Canada
299|Ulsan National Institute of Science and Technology (UNIST)|South Korea
300|Sichuan University|China
300|University of Notre Dame|United States`;
const UNI=QS.split('\n').map(l=>{const [r,n,co,city,sl]=l.split('|');const slug=sl||('q'+r+'-'+n.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40));return {n,t:'University',co,city:city||'',qs:!!sl,r:+r,slug,st:null,intl:null,fac:null,ac:null,tu:null,f:null,str:[],ins:`Ranked #${r} in the QS World University Rankings 2027.`}});
Object.assign(UNI[0],{st:11694,intl:3808,fac:3112,ins:'Ranked #1 in the QS World University Rankings 2027. Student and staff figures are from the QS profile.'});
const INST=UNI;


const grad=h=>`hsl(${h} 34% 40%)`;
const ini=n=>String(n||'?').split(/\s+/).filter(w=>/^\p{L}/u.test(w)).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'?';
const Av0=({p,s='w-12 h-12',x=''})=>p.photo?<img src={p.photo} alt="" className={`${s} ${x} rounded-2xl object-cover shrink-0 shadow-lg`}/>:<div className={`${s} ${x} rounded-2xl grid place-items-center text-white font-bold shrink-0 shadow-lg`} style={{background:grad(p.hue)}}>{ini(p.name)}</div>;
const Av=({p,s,x=''})=>{const f=p&&p.look&&p.look.frame;if(!f||f==='f-none')return <Av0 p={p} s={s} x={x}/>;return <span className={`${x} relative inline-grid shrink-0 rounded-[1.2rem] p-[3px] fr ${f}`} style={{'--acc':p.look.accent||'#4f46e5'}}><Av0 p={p} s={s} x="!shadow-none"/></span>};
const Chip=({children,c=''})=><span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 ${c}`}>{children}</span>;
const card='rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 transition-colors hover:border-slate-300 dark:hover:border-white/25';
const inp='w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 transition';
const btn='inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold select-none transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[.97] disabled:hover:translate-y-0';
const prim=`${btn} text-white bg-gradient-to-b from-violet-500 to-violet-600 hover:to-violet-700 shadow-sm shadow-violet-600/30 hover:shadow-md hover:shadow-violet-600/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none`;
const ghost=`${btn} border border-slate-200 dark:border-white/15 shadow-sm hover:border-violet-400 dark:hover:border-violet-400/60 hover:bg-violet-50 dark:hover:bg-violet-500/10`;

// Rendered into <body> so a transformed parent (cards with hover/animation) cannot move it off screen.
const Modal=({onClose,children})=>{useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose&&onClose()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[onClose]);return createPortal(<div className="fixed inset-0 z-50 grid place-items-center p-4 bg-slate-950/60 backdrop-blur-sm" onClick={onClose}><div className="pop relative w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-white/10 p-6 shadow-2xl" onClick={e=>e.stopPropagation()}><button onClick={onClose} className="absolute z-20 right-4 top-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10"><I n="x" c="w-4 h-4"/></button>{children}</div></div>,document.body)};
const Head=({t,s})=><div className="mb-6 up"><h2 className="text-2xl sm:text-3xl">{tr(t)}</h2><p className="text-slate-500 dark:text-slate-400 mt-1">{tr(s)}</p></div>;
const Tabs=({v,set,opts})=><div className="inline-flex p-1 rounded-2xl bg-slate-200/70 dark:bg-white/10 max-w-full overflow-x-auto">{opts.map(([k,l,ic])=><button key={k} onClick={()=>set(k)} className={`flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${v===k?'bg-white dark:bg-slate-800 shadow text-violet-600 dark:text-violet-300':'text-slate-500 dark:text-slate-400'}`}>{ic&&<I n={ic} c="w-4 h-4"/>}{tr(l)}</button>)}</div>;

const mj=en=>{const m=MAJORS.find(x=>x.en===en);return m?L3(m.name):en};
function Discover({otherAge,me,joined,myId,friends,sent,received,connect,accept,openChat,invite,initMajor}){
  const [sort,setSort]=useState('match'),[mode,setMode]=useState('partner'),[q,setQ]=useState(''),[maxAge,setMaxAge]=useState(30),[major,setMajor]=useState(initMajor||''),[type,setType]=useState('All'),[sel,setSel]=useState(null);
  const extra=[...new Set(PEOPLE.map(p=>p.major))].filter(x=>x&&!MAJORS.some(m=>m.en===x));
  const list=useMemo(()=>PEOPLE.filter(p=>p.id!==myId&&(received.has(p.id)||(p.mode===mode||p.mode==='both')&&(maxAge>=30||p.age<=maxAge)&&(!major||p.major===major)&&(type==='All'||p.type===type)&&(`${p.name} ${p.inst} ${p.target||''} ${p.major} ${(p.skills||[]).join(' ')} ${p.goal}`).toLowerCase().includes(q.toLowerCase()))).map(p=>({...p,_s:matchScore(me,p)})).sort((a,b)=>sort==='match'&&joined?b._s-a._s:sort==='young'?a.age-b.age:0),[mode,q,maxAge,major,type,PEOPLE,sort,me,joined,received.size]);
  const filtered=PEOPLE.filter(p=>p.id!==myId).length-list.length;
  const act=(p,cls='')=>friends.has(p.id)?<button onClick={e=>{e.stopPropagation();openChat(p.id);setSel(null)}} className={`${ghost} ${cls}`}><I n="msg" c="w-4 h-4"/>{tr('Message')}</button>
    :received.has(p.id)?<button onClick={e=>{e.stopPropagation();accept(received.get(p.id),'accepted')}} className={`${prim} ${cls}`}><I n="check" c="w-4 h-4"/>{tr('Accept request')}</button>
    :sent.has(p.id)?<button disabled className={`${ghost} ${cls} opacity-60`}>{tr('Request sent')}</button>
    :<button onClick={e=>{e.stopPropagation();connect(p.id)}} className={`${prim} ${cls}`}><I n="plus" c="w-4 h-4"/>{tr('Connect')}</button>;
  return <div>
    <Head t={mode==='partner'?'Find a study partner':'Find a co-founder'} s="Match with students who share your goals and skills."/>
    <div className="flex flex-wrap gap-3 mb-4 up"><Tabs v={mode} set={setMode} opts={[['partner','Study Partners','book'],['cofounder','Startup Co-founders','rocket']]}/><Tabs v={type} set={setType} opts={[['All','All'],['University','Universities'],['School','Schools']]}/>{joined&&<select aria-label={tr('Sort')} className={inp+' !w-auto'} value={sort} onChange={e=>setSort(e.target.value)}><option value="match">{tr('Best match first')}</option><option value="new">{tr('Newest')}</option><option value="young">{tr('Youngest first')}</option></select>}</div>
    <p className="mb-4 rounded-xl px-4 py-3 text-sm bg-violet-100 dark:bg-violet-500/15 text-violet-900 dark:text-violet-200">{tr(!joined?'You have no profile yet, so only members aged 18 and over are shown. Create a profile to see your own age group.':+me.age<18?'For safety, you only see members under 18. Adults and under-18s are not shown to each other.':'For safety, you only see members aged 18 and over. Adults and under-18s are not shown to each other.')}</p>
    <div className={`${card} p-4 mb-6 grid gap-3 md:grid-cols-4 up`}>
      <div className="relative md:col-span-2"><span className="absolute left-3 top-3 text-slate-400"><I n="search" c="w-4 h-4"/></span><input className={inp+' pl-9'} placeholder={tr('Search name, skills, interests, institution…')} value={q} onChange={e=>setQ(e.target.value)}/></div>
      <select className={inp} value={major} onChange={e=>setMajor(e.target.value)}><option value="">{tr('All majors')}</option>{MAJORS.map(m=><option key={m.en} value={m.en}>{L3(m.name)}</option>)}{extra.map(x=><option key={x} value={x}>{x}</option>)}</select>
      <label className="text-xs text-slate-500 flex flex-col gap-1">{tr('Max age')}: <b className="text-slate-900 dark:text-white">{maxAge>=30?'30+':maxAge}</b><input type="range" min="12" max="30" value={maxAge} onChange={e=>setMaxAge(+e.target.value)} className="accent-violet-600"/></label>
    </div>
    {(filtered>0||otherAge>0)&&<div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-sm text-slate-500">
      {filtered>0&&<span>{tr('Hidden by the tabs and filters above')}: <b>{filtered}</b></span>}
      {otherAge>0&&<span>{tr('In the other age group')}: <b>{otherAge}</b></span>}</div>}
    {!list.length&&(PEOPLE.length?<div className="text-center py-16 text-slate-500">{tr('No matches yet. Try loosening your filters.')}</div>:<div className={`${card} p-10 text-center up`}><h3 className="font-display text-xl">{tr('No one in your age group yet')}</h3><p className="text-slate-500 mt-2 max-w-md mx-auto">{tr('Students appear here once they join through your invite link and create a profile.')}</p><button className={prim+' mt-5'} onClick={invite}><I n="plus" c="w-4 h-4"/>{tr('Get invite link')}</button></div>)}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">{list.map((p,i)=><div key={p.id} className={`${card} p-5 up cursor-pointer overflow-hidden`} style={{animationDelay:`${i*40}ms`,...(p.look?lookTint(lookOf(p)):{})}} onClick={()=>setSel(p)}>
      {p.look&&<div className="relative -mx-5 -mt-5 mb-4 h-16 overflow-hidden" style={{background:bannerBg(lookOf(p))}}><FxLayer fx={lookOf(p).fx}/><div className="absolute inset-x-0 bottom-0 h-0.5" style={{background:lookOf(p).accent}}/></div>}
      <div className="flex gap-3 items-center"><Av p={p}/><div className="min-w-0 flex-1" style={{'--acc':lookOf(p).accent}}><h3 className={`font-semibold truncate ${nameCls(lookOf(p))}`}>{p.name}</h3><p className="text-xs text-slate-500 truncate">{p.look&&p.look.status?`${p.look.emoji||''} ${p.look.status}`:`${mj(p.major)} · ${p.age}`}</p></div>{joined&&<MatchPill v={p._s}/>}</div>
      <p className="text-sm mt-4 text-slate-600 dark:text-slate-300 line-clamp-2">{p.goal}</p>
      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-3"><I n={p.type==='School'?'book':'cap'} c="w-3.5 h-3.5"/>{p.type==='School'?`${tr('Target university')}: ${p.target||'—'}`:p.inst}</div>
      <div className="flex flex-wrap gap-1.5 mt-3">{(p.skills||[]).map(s=><Chip key={s}>{s}</Chip>)}</div>
      {act(p,'w-full mt-4')}
    </div>)}</div>
    {sel&&<Modal onClose={()=>setSel(null)}><div className="-mx-6 -mt-6 mb-1"><ProfileCard p={sel}/></div>{joined&&<div className="mt-4 flex items-center gap-2 text-sm text-slate-500">{tr('Match score')}<MatchPill v={matchScore(me,sel)}/></div>}<div className="mt-5 text-sm"><b>{tr('Looking for')}</b><p className="text-slate-500">{sel.mode==='both'?tr('Study partner')+' & '+tr('Startup co-founder'):sel.mode==='partner'?tr('Study partner'):tr('Startup co-founder')}</p></div>
      <div className="mt-6">{act(sel,'w-full')}</div></Modal>}
  </div>;
}

function Majors({goMajor}){
  const [q,setQ]=useState(''),[cat,setCat]=useState('All'),[sel,setSel]=useState(null);
  const list=MAJORS.filter(m=>(cat==='All'||m.cat===cat)&&(`${m.name.en} ${m.name.ru} ${m.name.uz}`).toLowerCase().includes(q.toLowerCase()));
  const count=m=>PEOPLE.filter(p=>p.major===m.en).length;
  return <div>
    <Head t="Majors" s="Fields of study you can choose, in plain words. Pick one to see who studies it."/>
    <div className="flex flex-wrap gap-3 mb-6 up"><Tabs v={cat} set={setCat} opts={[['All','All'],...MAJOR_CATS.map(c=>[c,c])]}/><div className="relative flex-1 min-w-[200px]"><span className="absolute left-3 top-3 text-slate-400"><I n="search" c="w-4 h-4"/></span><input className={inp+' pl-9'} placeholder={tr('Search majors…')} value={q} onChange={e=>setQ(e.target.value)}/></div></div>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{list.map((m,i)=><div key={m.en} onClick={()=>setSel(m)} className={`${card} p-5 cursor-pointer up`} style={{animationDelay:`${i*25}ms`}}><Chip>{tr(m.cat)}</Chip><h3 className="font-display text-lg mt-3">{L3(m.name)}</h3><p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{L3(m.desc)}</p><p className="text-xs text-slate-500 mt-3">{count(m)} {tr('students on Studymatch')}</p></div>)}</div>
    {!list.length&&<p className="text-center py-16 text-slate-500">{tr('Nothing matches')}</p>}
    {sel&&<Modal onClose={()=>setSel(null)}><Chip>{tr(sel.cat)}</Chip><h3 className="font-display text-2xl mt-2">{L3(sel.name)}</h3><p className="text-slate-600 dark:text-slate-300 mt-3">{L3(sel.desc)}</p><button className={prim+' w-full mt-6'} onClick={()=>{goMajor(sel.en);setSel(null)}}>{tr('Find students in this major')}</button></Modal>}
  </div>;
}

const SATTXT={us:'SAT or ACT: required or optional depending on the university. Check each policy.',some:'SAT is sometimes accepted from international applicants. Check the university.',none:'SAT is usually not required. Admission is based on your school-leaving results.'};
const GRADES='Strong grades are expected, and more so at top-ranked universities.';
const VCOL={easy:'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',medium:'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',hard:'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300'};
const VLAB={easy:'Easy',medium:'Medium',hard:'Hard'};
function Institutions({uinfo}){
  const [q,setQ]=useState(''),[t,setT]=useState('University'),[sort,setSort]=useState('r'),[co,setCo]=useState(''),[sel,setSel]=useState(null);
  const hit=s=>s.toLowerCase().includes(q.toLowerCase());
  const ul=(t==='School'?[]:INST.filter(i=>(!co||i.co===co)&&hit(`${i.n} ${i.co} ${i.city}`))).sort((a,b)=>sort==='s'?(b.st||0)-(a.st||0):sort==='n'?a.n.localeCompare(b.n):a.r-b.r);
  const sl=t==='University'?[]:SCHOOLS.filter(s=>(!co||s.co===co)&&hit(`${s.n} ${s.co} ${s.city}`));
  const countries=[...new Set([...INST.map(i=>i.co),...SCHOOLS.map(s=>s.co)])].sort();
  const Stat=({l,v})=><div className="rounded-xl bg-slate-100 dark:bg-white/5 p-3"><p className="text-xs text-slate-500">{tr(l)}</p><p className="font-semibold">{v}</p></div>;
  const n=x=>x?x.toLocaleString():'—';
  return <div>
    <Head t="Universities and schools" s="The QS World University Rankings 2027 top 300, and schools that offer scholarships or aid."/>
    <div className="flex flex-wrap gap-3 mb-6 up"><Tabs v={t} set={setT} opts={[['University','All Universities','cap'],['School','All Schools','book']]}/>
      <div className="relative flex-1 min-w-[200px]"><span className="absolute left-3 top-3 text-slate-400"><I n="search" c="w-4 h-4"/></span><input className={inp+' pl-9'} placeholder={tr('Search by name, country or city…')} value={q} onChange={e=>setQ(e.target.value)}/></div>
      <select className={inp+' !w-auto'} value={co} onChange={e=>setCo(e.target.value)}><option value="">{tr('All countries')}</option>{countries.map(c=><option key={c} value={c}>{tr(c)}</option>)}</select>
      <select className={inp+' !w-auto'} value={sort} onChange={e=>setSort(e.target.value)}><option value="r">{tr('Sort: Ranking')}</option><option value="s">{tr('Sort: Students')}</option><option value="n">{tr('Sort: Name')}</option></select></div>
    {t!=='School'&&<p className="text-xs text-slate-500 mb-4">{tr('Ranks are from QS World University Rankings 2027. Ties share a rank. Full ranking:')} <a className="underline" href="https://www.topuniversities.com/world-university-rankings" target="_blank" rel="noopener noreferrer">topuniversities.com</a></p>}
    {t!=='University'&&<div className={`${card} p-4 mb-6 text-sm text-slate-600 dark:text-slate-300`}>{tr('Scholarship rules differ by school and change every year, so check each school’s own website before applying.')}</div>}
    <div className="grid md:grid-cols-2 gap-5">
      {sl.map((s,k)=><div key={s.n} onClick={()=>setSel({...s,school:true})} className={`${card} p-5 up cursor-pointer`} style={{animationDelay:`${k*40}ms`}}>{s.tier!=='uzbek'&&<Chip c={s.tier==='local'?'!bg-violet-100 !text-violet-700 dark:!bg-violet-400/15 dark:!text-violet-300':''}>{s.tier==='local'?tr('School in Uzbekistan'):tr('Check aid for international students')}</Chip>}<h3 className="font-semibold mt-3">{s.n}</h3><p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><I n="pin" c="w-3 h-3"/>{s.city}, {tr(s.co)}</p><p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-3">{L3(s.scholar)}</p></div>)}
      {ul.map((i,k)=><div key={i.n} onClick={()=>setSel(i)} className={`${card} p-5 flex gap-4 up cursor-pointer`} style={{animationDelay:`${k*20}ms`}}>
        <div className="w-14 h-14 rounded-xl grid place-items-center font-display text-sm shrink-0 bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">#{i.r}</div>
        <div className="min-w-0"><h3 className="font-semibold">{i.n}</h3><p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><I n="pin" c="w-3 h-3"/>{i.city?i.city+', ':''}{tr(i.co)}</p>
          <div className="flex flex-wrap gap-1.5 mt-2"><span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${VCOL[VISA[i.co]||'medium']}`}>{tr('Visa')}: {tr(VLAB[VISA[i.co]||'medium'])}</span>{(SCHOL[i.co]||[]).length>0&&<span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">{(SCHOL[i.co]||[]).length+SCHOL_ALL.length} {tr('scholarships')}</span>}{UNI_NOTES[i.n]&&/blind/i.test(UNI_NOTES[i.n].aid.en)&&<span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">{tr('Need-blind aid')}</span>}</div></div></div>)}
    </div>
    {!ul.length&&!sl.length&&<div className="text-center py-16 text-slate-500">{tr('No institutions found.')}</div>}
    {sel&&sel.school&&<Modal onClose={()=>setSel(null)}><div className="flex flex-wrap gap-2"><Chip>{tr('School')}</Chip>{sel.tier!=='uzbek'&&<Chip c={sel.tier==='local'?'!bg-violet-100 !text-violet-700 dark:!bg-violet-400/15 dark:!text-violet-300':''}>{sel.tier==='local'?tr('School in Uzbekistan'):tr('Check aid for international students')}</Chip>}</div><h3 className="font-display text-2xl mt-2">{sel.n}</h3><p className="text-sm text-slate-500 flex items-center gap-1"><I n="pin" c="w-3.5 h-3.5"/>{sel.city?sel.city+', ':''}{tr(sel.co)}</p>
      <h4 className="font-semibold mt-5">{tr('Scholarship')}</h4><p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{L3(sel.scholar)}</p>
      <h4 className="font-semibold mt-4">{tr('How to apply')}</h4><p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{L3(sel.how)}</p>
      <a href={sel.url} target="_blank" rel="noopener noreferrer" className={ghost+' w-full mt-5'}>{tr('Official website')}<I n="ext" c="w-4 h-4"/></a></Modal>}
    {sel&&!sel.school&&<Modal onClose={()=>setSel(null)}><Chip>{tr('University')}</Chip><h3 className="font-display text-2xl mt-2">{sel.n}</h3><p className="text-sm text-slate-500 flex items-center gap-1"><I n="pin" c="w-3.5 h-3.5"/>{sel.city?sel.city+', ':''}{tr(sel.co)}</p>
      <div className="grid grid-cols-2 gap-3 mt-5"><Stat l="Ranking" v={`#${sel.r} (QS 2027)`}/><Stat l="Students" v={n(sel.st)}/><Stat l="International students" v={n(sel.intl)}/><Stat l="Faculty staff" v={n(sel.fac)}/><Stat l="Studymatch members" v={PEOPLE.filter(p=>p.inst===sel.n).length}/></div>
      {UNI_REQ[sel.n]&&(()=>{const q=UNI_REQ[sel.n],vi=VISA[sel.co]||'medium';return <div className="mt-5 rounded-xl bg-slate-100 dark:bg-white/5 p-4 text-sm"><h4 className="font-semibold">{tr('Admission requirements')}</h4>
        <ul className="mt-2 space-y-1.5 text-slate-600 dark:text-slate-300"><li><b>{tr('English test')}:</b> {L3(q.eng)}</li><li><b>SAT / ACT:</b> {L3(q.sat)}</li></ul>
        <p className="mt-3 flex items-center gap-2"><b>{tr('Visa for Uzbek citizens')}:</b><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${VCOL[vi]}`}>{tr(VLAB[vi])}</span></p>
        <p className="text-xs text-slate-500 mt-3">{tr('Checked against official sources')}: {UNI_REQ_CHECKED}. {tr('Requirements change and differ by programme, so confirm on the official page.')}</p>
        <a href={q.u} target="_blank" rel="noopener noreferrer" className={ghost+' w-full mt-3'}>{tr('Official admissions page')}<I n="ext" c="w-4 h-4"/></a></div>})()}
      {!UNI_REQ[sel.n]&&(()=>{const ty=TYPICAL[sel.co]||TYPICAL.default,vi=VISA[sel.co]||'medium';return <div className="mt-5 rounded-xl bg-slate-100 dark:bg-white/5 p-4 text-sm"><h4 className="font-semibold">{tr('Typical for universities in this country')}</h4>
        <ul className="mt-2 space-y-1.5 text-slate-600 dark:text-slate-300"><li><b>{tr('English test')}:</b> {ty.e}</li><li><b>SAT / ACT:</b> {tr(SATTXT[ty.s])}</li><li><b>{tr('Grades')}:</b> {tr(GRADES)}</li></ul>
        <p className="mt-3 flex items-center gap-2"><b>{tr('Visa for Uzbek citizens')}:</b><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${VCOL[vi]}`}>{tr(VLAB[vi])}</span></p>
        <p className="text-xs text-slate-500 mt-3">{tr('Our rough guide, not official. These are general ranges for the country, not this university’s own requirements. Rules change and differ by programme, so check the university and the embassy.')}</p></div>})()}
      {(()=>{const note=UNI_NOTES[sel.n],sch=[...(SCHOL[sel.co]||[]),...SCHOL_ALL],vz=VISA_INFO[sel.co];return <>
        {note&&<div className="mt-5 rounded-xl border border-violet-200 dark:border-violet-500/30 bg-violet-50/60 dark:bg-violet-500/10 p-4 text-sm"><h4 className="font-semibold flex items-center gap-2"><I n="cap" c="w-4 h-4 text-violet-600"/>{tr('About this university')}</h4>
          <ul className="mt-2 space-y-1.5 text-slate-600 dark:text-slate-300"><li><b>SAT / ACT:</b> {L3(note.sat)}</li><li><b>{tr('Financial aid')}:</b> {L3(note.aid)}</li></ul>
          <p className="text-xs text-slate-500 mt-2">{tr('Testing and aid policies change often. Checked')}: {NOTES_CHECKED}. {tr('Confirm on the university’s admissions page.')}</p></div>}
        <div className="mt-5"><h4 className="font-semibold flex items-center gap-2"><I n="star" c="w-4 h-4 text-amber-500"/>{tr('Scholarships for Uzbek students')}</h4>
          <div className="mt-2 space-y-2">{sch.map(x=><a key={x.n} href={x.u} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-slate-200 dark:border-white/10 p-3 hover:border-violet-400 transition"><div className="flex items-center justify-between gap-2"><b className="text-sm">{x.n}</b><I n="ext" c="w-3.5 h-3.5 text-slate-400 shrink-0"/></div><p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{L3(x.d)}</p></a>)}</div>
          {!SCHOL[sel.co]&&<p className="text-xs text-slate-500 mt-2">{tr('We have not listed country scholarships here yet. Check the university’s international scholarships page.')}</p>}</div>
        {vz&&<div className="mt-5 rounded-xl bg-slate-100 dark:bg-white/5 p-4 text-sm"><h4 className="font-semibold flex items-center gap-2"><I n="file" c="w-4 h-4 text-violet-600"/>{tr('How to get the visa')}: <span className="font-normal">{vz.n}</span></h4><p className="text-slate-600 dark:text-slate-300 mt-2">{L3(vz.d)}</p></div>}
      </>})()}
      {!UNI_REQ[sel.n]&&(()=>{const u=(uinfo&&uinfo[sel.slug])||{};const has=u.ielts||u.toefl||u.sat||u.gpa||u.deadline||u.scholarship||u.how;return <div className="mt-5"><h4 className="font-semibold">{tr('Admission requirements')}</h4>
        {has?<><div className="grid grid-cols-2 gap-3 mt-2">{[['IELTS',u.ielts],['TOEFL',u.toefl],['SAT / ACT',u.sat],['GPA',u.gpa],['Application deadline',u.deadline]].map(([l,v])=><Stat key={l} l={l} v={v||'—'}/>)}</div>
          {u.scholarship&&<><h4 className="font-semibold mt-4">{tr('Scholarships')}</h4><p className="text-sm text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-line">{u.scholarship}</p></>}
          {u.how&&<><h4 className="font-semibold mt-4">{tr('How to apply')}</h4><p className="text-sm text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-line">{u.how}</p></>}</>
        :<p className="text-sm text-slate-500 mt-2">{tr('Admission details have not been added for this university yet. Open the QS profile or the official admissions page.')}</p>}
        {u.url&&<a href={u.url} target="_blank" rel="noopener noreferrer" className={ghost+' w-full mt-4'}>{tr('Official admissions page')}<I n="ext" c="w-4 h-4"/></a>}</div>})()}
      <p className="text-xs text-slate-500 mt-4">{tr('Student and staff numbers are filled in where the QS profile was available. Open the QS profile for admissions, fees and more.')}</p>
      <a href={sel.qs?`https://www.topuniversities.com/universities/${sel.slug}`:'https://www.topuniversities.com/world-university-rankings'} target="_blank" rel="noopener noreferrer" className={ghost+' w-full mt-5'}>{sel.qs?tr('View full profile on QS'):tr('View full ranking on QS')}<I n="ext" c="w-4 h-4"/></a></Modal>}
  </div>;
}

function Guides(){
  const [c,setC]=useState('IELTS');
  const list=GUIDES.filter(g=>g.cat===c);
  return <div>
    <Head t="Guides" s="Exam prep and study-abroad notes for students in Uzbekistan. Links go to official sources."/>
    <div className="mb-6 up"><Tabs v={c} set={setC} opts={[['IELTS','IELTS'],['SAT','SAT'],['Abroad','Studied abroad'],['Scholarships','Scholarships'],['Resources','Free resources']]}/></div>
    <div className="grid lg:grid-cols-2 gap-5">{list.map(g=><div key={g.id} className={`${card} p-6 up`}><h3 className="font-display text-xl">{L3(g.title)}</h3><p className="text-slate-600 dark:text-slate-300 mt-2 text-sm">{L3(g.sum)}</p>
      <ul className="mt-4 space-y-2.5 text-sm list-disc pl-5 marker:text-violet-600">{(g.pts[LANG]||g.pts.en).map((x,i)=><li key={i}>{x}</li>)}</ul>
      <div className="flex flex-wrap gap-2 mt-5">{g.links.map(k=><a key={k.u} href={k.u} target="_blank" rel="noopener noreferrer" className={ghost+' !py-2 !px-3 text-xs'}>{k.l}<I n="ext" c="w-3.5 h-3.5"/></a>)}</div></div>)}</div>
  </div>;
}

function Files({db,myId,me,flash}){
  const [items,setItems]=useState([]),[cat,setCat]=useState('All'),[q,setQ]=useState(''),[up,setUp]=useState(false),[f,setF]=useState({t:'',k:'Guide',s:''}),[file,setFile]=useState(null),[err,setErr]=useState(''),[busy,setBusy]=useState(false);
  const cats=['All','Guide','Template','Cheat sheet','Notes'];
  useEffect(()=>{if(!db)return;const off=db.collection('materials').onSnapshot(s=>setItems(s.docs.map(x=>({id:x.id,...x.data()})).sort((a,b)=>b.ts-a.ts)));return()=>typeof off==='function'&&off()},[db]);
  const list=items.filter(m=>(cat==='All'||m.k===cat)&&(m.t+m.s).toLowerCase().includes(q.toLowerCase()));
  const size=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
  const publish=async()=>{if(!file||!f.t)return;setErr('');setBusy(true);try{const as=await smApi.use('assets');if(!as)throw 0;const r=await as.upload(file);await db.collection('materials').add({t:f.t,k:f.k,s:f.s||'General',a:me.name||'Member',by:myId,url:r.url,fn:file.name,sz:file.size,ts:Date.now()});setUp(false);setF({t:'',k:'Guide',s:''});setFile(null)}catch(e){setErr(tr('Upload failed')+': '+((e&&(e.message||e.code))||'unknown error')+'. '+tr('Allowed: PDF, images, text, CSV, Markdown, JSON (max 20 MB).'))}setBusy(false)};
  const dl=async m=>{try{const d=await smApi.use('downloads');if(!d)throw 0;const b=await (await fetch(m.url)).blob();await d.save({filename:m.fn,data:b})}catch(e){flash(tr('Download is not available right now.'))}};
  const del=async m=>{try{await db.collection('materials').doc(m.id).delete()}catch(e){flash(tr('Could not delete.'))}};
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-3"><Head t="Useful materials" s="Files shared by the community. Download anything with one tap."/><button className={prim+' mb-6'} onClick={()=>db?setUp(true):flash(tr('Open the shared link while signed in to share files.'))}><I n="plus" c="w-4 h-4"/>{tr("Share material")}</button></div>
    <div className="flex flex-wrap gap-3 mb-6 up"><Tabs v={cat} set={setCat} opts={cats.map(c=>[c,c])}/><div className="relative flex-1 min-w-[200px]"><span className="absolute left-3 top-3 text-slate-400"><I n="search" c="w-4 h-4"/></span><input className={inp+' pl-9'} placeholder={tr("Search materials…")} value={q} onChange={e=>setQ(e.target.value)}/></div></div>
    {!list.length&&<div className={`${card} hover:translate-y-0 p-10 text-center up`}><div className="w-14 h-14 mx-auto rounded-2xl grid place-items-center bg-violet-100 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300"><I n="file" c="w-7 h-7"/></div><h3 className="text-xl font-extrabold mt-4">{items.length?tr('Nothing matches'):tr('No materials yet')}</h3><p className="text-slate-500 mt-1">{items.length?tr('Try another search or category.'):tr('Share the first guide, template or notes with the community.')}</p></div>}
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{list.map((m,i)=><div key={m.id} className={`${card} p-5 flex flex-col up`} style={{animationDelay:`${i*40}ms`}}>
      <div className="flex justify-between"><div className="w-11 h-11 rounded-2xl grid place-items-center bg-violet-100 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300"><I n="file"/></div><Chip>{tr(m.k)}</Chip></div>
      <h3 className="font-bold mt-4 leading-snug">{m.t}</h3><p className="text-xs text-slate-500 mt-1">{m.s} · by {m.a}</p><p className="text-xs text-slate-400 mt-1 truncate">{m.fn} · {size(m.sz)}</p>
      <div className="flex items-center justify-end gap-2 mt-auto pt-4">{m.by===myId&&<button onClick={()=>del(m)} className="text-xs text-slate-500 hover:text-red-500 mr-auto">{tr("Delete")}</button>}<button onClick={()=>dl(m)} className={prim+' !px-4 !py-2'}><I n="dl" c="w-4 h-4"/>{tr("Download")}</button></div></div>)}</div>
    {up&&<Modal onClose={()=>setUp(false)}><h3 className="text-xl font-extrabold mb-4">{tr("Share a material")}</h3><div className="space-y-3">
      <input className={inp} placeholder={tr("Title")} value={f.t} onChange={e=>setF({...f,t:e.target.value})}/><input className={inp} placeholder={tr("Subject (e.g. Physics)")} value={f.s} onChange={e=>setF({...f,s:e.target.value})}/>
      <select className={inp} value={f.k} onChange={e=>setF({...f,k:e.target.value})}>{cats.slice(1).map(c=><option key={c} value={c}>{tr(c)}</option>)}</select>
      <label className="block rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/15 p-6 text-center text-sm text-slate-500 cursor-pointer hover:border-violet-500 transition">{file?file.name+' · '+size(file.size):'Click to choose a file (PDF, image, text, CSV, Markdown, JSON; up to 20 MB)'}<input type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,.txt,.md,.csv,.json" onChange={e=>setFile(e.target.files[0]||null)}/></label>
      <p className="text-xs text-slate-500">{tr("Only share files you created or have the right to share.")}</p>
      {(!f.t||!file)&&<p className="text-xs text-amber-600 dark:text-amber-400">{!f.t?tr('Add a title.'):tr('Choose a file.')}</p>}{err&&<p className="text-xs text-red-500">{err}</p>}<button className={prim+' w-full'} disabled={!f.t||!file||busy} onClick={publish}>{busy?tr('Uploading…'):tr('Publish')}</button></div></Modal>}
  </div>;
}

function Essays({db,myId,me,flash,send}){
  const SEC=['Identity','Challenge','Community','Other'];
  const [items,setItems]=useState([]),[sec,setSec]=useState('Identity'),[open,setOpen]=useState(null),[add,setAdd]=useState(false),[f,setF]=useState({t:'',sec:'Identity',body:'',rev:'',ok:false}),[to,setTo]=useState(''),[files,setFiles]=useState([]),[err,setErr]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{if(!db)return;const off=db.collection('essays').onSnapshot(s=>setItems(s.docs.map(x=>({id:x.id,...x.data()})).sort((a,b)=>b.ts-a.ts)));return()=>typeof off==='function'&&off()},[db]);
  const list=items.filter(e=>e.sec===sec);
  const save=async()=>{setErr('');setBusy(true);try{const imgs=[];if(files.length){const as=await smApi.use('assets');if(!as)throw 0;for(const fl of files){const r=await as.upload(fl);imgs.push(r.url)}}await db.collection('essays').add({t:f.t,sec:f.sec,body:f.body,rev:f.rev,imgs,a:me.name||'Member',by:myId,ts:Date.now()});setAdd(false);setSec(f.sec);setF({t:'',sec:'Identity',body:'',rev:'',ok:false});setFiles([])}catch(e){setErr(tr('Could not publish')+': '+((e&&(e.message||e.code))||'upload failed')+'. '+tr('Use PNG, JPG or WebP images.'))}setBusy(false)};
  const dl=async e=>{try{const d=await smApi.use('downloads');if(!d)throw 0;const base=e.t.replace(/[^\w]+/g,'-').toLowerCase();if(e.imgs&&e.imgs.length){for(let i=0;i<e.imgs.length;i++){const b=await (await fetch(e.imgs[i])).blob();await d.save({filename:`${base}-${i+1}.${(b.type.split('/')[1]||'png').replace('jpeg','jpg')}`,data:b})}}else await d.save({filename:base+'.txt',data:`${e.t}\nby ${e.a}\n\n${e.body}\n\n${e.rev?'REVIEW\n'+e.rev:''}`})}catch(x){flash(tr('Download is not available right now.'))}};
  const share=e=>{if(!to)return flash(tr('Choose a friend first.'));send(to,`${tr('I shared an essay with you')}: “${e.t}” (${tr('Materials')} › ${tr('Essays')} › ${tr(e.sec)})`);flash(tr('Sent in chat'));setTo('')};
  const del=async e=>{try{await db.collection('essays').doc(e.id).delete();setOpen(null)}catch(x){flash(tr('Could not delete.'))}};
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-3"><Head t="Essays" s="Read essays with reviews, download them, or send them to a friend."/><button className={prim+' mb-6'} onClick={()=>db?(setF(v=>({...v,sec})),setAdd(true)):flash(tr('Open the shared link while signed in to add essays.'))}><I n="plus" c="w-4 h-4"/>{tr("Add essay")}</button></div>
    <div className="mb-6 up"><Tabs v={sec} set={setSec} opts={SEC.map(c=>[c,c])}/></div>
    {!list.length&&<div className={`${card} hover:translate-y-0 p-10 text-center up`}><div className="w-14 h-14 mx-auto rounded-2xl grid place-items-center bg-violet-100 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300"><I n="book" c="w-7 h-7"/></div><h3 className="text-xl font-extrabold mt-4">No essays in {tr(sec)} yet</h3><p className="text-slate-500 mt-1">{tr("Add your own essay and, if you like, a review for it.")}</p></div>}
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{list.map((e,i)=><div key={e.id} onClick={()=>setOpen(e)} className={`${card} p-5 cursor-pointer up`} style={{animationDelay:`${i*40}ms`}}>{e.imgs&&e.imgs[0]&&<img src={e.imgs[0]} alt="" className="w-full h-40 object-cover object-top rounded-2xl mb-3"/>}<Chip>{tr(e.sec)}</Chip><h3 className="font-bold mt-3 leading-snug">{e.t}</h3><p className="text-xs text-slate-500 mt-1">by {e.a}{e.rev?' · with review':''}</p>{e.body&&<p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-3">{e.body}</p>}</div>)}</div>
    {open&&<Modal onClose={()=>setOpen(null)}><Chip>{tr(open.sec)}</Chip><h3 className="text-2xl font-extrabold mt-2">{open.t}</h3><p className="text-sm text-slate-500">by {open.a}</p>
      {open.body&&<p className="mt-4 text-sm leading-relaxed whitespace-pre-line">{open.body}</p>}{(open.imgs||[]).map((u,i)=><img key={i} src={u} alt={`Page ${i+1}`} className="mt-4 w-full rounded-xl border border-slate-200 dark:border-white/10"/>)}
      {open.rev&&<div className="mt-5 rounded-2xl bg-violet-50 dark:bg-violet-500/10 p-4"><h4 className="font-bold text-sm mb-1">{tr("Review")}</h4><p className="text-sm whitespace-pre-line text-slate-600 dark:text-slate-300">{open.rev}</p></div>}
      <div className="mt-5 flex flex-wrap gap-2"><button className={prim} onClick={()=>dl(open)}><I n="dl" c="w-4 h-4"/>{tr("Download")}</button>{open.by===myId&&<button className={ghost} onClick={()=>del(open)}>{tr("Delete")}</button>}</div>
      <div className="mt-4 flex gap-2"><select className={inp} value={to} onChange={x=>setTo(x.target.value)}><option value="">{tr("Send to a friend…")}</option>{PEOPLE.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select><button className={ghost} onClick={()=>share(open)}><I n="send" c="w-4 h-4"/>{tr("Send")}</button></div></Modal>}
    {add&&<Modal onClose={()=>setAdd(false)}><h3 className="text-xl font-extrabold mb-4">{tr("Add an essay")}</h3><div className="space-y-3">
      <input className={inp} placeholder={tr("Title")} value={f.t} onChange={e=>setF({...f,t:e.target.value})}/>
      <select className={inp} value={f.sec} onChange={e=>setF({...f,sec:e.target.value})}>{SEC.map(c=><option key={c} value={c}>{tr(c)}</option>)}</select>
      <label className="block rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/15 p-6 text-center text-sm text-slate-500 cursor-pointer hover:border-violet-500 transition">{files.length?`${files.length} image${files.length>1?'s':''} selected`:'Click to upload essay images (PNG, JPG, WebP · up to 6 pages)'}<input type="file" multiple accept="image/png,image/jpeg,image/webp" className="hidden" onChange={e=>setFiles([...e.target.files].slice(0,6))}/></label><textarea rows="4" className={inp} placeholder={tr("Essay text (optional if you upload images)")} value={f.body} onChange={e=>setF({...f,body:e.target.value})}/>
      <textarea rows="4" className={inp} placeholder={tr("Review (optional)")} value={f.rev} onChange={e=>setF({...f,rev:e.target.value})}/>
      <label className="flex gap-2 text-xs text-slate-500"><input type="checkbox" checked={f.ok} onChange={e=>setF({...f,ok:e.target.checked})}/>{tr("I wrote this, or I have the right to share it.")}</label>
      {(()=>{const h=!f.t?tr('Add a title.'):(!f.body&&!files.length)?tr('Upload an image or write the essay text.'):!f.ok?tr('Tick the checkbox above to confirm you have the rights.'):'';return h&&<p className="text-xs text-amber-600 dark:text-amber-400">{h}</p>})()}{err&&<p className="text-xs text-red-500">{err}</p>}<button className={prim+' w-full'} disabled={!f.t||(!f.body&&!files.length)||!f.ok||busy} onClick={save}>{busy?tr('Publishing…'):tr('Publish')}</button></div></Modal>}
  </div>;
}
// ================= Studymatch+: mock tests and SAT prep =================
const fmtT=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
const r10=x=>Math.round(x/10)*10;
// rough score estimate for one SAT section (200–800): a harder module 2 opens the top of the scale
const secScore=(c,n,hard)=>Math.max(200,Math.min(800,r10(200+(c/n)*(hard?600:420))));
const getMocks=()=>{const a=lsGet('sm-mock-results',[]);return Array.isArray(a)?a:[]};
const addMock=r=>{const a=getMocks();a.push({...r,ts:Date.now()});lsSet('sm-mock-results',a.slice(-50));const note=r&&(r.title||r.name)||'';logEarn('mock',25,note);const id=CUR_MOCK;if(id)srvCall(x=>x.mock(id,note))};

// One timed set of questions. In review mode it shows answers and explanations.
function QuizRun({title,sub,qs,mins,passage,review,init,onFinish,onBack,finishLabel}){
  const [ans,setAns]=useState(init||{}),[left,setLeft]=useState((mins||0)*60),[flag,setFlag]=useState({}),[ask,setAsk]=useState(false);
  const done=!!review;const [added,setAdded]=useState(()=>review?qs.filter((q,i)=>(init||{})[i]!==undefined&&init[i]!==q.ans).length:0);const ref=useRef(ans);ref.current=ans;const qid=useMemo(()=>qhash(qs),[qs]);useEffect(()=>{if(!done)srvCall(x=>x.start('quiz',qid))},[qid]);
  const finish=a=>{if(!done){setAdded(recordAnswers(qs.map((q,i)=>[q,a[i]]),sub||title,passage));logEarn('quiz',qs.filter((q,i)=>a[i]===q.ans).length,title);srvCall(x=>x.quiz(qid,a,title))}onFinish(a)};const fin=useRef(finish);fin.current=finish;
  useEffect(()=>{if(done||!mins)return;const id=setInterval(()=>setLeft(x=>{if(x<=1){clearInterval(id);setTimeout(()=>fin.current(ref.current),0);return 0}return x-1}),1000);return()=>clearInterval(id)},[done]);
  useEffect(()=>{window.scrollTo(0,0)},[title]);
  const answered=Object.keys(ans).length,score=qs.filter((q,i)=>ans[i]===q.ans).length;
  return <div className="max-w-3xl">
    <div className={`sticky z-30 -mx-4 px-4 py-3 mb-5 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3`} style={{top:'calc(env(safe-area-inset-top,0px) + 64px)'}}>
      <button className={ghost+' !py-2'} onClick={()=>done||!Object.keys(ans).length?onBack():setAsk(true)}>← {tr('Back')}</button>
      {!done&&<div className="flex items-center gap-3 text-sm"><span className="text-slate-500 tabular-nums">{answered}/{qs.length}</span>{mins>0&&<span className={`font-semibold tabular-nums px-2.5 py-1 rounded-lg ${left<60?'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300':'bg-slate-200/70 dark:bg-white/10'}`}><I n="clock" c="w-3.5 h-3.5 inline -mt-0.5 mr-1"/>{fmtT(left)}</span>}</div>}
      {done&&<span className="font-semibold">{score}/{qs.length}</span>}
    </div>
    {sub&&<p className="text-sm font-semibold text-violet-600 dark:text-violet-300">{sub}</p>}
    <h2 className="text-2xl mb-4">{title}</h2>
    {passage&&<div className={`${card} p-5 mb-6 whitespace-pre-line text-sm leading-relaxed`}>{passage}</div>}
    {done&&added>0&&<p className="mb-4 rounded-xl p-3 text-sm bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">{LANG==='ru'?`Ошибки (${added}) сохранены в «Тетради ошибок» (Материалы).`:LANG==='en'?`Your mistakes (${added}) are in the Mistakes notebook (Materials).`:`Xatolaringiz (${added}) “Xatolar daftari”da saqlandi (Materiallar bo‘limi).`}</p>}
    <div className="space-y-4">{qs.map((q,i)=><div key={i} className={`${card} p-5`}>
      <div className="flex gap-2 justify-between"><p className="font-medium mb-3">{i+1}. {q.q}</p>{!done&&<button onClick={()=>setFlag({...flag,[i]:!flag[i]})} title={tr('Mark for review')} className={`shrink-0 h-8 w-8 grid place-items-center rounded-lg ${flag[i]?'text-amber-500 bg-amber-50 dark:bg-amber-500/10':'text-slate-300 hover:text-slate-500'}`}><I n="bookmark" c="w-4 h-4"/></button>}</div>
      <div className="space-y-2">{q.opts.map((o,j)=>{const picked=ans[i]===j,right=q.ans===j;
        const cls=done?(right?'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10':picked?'border-red-400 bg-red-50 dark:bg-red-500/10':'border-slate-200 dark:border-white/10'):(picked?'border-violet-600 bg-violet-50 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5');
        return <label key={j} className={`flex gap-3 items-start rounded-xl border p-3 text-sm cursor-pointer ${cls}`}><input type="radio" className="mt-1 accent-violet-600" name={title+'q'+i} checked={picked} disabled={done} onChange={()=>setAns({...ans,[i]:j})}/><span><b className="mr-1">{'ABCD'[j]}.</b>{o}</span></label>})}</div>
      {done&&<div className={`text-xs mt-3 rounded-lg p-3 ${ans[i]===q.ans?'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200':'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'}`}>{ans[i]!==q.ans&&<b>{tr('Correct answer')}: {'ABCD'[q.ans]}. </b>}{q.ex}</div>}
    </div>)}</div>
    {!done&&<div className="mt-6 flex flex-wrap items-center gap-3"><button className={prim} onClick={()=>finish(ans)}>{finishLabel||tr('Finish and see score')}</button>{answered<qs.length&&<span className="text-xs text-amber-600 dark:text-amber-400">{qs.length-answered} {tr('questions without an answer')}</span>}</div>}
    {done&&<button className={ghost+' mt-6'} onClick={onBack}>← {tr('Back')}</button>}
    {ask&&<Modal onClose={()=>setAsk(false)}><h3 className="font-display text-xl">{tr('Leave the test?')}</h3><p className="text-sm text-slate-500 mt-2">{tr('Your answers in this test will not be saved.')}</p><div className="flex gap-2 mt-5"><button className={ghost+' flex-1'} onClick={()=>setAsk(false)}>{tr('Keep going')}</button><button className={btn+' flex-1 text-white bg-red-600 hover:bg-red-700'} onClick={onBack}>{tr('Leave test')}</button></div></Modal>}
  </div>;
}

const countRight=(qs,a)=>qs.filter((q,i)=>a[i]===q.ans).length;

// The SAT mock: R&W module 1 → easier/harder module 2 → break → Math module 1 → module 2 → score
function SatMock({cfg,onExit}){
  const NR=cfg.rw.m1.length,NM=cfg.math.m1.length,full=cfg.id!=='mini';
  const [st,setSt]=useState({stage:'intro',a:{}});
  const mod=(sec,k)=>cfg[sec][k];
  const route=(sec,a)=>countRight(mod(sec,'m1'),a[sec+'1']||{})/mod(sec,'m1').length>=0.6?'hard':'easy';
  const steps={rw1:['rw','m1','Reading and Writing','Module 1'],rw2:['rw',null,'Reading and Writing','Module 2'],m1:['math','m1','Math','Module 1'],m2:['math',null,'Math','Module 2']};
  const next={rw1:'rw2',rw2:'break',m1:'m2',m2:'result'};
  if(st.stage==='intro')return <div className="max-w-2xl"><button className={ghost+' !py-2 mb-5'} onClick={onExit}>← {tr('Back')}</button>
    <Chip>SAT</Chip><h2 className="text-3xl mt-3">{tr(cfg.title)}</h2><p className="text-slate-600 dark:text-slate-300 mt-2">{full?tr('The same length and timing as the real digital SAT: 98 questions in 2 hours 14 minutes. Your first module decides whether the second one is easier or harder, just as in Bluebook.'):tr('Built like the real test, at about half the length. Your first module decides whether the second one is easier or harder, just as in Bluebook.')}</p>
    <ol className={`${card} p-5 mt-5 space-y-3 text-sm`}>{[['Reading and Writing','Module 1',NR,cfg.mins.rw],['Reading and Writing','Module 2',NR,cfg.mins.rw],['Break','',0,0],['Math','Module 1',NM,cfg.mins.math],['Math','Module 2',NM,cfg.mins.math]].map(([a,b,n,m],i)=><li key={i} className="flex items-center gap-3"><span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 grid place-items-center text-xs font-bold">{i+1}</span><span className="flex-1"><b>{tr(a)}</b>{b&&` · ${tr(b)}`}</span>{n>0&&<span className="text-slate-500 tabular-nums">{n} {tr('questions')} · {m} {tr('min')}</span>}</li>)}</ol>
    <p className="text-xs text-slate-500 mt-3">{tr('The score at the end is a rough estimate, not an official SAT score. A calculator is allowed in Math.')}</p>
    <button className={prim+' mt-5 !px-6 !py-3'} onClick={()=>setSt({stage:'rw1',a:{}})}><I n="play" c="w-4 h-4"/>{tr('Start mock test')}</button></div>;
  if(st.stage==='break')return <div className="max-w-xl text-center mx-auto py-10"><span className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300 grid place-items-center"><I n="check" c="w-8 h-8"/></span><h2 className="text-3xl mt-5">{tr('Reading and Writing is done')}</h2><p className="text-slate-500 mt-2">{tr('In the real test you get a 10-minute break here. Stretch, drink some water, then start Math.')}</p><button className={prim+' mt-6 !px-6 !py-3'} onClick={()=>setSt({...st,stage:'m1'})}>{tr('Start Math')}</button></div>;
  if(st.stage==='result'||st.stage.startsWith('review')){
    const rr=route('rw',st.a),mr=route('math',st.a);
    const rc=countRight(mod('rw','m1'),st.a.rw1||{})+countRight(mod('rw',rr),st.a.rw2||{}),mc=countRight(mod('math','m1'),st.a.math1||{})+countRight(mod('math',mr),st.a.math2||{});
    const rs=secScore(rc,NR*2,rr==='hard'),ms=secScore(mc,NM*2,mr==='hard'),tot=rs+ms;
    if(st.stage.startsWith('review')){const k=st.stage.slice(7),[sec,m]=[k.startsWith('rw')?'rw':'math',k.endsWith('1')?'m1':(k.startsWith('rw')?rr:mr)];
      return <QuizRun review title={`${tr(sec==='rw'?'Reading and Writing':'Math')} · ${tr(k.endsWith('1')?'Module 1':'Module 2')}`} qs={mod(sec,m)} init={st.a[k]||{}} onBack={()=>setSt({...st,stage:'result'})}/>}
    const Row=({l,c,n,k})=><button onClick={()=>setSt({...st,stage:'review'+k})} className="w-full flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5 text-sm hover:text-violet-600"><span>{l}</span><span className="flex items-center gap-3"><b className="tabular-nums">{c}/{n}</b><span className="text-xs underline">{tr('Review')}</span></span></button>;
    return <div className="max-w-3xl"><button className={ghost+' !py-2 mb-5'} onClick={onExit}>← {tr('Back to mock tests')}</button>
      <div className="rounded-2xl bg-violet-600 text-white p-6 sm:p-8 relative overflow-hidden"><p className="text-violet-100 text-sm">{tr('Estimated score')}</p><div className="flex items-end gap-3 mt-1"><span className="font-display text-7xl leading-none tabular-nums">{tot}</span><span className="pb-2 text-violet-100">/ 1600</span></div>
        <div className="grid grid-cols-2 gap-3 mt-6 max-w-sm">{[['Reading and Writing',rs],['Math',ms]].map(([l,v])=><div key={l} className="rounded-xl bg-white/10 p-3"><p className="text-xs text-violet-100">{tr(l)}</p><b className="font-display text-2xl tabular-nums">{v}</b></div>)}</div>
        <p className="text-xs text-violet-100 mt-4">{full?tr('A rough estimate from our practice questions, not an official score. Compare it with an official Bluebook practice test.'):tr('A rough estimate from a short practice test. Take a full Bluebook practice test for a reliable score.')}</p></div>
      <div className={`${card} p-5 mt-5`}><h3 className="font-semibold mb-1">{tr('Your modules')}</h3><p className="text-xs text-slate-500 mb-2">{tr('Second module')}: {tr('Reading and Writing')} — {tr(rr==='hard'?'harder':'easier')}, {tr('Math')} — {tr(mr==='hard'?'harder':'easier')}</p>
        <Row l={`${tr('Reading and Writing')} · ${tr('Module 1')}`} c={countRight(mod('rw','m1'),st.a.rw1||{})} n={NR} k="rw1"/><Row l={`${tr('Reading and Writing')} · ${tr('Module 2')}`} c={countRight(mod('rw',rr),st.a.rw2||{})} n={NR} k="rw2"/>
        <Row l={`${tr('Math')} · ${tr('Module 1')}`} c={countRight(mod('math','m1'),st.a.math1||{})} n={NM} k="math1"/><Row l={`${tr('Math')} · ${tr('Module 2')}`} c={countRight(mod('math',mr),st.a.math2||{})} n={NM} k="math2"/></div>
      <div className="flex flex-wrap gap-2 mt-5"><button className={prim} onClick={()=>setSt({stage:'rw1',a:{}})}><I n="reset" c="w-4 h-4"/>{tr('Try again')}</button><button className={ghost} onClick={onExit}>{tr('Back to mock tests')}</button></div></div>;
  }
  const [sec,m0,secName,modName]=steps[st.stage];const m=m0||route(sec,st.a);const key=sec+(st.stage.endsWith('1')?'1':'2');
  return <QuizRun key={st.stage} title={`${tr(secName)} · ${tr(modName)}`} sub={`SAT · ${tr(cfg.title)}`} qs={mod(sec,m)} mins={cfg.mins[sec]} finishLabel={tr(next[st.stage]==='result'?'Finish and see score':'Next module')}
    onBack={()=>{setSt({stage:'intro',a:{}})}}
    onFinish={a=>{const A={...st.a,[key]:a};const nx=next[st.stage];
      if(nx==='result'){const rr=route('rw',A),mr=route('math',A);const rs=secScore(countRight(mod('rw','m1'),A.rw1||{})+countRight(mod('rw',rr),A.rw2||{}),NR*2,rr==='hard'),ms=secScore(countRight(mod('math','m1'),A.math1||{})+countRight(mod('math',mr),A.math2||{}),NM*2,mr==='hard');addMock({kind:'SAT',title:cfg.title,score:rs+ms,detail:`R&W ${rs} · Math ${ms}`});confetti()}
      setSt({stage:nx,a:A})}}/>;
}

function WritingMock({onExit}){
  const [st,setSt]=useState(()=>lsGet('sm-writing',{p:0,text:'',started:0,done:false,marks:{}}));
  const save=v=>{setSt(v);lsSet('sm-writing',v)};
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{if(!st.started||st.done)return;const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[st.started,st.done]);
  const left=st.started?Math.max(0,40*60-Math.floor((now-st.started)/1000)):40*60;
  const words=(st.text.trim().match(/\S+/g)||[]).length;
  useEffect(()=>{if(st.started&&!st.done&&left<=0)save({...st,done:true})},[left]);
  const crit=BAND_CRITERIA.map(([c,qs],ci)=>{const yes=qs.filter((_,qi)=>st.marks[ci+'-'+qi]).length;return {c,qs,ci,band:5+yes}});
  let band=crit.reduce((a,x)=>a+x.band,0)/4;if(words<250)band=Math.min(band,5.5);band=Math.round(band*2)/2;
  const copy=()=>{try{navigator.clipboard.writeText(WRITING_PROMPTS[st.p]+'\n\n'+st.text)}catch(e){}};
  return <div className="max-w-3xl"><button className={ghost+' !py-2 mb-5'} onClick={onExit}>← {tr('Back to mock tests')}</button>
    <Chip>IELTS</Chip><h2 className="text-3xl mt-3">{tr('Writing Task 2 mock')}</h2>
    <div className={`${card} p-5 mt-4`}><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-violet-600 dark:text-violet-300">{tr('Task')} {st.p+1}/{WRITING_PROMPTS.length}</p>{!st.started&&<button className="text-xs underline text-slate-500" onClick={()=>save({...st,p:(st.p+1)%WRITING_PROMPTS.length})}>{tr('Another question')}</button>}</div>
      <p className="font-medium mt-2">{WRITING_PROMPTS[st.p]}</p><p className="text-xs text-slate-500 mt-2">{tr('Write at least 250 words. You have 40 minutes.')}</p></div>
    {!st.started?<button className={prim+' mt-5 !px-6 !py-3'} onClick={()=>save({...st,started:Date.now(),done:false,text:'',marks:{}})}><I n="play" c="w-4 h-4"/>{tr('Start writing')}</button>:<>
      <div className="flex items-center justify-between mt-5 mb-2 text-sm"><span className={`tabular-nums font-semibold ${words>=250?'text-emerald-600':'text-slate-500'}`}>{words} {tr('words')}</span>{!st.done&&<span className={`font-semibold tabular-nums px-2.5 py-1 rounded-lg ${left<300?'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300':'bg-slate-200/70 dark:bg-white/10'}`}>{fmtT(left)}</span>}</div>
      <textarea rows="16" className={inp+' leading-relaxed !text-base'} value={st.text} readOnly={st.done} onChange={e=>save({...st,text:e.target.value})} placeholder={tr('Start your essay here…')}/>
      {!st.done?<button className={prim+' mt-4'} onClick={()=>save({...st,done:true})}>{tr('Finish and check')}</button>:<>
        <div className={`${card} p-5 mt-5`}><h3 className="font-semibold">{tr('Check your essay')}</h3><p className="text-sm text-slate-500 mt-1">{tr('Read your essay again and tick what is true. This gives a rough band, not an official one.')}</p>
          <div className="mt-4 space-y-5">{crit.map(x=><div key={x.c}><div className="flex justify-between text-sm"><b>{tr(x.c)}</b><span className="tabular-nums text-violet-600 dark:text-violet-300 font-semibold">≈ {x.band}</span></div>
            {x.qs.map((qq,qi)=><label key={qi} className="flex gap-2 items-start text-sm mt-2 cursor-pointer"><input type="checkbox" className="mt-1 accent-violet-600" checked={!!st.marks[x.ci+'-'+qi]} onChange={()=>save({...st,marks:{...st.marks,[x.ci+'-'+qi]:!st.marks[x.ci+'-'+qi]}})}/><span className="text-slate-600 dark:text-slate-300">{tr(qq)}</span></label>)}</div>)}</div>
          <div className="mt-5 rounded-xl bg-violet-600 text-white p-4 flex items-center justify-between"><span>{tr('Estimated band')}</span><b className="font-display text-3xl">{band.toFixed(1)}</b></div>
          {words<250&&<p className="text-xs text-amber-600 dark:text-amber-400 mt-2">{tr('Essays under 250 words lose marks for task response.')}</p>}</div>
        <div className="flex flex-wrap gap-2 mt-4"><button className={ghost} onClick={copy}>{tr('Copy essay')}</button><button className={ghost} onClick={()=>{addMock({kind:'IELTS',title:'Writing Task 2 mock',score:band.toFixed(1),detail:`${words} ${tr('words')}`});save({p:(st.p+1)%WRITING_PROMPTS.length,text:'',started:0,done:false,marks:{}});onExit()}}><I n="check" c="w-4 h-4"/>{tr('Save result')}</button></div></>}
    </>}
  </div>;
}

function MockTests(){
  const [run,setRun]=useState(null),[ielts,setIelts]=useState(null),[hist,setHist]=useState(getMocks);
  const refresh=()=>setHist(getMocks());
  useEffect(()=>{if(run){CUR_MOCK=run;srvCall(x=>x.start('mock',run))}},[run]);
  const exit=()=>{setRun(null);setIelts(null);refresh()};
  const sat=SAT_TESTS.find(x=>x.id===run);
  if(sat)return <SatMock key={sat.id} cfg={sat} onExit={exit}/>;
  if(run==='writing')return <WritingMock onExit={exit}/>;
  const IM={ielts:IELTS_MOCK,ielts2:IELTS_MOCK2}[run];
  if(IM){const Q=IM.questions;
    return <QuizRun key={run+(ielts?'r':'q')} review={!!ielts} init={ielts||{}} title={IM.title} sub={`IELTS · ${tr('Academic Reading mock')}`} passage={IM.passage} qs={Q} mins={IM.mins}
      onBack={exit} onFinish={a=>{const c=countRight(Q,a);addMock({kind:'IELTS',title:'Academic Reading mock',score:`${c}/${Q.length}`,detail:IM.title});setIelts(a);if(c>=8)confetti()}}/>}
  const best=hist.filter(h=>h.kind==='SAT').reduce((m,h)=>Math.max(m,+h.score||0),0);
  const C=({tag,badge,title,meta,desc,id})=><div className={`${card} p-6 flex flex-col up`}><div className="flex items-center justify-between gap-2"><Chip>{tag}</Chip>{badge&&<span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-violet-600 text-white">{tr(badge)}</span>}</div><h3 className="font-display text-xl mt-3">{tr(title)}</h3><p className="text-sm text-slate-500 mt-1">{meta}</p><p className="text-sm text-slate-600 dark:text-slate-300 mt-3">{tr(desc)}</p><button className={prim+' mt-auto w-full mt-5'} onClick={()=>setRun(id)}><I n="play" c="w-4 h-4"/>{tr('Start mock test')}</button></div>;
  const sm=t=>`${t.rw.m1.length*2+t.math.m1.length*2} ${tr('questions')} · ${(t.mins.rw+t.mins.math)*2} ${tr('min')}`;
  return <div>
    <Head t="Mock tests" s="Timed tests built like the real exams, with explanations for every answer."/>
    <div className="grid lg:grid-cols-[1fr_320px] gap-5">
      <div className="grid sm:grid-cols-2 gap-5 h-fit">
        <C tag="SAT" badge="Full length" title="Full-length Digital SAT practice test" id="full1" meta={sm(SAT_TESTS[1])} desc="98 questions in four adaptive modules, timed like the real test. Set aside about two and a half hours."/>
        <C tag="SAT" badge="Adaptive" title="Digital SAT mini mock" id="mini" meta={sm(SAT_TESTS[0])} desc="Reading and Writing, then Math. Do well on module 1 to unlock the harder module 2 and a higher score."/>
        <C tag="IELTS" title="Academic Reading mock" id="ielts" meta={`${IELTS_MOCK.title} · ${IELTS_MOCK.questions.length} ${tr('questions')} · ${IELTS_MOCK.mins} ${tr('min')}`} desc="True / False / Not given and multiple choice, timed like one part of the real Reading test."/>
        <C tag="IELTS" title="Academic Reading mock" id="ielts2" meta={`${IELTS_MOCK2.title} · ${IELTS_MOCK2.questions.length} ${tr('questions')} · ${IELTS_MOCK2.mins} ${tr('min')}`} desc="A second passage with new questions, for more practice."/>
        <C tag="IELTS" badge="New" title="Writing Task 2 mock" id="writing" meta={`250+ ${tr('words')} · 40 ${tr('min')}`} desc="Write a real Task 2 essay against the clock, then check it against the four official criteria for a rough band."/>
      </div>
      <div className={`${card} p-5 h-fit up`}><h3 className="font-semibold flex items-center gap-2"><I n="trophy" c="w-4 h-4 text-amber-500"/>{tr('Your results')}</h3>
        {best>0&&<p className="text-sm text-slate-500 mt-1">{tr('Best SAT estimate')}: <b className="text-slate-900 dark:text-white">{best}</b></p>}
        {!hist.length?<p className="text-sm text-slate-500 mt-3">{tr('Finish a mock test and your results appear here.')}</p>:<ul className="mt-3 divide-y divide-slate-100 dark:divide-white/5">{hist.slice().reverse().slice(0,8).map((h,i)=><li key={i} className="py-2.5 flex items-center justify-between gap-2 text-sm"><div className="min-w-0"><p className="font-medium truncate">{h.kind} · {tr(h.title)}</p><p className="text-xs text-slate-500">{fd(new Date(h.ts),{day:'numeric',month:'long'})}{h.detail&&` · ${h.detail}`}</p></div><b className="tabular-nums">{h.score}</b></li>)}</ul>}
        <p className="text-[11px] text-slate-500 mt-3">{tr('Results are saved in this browser.')}</p></div>
    </div>
  </div>;
}

function StudyPlan(){
  const [f,setF]=useState(()=>lsGet('sm-satplan',{cur:1100,goal:1400,date:''}));
  const set=k=>e=>{const v={...f,[k]:k==='date'?e.target.value:+e.target.value};setF(v);lsSet('sm-satplan',v)};
  const weeks=f.date?Math.max(1,Math.floor((new Date(f.date+'T09:00')-Date.now())/(7*864e5))):12;
  const gap=Math.max(0,f.goal-f.cur);const hrs=Math.min(20,Math.max(3,Math.ceil(gap/weeks/10)+3));
  const ph=[['Diagnose','Take a full Bluebook practice test. Note your weakest domains.',1],['Build skills','Work through your two weakest domains on Khan Academy and the drills here. Learn the formula sheet.',Math.max(1,Math.round(weeks*.45))],['Timed practice','Do timed modules and one full practice test every two weeks. Keep an error log.',Math.max(1,Math.round(weeks*.35))],['Final review','Two full practice tests, review your error log, and rest the day before the test.',Math.max(1,weeks-1-Math.max(1,Math.round(weeks*.45))-Math.max(1,Math.round(weeks*.35)))]];
  let w=1;
  return <div className={`${card} p-5 up`}><h3 className="font-semibold flex items-center gap-2"><I n="target" c="w-4 h-4 text-violet-600"/>{tr('Your SAT study plan')}</h3>
    <div className="grid sm:grid-cols-3 gap-3 mt-4"><L l="Current score"><input type="number" min="400" max="1600" step="10" className={inp} value={f.cur} onChange={set('cur')}/></L><L l="Target score"><input type="number" min="400" max="1600" step="10" className={inp} value={f.goal} onChange={set('goal')}/></L><L l="Test date"><input type="date" className={inp} value={f.date} onChange={set('date')}/></L></div>
    <div className="grid grid-cols-3 gap-3 mt-4 text-center">{[[weeks,'weeks'],[gap,'points to gain'],[hrs,'hours a week']].map(([v,l])=><div key={l} className="rounded-xl bg-slate-50 dark:bg-white/5 p-3"><b className="font-display text-2xl tabular-nums">{v}</b><p className="text-xs text-slate-500">{tr(l)}</p></div>)}</div>
    <ol className="mt-5 space-y-3">{ph.map(([t,d,n])=>{const a=w,b=w+n-1;w+=n;return <li key={t} className="flex gap-3"><span className="shrink-0 w-20 text-xs font-semibold text-violet-600 dark:text-violet-300 pt-0.5 tabular-nums">{tr('Week')} {a}{b>a?`–${b}`:''}</span><div className="text-sm"><b>{tr(t)}</b><p className="text-slate-500">{tr(d)}</p></div></li>})}</ol>
    {!f.date&&<p className="text-xs text-slate-500 mt-3">{tr('Add your test date for an exact plan. Without it the plan assumes 12 weeks.')}</p>}</div>;
}

function Flashcards(){
  const [sid,setSid]=useState(()=>lsGet('sm-vocab-set','v1')),[i,setI]=useState(0),[flip,setFlip]=useState(false),[list,setList]=useState(false),[known,setKnown]=useState(()=>lsGet('sm-words',[]));
  const set=VOCAB_SETS.find(x=>x.id===sid)||VOCAB_SETS[0];
  const left=set.words.filter(x=>!known.includes(x[0]));const deck=left.length?left:set.words;const w=deck[i%deck.length];
  const all=VOCAB_SETS.flatMap(x=>x.words),total=all.filter(x=>known.includes(x[0])).length,done=set.words.length-left.length;
  const tl=x=>LANG==='ru'?x[2]:x[3];
  const pick=id=>{setSid(id);lsSet('sm-vocab-set',id);setI(0);setFlip(false)};
  const go=k=>{if(k){if(!known.includes(w[0])){logEarn('word',3,w[0]);srvCall(x=>x.word(w[0]))}const v=[...new Set([...known,w[0]])];setKnown(v);lsSet('sm-words',v)}setFlip(false);setI(x=>k?x:x+1)};
  const reset=()=>{const names=set.words.map(x=>x[0]),v=known.filter(x=>!names.includes(x));setKnown(v);lsSet('sm-words',v);setI(0);setFlip(false)};
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-2 mb-3"><div><h3 className="font-display text-xl">{tr('SAT vocabulary')}</h3><p className="text-sm text-slate-500">{total}/{all.length} {tr('learned')}</p></div></div>
    <div className="grid lg:grid-cols-[260px_1fr] gap-5">
      <div className="flex lg:flex-col gap-2 overflow-auto lg:max-h-[30rem] pb-1">{VOCAB_SETS.map((x,n)=>{const k=x.words.filter(y=>known.includes(y[0])).length;return <button key={x.id} onClick={()=>pick(x.id)} aria-pressed={x.id===set.id} className={`shrink-0 text-left rounded-xl border px-3 py-2.5 text-sm transition ${x.id===set.id?'border-violet-400 bg-violet-50 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 hover:border-violet-300'}`}><span className="block font-semibold whitespace-nowrap">{n+1}. {x.title}</span><span className="text-xs text-slate-500 tabular-nums">{k}/{x.words.length}</span></button>})}</div>
      <div className={`${card} p-5 h-fit min-w-0`}>
        <div className="flex items-center justify-between gap-2"><h4 className="font-semibold">{set.title}</h4><button className="text-xs font-semibold text-violet-600 dark:text-violet-300 underline" onClick={()=>setList(!list)}>{list?tr('Flashcards'):tr('Word list')}</button></div>
        <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10 mt-3 overflow-hidden"><div className="h-full bg-emerald-500 transition-all" style={{width:done/set.words.length*100+'%'}}/></div>
        {list?<dl className="mt-4 divide-y divide-slate-100 dark:divide-white/5">{set.words.map(x=><div key={x[0]} className="py-2.5 text-sm"><dt className="font-semibold">{x[0]}{known.includes(x[0])&&<span className="ml-2 text-emerald-600">✓</span>}</dt><dd className="text-slate-500">{x[1]} · <span className="text-violet-600 dark:text-violet-300">{tl(x)}</span></dd></div>)}</dl>:<>
        <button onClick={()=>setFlip(!flip)} className="w-full mt-4 h-52 rounded-2xl border-2 border-dashed border-violet-200 dark:border-violet-500/30 bg-violet-50/50 dark:bg-violet-500/5 grid place-items-center text-center p-4 transition hover:border-violet-400">
          {!flip?<div><p className="font-display text-3xl break-words">{w[0]}</p><p className="text-xs text-slate-500 mt-2">{tr('Tap to see the meaning')}</p></div>:<div className="pop"><p className="font-medium">{w[1]}</p><p className="text-violet-600 dark:text-violet-300 mt-2 text-lg font-semibold">{tl(w)}</p></div>}</button>
        <div className="grid grid-cols-2 gap-2 mt-3"><button className={ghost} onClick={()=>go(false)}>{tr('Again')}</button><button className={prim} onClick={()=>go(true)}><I n="check" c="w-4 h-4"/>{tr('I know it')}</button></div></>}
        {!left.length&&<button className="text-xs text-violet-600 underline mt-3" onClick={reset}>{tr('All learned! Start over')}</button>}
      </div>
    </div>
    <p className="text-xs text-slate-500 mt-4">{tr('Word list compiled by Studymatch.')} {tr('Also recommended:')} <a className="underline" href="https://thecollegepanda.com" target="_blank" rel="noopener noreferrer">The College Panda</a></p>
  </div>;
}

function SatPrep(){
  const [drill,setDrill]=useState(null),[rev,setRev]=useState(null),[stats,setStats]=useState(()=>lsGet('sm-drills',{})),[sec,setSec]=useState('Math'),[view,setView]=useState(()=>lsGet('sm-sat-view2','video'));
  if(drill){const d=SAT_DRILLS.find(x=>x.id===drill);
    return <QuizRun key={drill+(rev?'r':'')} review={!!rev} init={rev||{}} title={d.name} sub={`SAT · ${tr(d.sec)} · ${tr('Drill')}`} qs={d.qs} mins={d.sec==='Math'?8:6}
      onBack={()=>{setDrill(null);setRev(null)}} onFinish={a=>{const c=countRight(d.qs,a);const v={...stats,[d.id]:Math.max(stats[d.id]||0,c)};setStats(v);lsSet('sm-drills',v);setRev(a);if(c===d.qs.length)confetti()}}/>}
  return <div>
    <Head t="SAT prep" s="A study plan, drills for every skill on the test, the formulas to know, and words to learn."/>
    <div className="mb-6"><Tabs v={view} set={v=>{setView(v);lsSet('sm-sat-view2',v)}} opts={[['video','Video walkthroughs','play'],['vocab','Vocabulary','book'],['drills','Skill drills','target'],['plan','Study plan','calendar'],['sheet','Formulas and tips','bulb']]}/></div>
    {view==='video'&&<section><Tabs v={sec} set={setSec} opts={[['Math','Math'],['Reading and Writing','English']]}/>
      <p className="text-sm text-slate-500 my-3">{tr('Walkthroughs of official College Board practice tests. The test after each video uses our own practice questions from the same section.')}</p>
      <Lessons key={sec} lessons={SAT_LESSONS[sec]} sets={SAT_DRILLS} Quiz={QuizRun}/></section>}
    {view==='vocab'&&<Flashcards/>}
    {view==='plan'&&<StudyPlan/>}
    {view==='drills'&&<section><div className="flex flex-wrap items-end justify-between gap-3 mb-4"><div><h3 className="font-display text-xl">{tr('Skill drills')}</h3><p className="text-sm text-slate-500">{tr('Five questions per skill, grouped like the official SAT domains, with explanations.')}</p></div><Tabs v={sec} set={setSec} opts={[['Math','Math'],['Reading and Writing','Reading and Writing']]}/></div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{SAT_DRILLS.filter(d=>d.sec===sec).map((d,i)=>{const b=stats[d.id];return <div key={d.id} className={`${card} p-5 flex flex-col up`} style={{animationDelay:`${i*40}ms`}}>
        <div className="flex items-center justify-between"><span className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 grid place-items-center"><I n={sec==='Math'?'target':'book'} c="w-4 h-4"/></span>{b!=null&&<span className={`text-xs font-bold tabular-nums ${b===d.qs.length?'text-emerald-600':'text-slate-500'}`}>{tr('Best')}: {b}/{d.qs.length}</span>}</div>
        <h4 className="font-semibold mt-3 leading-snug">{tr(d.name)}</h4><p className="text-xs text-slate-500 mt-1">{d.qs.length} {tr('questions')} · {sec==='Math'?8:6} {tr('min')}</p>
        <button className={(b!=null?ghost:prim)+' mt-auto !py-2 w-full mt-4'} onClick={()=>setDrill(d.id)}>{b!=null?tr('Try again'):tr('Start drill')}</button></div>})}</div></section>}
    {view==='sheet'&&<div className="grid lg:grid-cols-[1fr_340px] gap-5">
      <section className={`${card} p-5 up`}><h3 className="font-semibold">{tr('Math formula sheet')}</h3>
        <div className="grid md:grid-cols-2 gap-6 mt-4">{FORMULAS.map(g=><div key={g.t}><p className="text-xs font-semibold text-violet-600 dark:text-violet-300 mb-2">{tr(g.t)}</p><dl className="divide-y divide-slate-100 dark:divide-white/5">{g.items.map(([k,v])=><div key={k} className="py-2 text-sm"><dt className="text-slate-500 text-xs">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>)}</dl></div>)}</div></section>
      <section className={`${card} p-5 up h-fit`}><h3 className="font-semibold flex items-center gap-2"><I n="bulb" c="w-4 h-4 text-amber-500"/>{tr('Test-day strategies')}</h3>
        <ol className="mt-3 space-y-3 text-sm">{STRATEGIES.map((s,i)=><li key={i} className="flex gap-3"><span className="shrink-0 w-6 h-6 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 grid place-items-center text-xs font-bold">{i+1}</span><span className="text-slate-600 dark:text-slate-300">{L3(s)}</span></li>)}</ol>
        <p className="text-xs font-semibold mt-5 mb-2">{tr('Official free resources')}</p><div className="flex flex-wrap gap-2">{SAT_LINKS.map(k=><a key={k.u} href={k.u} target="_blank" rel="noopener noreferrer" className={ghost+' !py-1.5 !px-2.5 text-xs'}>{k.l}<I n="ext" c="w-3 h-3"/></a>)}</div></section>
    </div>}
  </div>;
}

// ---- Duels: 10 SAT questions against a friend or a bot. Same questions for both; faster correct answers score more. ----
const DUEL_N=10,DUEL_SEC=35,DUEL_TTL=15*60*1000;
const DUEL_POOL=(()=>{const seen=new Set(),out=[];const put=(sec,q)=>{if(!q||!q.opts||seen.has(q.q))return;seen.add(q.q);out.push({...q,sec})};
  SAT_DRILLS.forEach(d=>d.qs.forEach(q=>put(d.sec==='Math'?'math':'rw',q)));
  ['rw','math'].forEach(s=>Object.values(SAT_MOCK[s]).forEach(arr=>arr.forEach(q=>put(s,q))));return out})();
const duelPick=(sec,n=DUEL_N)=>{const ids=DUEL_POOL.map((q,i)=>[q,i]).filter(([q])=>sec==='mix'||q.sec===sec).map(x=>x[1]);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}return ids.slice(0,n)};
const duelPts=(ok,ms)=>ok?100+Math.round(50*Math.max(0,1-ms/(DUEL_SEC*1000))):0;
const BOTS={easy:{acc:.5,min:9,max:24,n:'Bot · Easy',hue:150},med:{acc:.72,min:7,max:18,n:'Bot · Medium',hue:35},hard:{acc:.9,min:4,max:11,n:'Bot · Hard',hue:350}};
const DUEL_SECS=[['math','Math'],['rw','Reading & Writing'],['mix','Mixed']];
const secName=k=>tr((DUEL_SECS.find(x=>x[0]===k)||DUEL_SECS[2])[1]);
const duelHist=id=>{const a=lsGet('sm-duels-'+id,[]);return Array.isArray(a)?a:[]};
const duelEarnToday=id=>{const d=lsGet('sm-duel-earn-'+id,{});return d.day===iso(new Date())?d.n:0};
const duelEarn=(id,n,note)=>{const left=Math.max(0,50-duelEarnToday(id));n=Math.min(n,left);if(n>0){logEarn('quiz',n,note);lsSet('sm-duel-earn-'+id,{day:iso(new Date()),n:duelEarnToday(id)+n})}return n};
// Invitations sent to me that I have not answered and that are still fresh.
const duelInvites=(duels,duelp,myId)=>duels.filter(d=>d.to===myId&&Date.now()-(d.ts||0)<DUEL_TTL&&!d.cancel&&!duelp.some(p=>p.duel===d.id&&p.by===myId));

function Dots({ans,cur}){return <div className="flex gap-1">{Array.from({length:DUEL_N},(_,i)=>{const a=ans[i];return <i key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${a?(a.ok?'bg-emerald-500':'bg-rose-500'):i===cur?'bg-violet-400 animate-pulse':'bg-slate-200 dark:bg-white/10'}`}/>})}</div>}

function Duels({db,myId,me,flash,people=[],friends=new Set(),duels=[],duelp=[]}){
  const [sec,setSec]=useState(()=>lsGet('sm-duel-sec','mix')),[lvl,setLvl]=useState(()=>lsGet('sm-duel-lvl','med'));
  const [g,setG]=useState(null); // the duel being played
  const [i,setI]=useState(0),[mine,setMine]=useState([]),[pick,setPick]=useState(null),[t0,setT0]=useState(0),[now,setNow]=useState(Date.now());
  const [bot,setBot]=useState([]),[hist,setHist]=useState(()=>duelHist(myId)),[review,setReview]=useState(false),[earned,setEarned]=useState(0);
  const saved=useRef(false),botT=useRef([]);
  const demo=!!window.__SM_DEMO;
  const fr=people.filter(p=>friends.has(p.id));
  const nm=id=>(people.find(p=>p.id===id)||{}).name||tr('Someone');
  const person=id=>people.find(p=>p.id===id)||{id,name:nm(id),hue:220};
  useEffect(()=>{lsSet('sm-duel-sec',sec)},[sec]);useEffect(()=>{lsSet('sm-duel-lvl',lvl)},[lvl]);
  useEffect(()=>{setHist(duelHist(myId))},[myId]);
  // Opponent progress: the bot's simulated answers, or the friend's own duelp row.
  const oppRow=g&&!g.bot?duelp.find(p=>p.duel===g.id&&p.by===g.opp):null;
  const opp=g?(g.bot?bot:((oppRow&&oppRow.ans)||[])):[];
  const oppDone=g&&(g.bot?bot.length>=DUEL_N:!!(oppRow&&(oppRow.done||oppRow.left)));
  const declined=g&&!g.bot&&oppRow&&oppRow.declined;
  const joined=g&&(g.bot||g.guest||!!oppRow);
  const qs=g?g.qs.map(k=>DUEL_POOL[k]).filter(Boolean):[];
  const done=g&&mine.length>=qs.length&&qs.length>0;
  const score=a=>a.reduce((s,x)=>s+(x.p||0),0);
  const playing=g&&joined&&!declined&&!done;
  // Tick for the question timer.
  useEffect(()=>{if(!playing)return;const iv=setInterval(()=>setNow(Date.now()),250);return()=>clearInterval(iv)},[playing]);
  const left=playing&&pick===null&&t0?Math.max(0,DUEL_SEC-Math.floor((now-t0)/1000)):DUEL_SEC;
  // Start the clock once the opponent is in.
  useEffect(()=>{if(g&&joined&&!t0){setT0(Date.now());setNow(Date.now())}},[g,joined]);
  // Bot plays on its own clock.
  useEffect(()=>{if(!g||!g.bot||!joined)return;const b=BOTS[g.bot];let at=0;botT.current.forEach(clearTimeout);botT.current=g.qs.map((k,n)=>{const ms=Math.round((b.min+Math.random()*(b.max-b.min))*1000);at+=ms+900;const ok=Math.random()<b.acc;return setTimeout(()=>setBot(a=>[...a,{ok,p:duelPts(ok,ms),ms}]),at)});return()=>botT.current.forEach(clearTimeout)},[g&&g.id,joined]);
  // Push my progress so the friend sees it live.
  const push=(ans,extra={})=>{if(!g||g.bot||!db)return;db.collection('duelp').doc(g.id+'_'+myId).set({duel:g.id,by:myId,ans,score:score(ans),done:ans.length>=DUEL_N,ts:Date.now(),...extra}).catch(()=>{})};
  const answer=k=>{if(!playing||pick!==null)return;const q=qs[i];recordAnswers([[q,k]],tr('Duels'));const ms=Date.now()-t0;const ok=k===q.ans;const a=[...mine,{k,ok,ms,p:duelPts(ok,ms)}];setPick(k);setMine(a);push(a);
    setTimeout(()=>{setPick(null);setI(n=>n+1);setT0(Date.now());setNow(Date.now())},ok?700:1300)};
  // Time up on a question.
  useEffect(()=>{if(playing&&t0&&pick===null&&left<=0)answer(-1)},[left,playing,pick,t0]);
  // Keyboard: 1-4 or A-D.
  useEffect(()=>{if(!playing)return;const f=e=>{if(e.target&&/input|textarea/i.test(e.target.tagName))return;const k='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());if(k>=0&&qs[i]&&k<qs[i].opts.length)answer(k)};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)});
  // Result, history and tokens, once both are finished.
  const finished=done&&(oppDone||(g&&g.forfeit));
  useEffect(()=>{if(!finished||saved.current)return;saved.current=true;const a=score(mine),b=score(opp),res=a>b?'win':a<b?'loss':'draw';
    const h=[{opp:g.bot?BOTS[g.bot].n:nm(g.opp),bot:!!g.bot,me:a,them:b,res,sec:g.sec,ts:Date.now()},...duelHist(myId)].slice(0,30);lsSet('sm-duels-'+myId,h);setHist(h);
    const n=res==='win'?(g.bot?(g.bot==='hard'?10:g.bot==='med'?6:3):15):res==='draw'?3:0;setEarned(n?duelEarn(myId,n,res==='win'?tr('Duel won'):tr('Duel draw')):0)},[finished]);
  const reset=()=>{botT.current.forEach(clearTimeout);saved.current=false;setG(null);setI(0);setMine([]);setPick(null);setT0(0);setBot([]);setReview(false);setEarned(0)};
  const startBot=(level,name)=>{reset();setG({id:'bot'+Date.now(),bot:level,name,sec,qs:duelPick(sec)})};
  const challenge=async p=>{if(demo){startBot('med',p.name);return}if(!db)return;const qs=duelPick(sec);try{const r=await db.collection('duels').add({from:myId,to:p.id,sec,qs,ts:Date.now()});reset();setG({id:r.id,opp:p.id,sec,qs,host:true});flash(tr('Challenge sent'))}catch(e){flash(tr('Could not send.'))}};
  const accept=d=>{reset();const g2={id:d.id,opp:d.from,sec:d.sec||'mix',qs:d.qs||[],guest:true};setG(g2);db.collection('duelp').doc(d.id+'_'+myId).set({duel:d.id,by:myId,ans:[],score:0,done:false,ts:Date.now()}).catch(()=>{})};
  const decline=d=>db&&db.collection('duelp').doc(d.id+'_'+myId).set({duel:d.id,by:myId,declined:true,ts:Date.now()}).catch(()=>{});
  const cancel=()=>{if(g&&g.host&&!joined&&db)db.collection('duels').doc(g.id).delete().catch(()=>{});if(g&&!g.bot&&!done)push(mine,{left:true});reset()};
  // Accept from the banner (App stores the id before opening this tab).
  useEffect(()=>{const id=lsGet('sm-duel-join',null);if(!id)return;const d=duels.find(x=>x.id===id);if(d){lsSet('sm-duel-join',null);accept(d)}},[duels]);
  const invites=duelInvites(duels,duelp,myId);
  const meP={hue:262,...me,id:myId,name:me.name||tr('You')};
  const oppP=g?(g.bot?{name:g.name||BOTS[g.bot].n,hue:BOTS[g.bot].hue}:person(g.opp)):null;
  const Player=({p,ans,cur,right})=><div className={`flex-1 min-w-0 flex flex-col gap-2 ${right?'items-end text-right':''}`}><div className={`flex items-center gap-2.5 min-w-0 ${right?'flex-row-reverse':''}`}><Av p={p} s="w-10 h-10"/><div className="min-w-0"><p className="font-semibold text-sm truncate">{p.name}</p><p className="font-display text-xl tabular-nums leading-tight">{score(ans)}</p></div></div><div className="w-full"><Dots ans={ans} cur={cur}/></div></div>;

  if(g){
    const res=finished?(score(mine)>score(opp)?'win':score(mine)<score(opp)?'loss':'draw'):null;
    return <div className="max-w-3xl mx-auto">
      <div className={`${card} hover:translate-y-0 p-4 sm:p-5`}><div className="flex items-center gap-3 sm:gap-6"><Player p={meP} ans={mine} cur={playing?i:-1}/><span className="font-display text-sm text-slate-400 shrink-0">VS</span><Player p={oppP} ans={opp} cur={!oppDone?opp.length:-1} right/></div>
        <div className="flex items-center justify-between mt-4 text-xs text-slate-500"><span>{secName(g.sec)} · {DUEL_N} {tr('questions')}</span><button onClick={cancel} className="hover:text-rose-600">{finished?'':tr('Leave duel')}</button></div></div>
      {declined&&<div className={`${card} hover:translate-y-0 p-8 mt-4 text-center`}><p className="font-display text-xl">{tr('Challenge declined')}</p><p className="text-sm text-slate-500 mt-1">{nm(g.opp)} {tr('can’t play right now.')}</p><div className="flex justify-center gap-2 mt-5"><button className={prim} onClick={()=>startBot(lvl)}>{tr('Play a bot instead')}</button><button className={ghost} onClick={reset}>{tr('Back')}</button></div></div>}
      {!declined&&!joined&&<div className={`${card} hover:translate-y-0 p-8 mt-4 text-center`}><div className="w-12 h-12 mx-auto rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin"/><p className="font-display text-xl mt-5">{tr('Waiting for')} {nm(g.opp)}…</p><p className="text-sm text-slate-500 mt-1">{tr('They get a notification. The duel starts as soon as they accept.')}</p><button className={ghost+' mt-5'} onClick={cancel}>{tr('Cancel')}</button></div>}
      {playing&&qs[i]&&<div className={`${card} hover:translate-y-0 p-5 sm:p-7 mt-4 up`} key={i}>
        <div className="flex items-center justify-between gap-3 mb-4"><span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{tr('Question')} {i+1}/{qs.length} · {qs[i].sec==='math'?tr('Math'):tr('Reading & Writing')}</span><span className={`tabular-nums text-sm font-bold px-2.5 py-1 rounded-full ${left<=5?'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300':'bg-slate-100 dark:bg-white/10'}`}>{left}s</span></div>
        <div className="h-1 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden mb-5"><div className="h-full bg-violet-500 transition-[width] duration-300 ease-linear" style={{width:`${(left/DUEL_SEC)*100}%`}}/></div>
        <p className="leading-relaxed whitespace-pre-wrap">{qs[i].q}</p>
        <div className="grid gap-2.5 mt-5">{qs[i].opts.map((o,k)=>{const sel=pick===k,right=pick!==null&&k===qs[i].ans;return <button key={k} disabled={pick!==null} onClick={()=>answer(k)} className={`flex items-center gap-3 text-left rounded-xl border px-4 py-3 text-sm transition ${right?'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10':sel?'border-rose-500 bg-rose-50 dark:bg-rose-500/10':'border-slate-200 dark:border-white/10 hover:border-violet-400 hover:bg-violet-50/50 dark:hover:bg-violet-500/5'}`}><span className={`w-7 h-7 rounded-lg grid place-items-center text-xs font-bold shrink-0 ${right?'bg-emerald-500 text-white':sel?'bg-rose-500 text-white':'bg-slate-100 dark:bg-white/10'}`}>{'ABCD'[k]}</span>{o}</button>})}</div>
        {pick!==null&&<p className={`mt-4 text-sm font-semibold ${pick===qs[i].ans?'text-emerald-600':'text-rose-600'}`}>{pick===qs[i].ans?`+${mine[mine.length-1].p}`:pick<0?tr('Time is up'):tr('Not quite')}</p>}
      </div>}
      {done&&!finished&&<div className={`${card} hover:translate-y-0 p-8 mt-4 text-center`}><p className="font-display text-xl">{tr('You finished!')} {score(mine)}</p><p className="text-sm text-slate-500 mt-1">{tr('Waiting for')} {oppP.name} ({opp.length}/{DUEL_N})…</p><button className={ghost+' mt-5'} onClick={()=>{if(g.bot){botT.current.forEach(clearTimeout);const b=BOTS[g.bot];setBot(a=>[...a,...g.qs.slice(a.length).map(()=>{const ms=Math.round((b.min+Math.random()*(b.max-b.min))*1000),ok=Math.random()<b.acc;return{ok,p:duelPts(ok,ms),ms}})])}else setG({...g,forfeit:true})}}>{tr('Don’t wait, finish now')}</button></div>}
      {finished&&<div className={`${card} hover:translate-y-0 p-6 sm:p-8 mt-4 text-center up`}>
        <div className={`w-16 h-16 mx-auto rounded-2xl grid place-items-center ${res==='win'?'bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300':res==='loss'?'bg-slate-100 text-slate-500 dark:bg-white/10':'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300'}`}><I n="trophy" c="w-8 h-8"/></div>
        <h3 className="font-display text-3xl mt-4">{res==='win'?tr('You won!'):res==='loss'?tr('You lost'):tr('Draw')}</h3>
        <p className="text-slate-500 mt-1 tabular-nums">{score(mine)} : {score(opp)} · {mine.filter(x=>x.ok).length}/{DUEL_N} {tr('correct')}</p>
        {earned>0&&<p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"><I n="coin" c="w-4 h-4"/>+{earned} {tr('tokens')}</p>}
        <div className="flex flex-wrap justify-center gap-2 mt-6"><button className={prim} onClick={()=>g.bot?startBot(g.bot,g.name):challenge(person(g.opp))}><I n="reset" c="w-4 h-4"/>{tr('Rematch')}</button><button className={ghost} onClick={()=>setReview(!review)}><I n="book" c="w-4 h-4"/>{tr('Review answers')}</button><button className={ghost} onClick={reset}>{tr('Back')}</button></div>
        {review&&<div className="text-left mt-6 space-y-3">{qs.map((q,n)=>{const a=mine[n]||{};return <div key={n} className="rounded-xl border border-slate-200 dark:border-white/10 p-4 text-sm"><p className="whitespace-pre-wrap"><b>{n+1}.</b> {q.q}</p><p className={`mt-2 font-medium ${a.ok?'text-emerald-600':'text-rose-600'}`}>{a.ok?'✓':'✗'} {tr('Your answer')}: {a.k>=0?q.opts[a.k]:tr('no answer')}</p>{!a.ok&&<p className="text-emerald-700 dark:text-emerald-400 mt-1">{tr('Correct')}: {q.opts[q.ans]}</p>}{q.ex&&<p className="text-slate-500 mt-1">{q.ex}</p>}</div>})}</div>}
      </div>}
    </div>;
  }

  const w=hist.filter(h=>h.res==='win').length,l=hist.filter(h=>h.res==='loss').length,d=hist.filter(h=>h.res==='draw').length;
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-4 mb-5"><div><h2 className="text-2xl sm:text-3xl flex items-center gap-2.5"><I n="zap" c="w-7 h-7 text-violet-600 dark:text-violet-400"/>{tr('Duels')}</h2><p className="text-slate-500 dark:text-slate-400 mt-1">{tr('10 SAT questions, the same for both players. Faster correct answers score more.')}</p></div>
      <div className="flex gap-2 text-center">{[[w,'Wins','text-emerald-600'],[l,'Losses','text-rose-600'],[d,'Draws','text-slate-500']].map(([n,t,c])=><div key={t} className="rounded-xl border border-slate-200 dark:border-white/10 px-3.5 py-2 min-w-[4.5rem]"><p className={`font-display text-xl tabular-nums ${c}`}>{n}</p><p className="text-[11px] text-slate-500">{tr(t)}</p></div>)}</div></div>
    <div className="mb-5 flex flex-wrap items-center gap-3"><span className="text-sm font-medium text-slate-500">{tr('Subject')}</span><Seg v={sec} set={setSec} opts={DUEL_SECS.map(([k,t])=>[k,tr(t)])}/></div>
    {invites.length>0&&<div className="mb-5 space-y-2">{invites.map(x=><div key={x.id} className="flex flex-wrap items-center gap-3 rounded-2xl p-4 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/30"><Av p={person(x.from)} s="w-10 h-10"/><p className="flex-1 min-w-0 text-sm"><b>{nm(x.from)}</b> {tr('challenged you to a duel')} · {secName(x.sec)}</p><button className={prim+' !py-2'} onClick={()=>accept(x)}>{tr('Accept')}</button><button className={ghost+' !py-2'} onClick={()=>decline(x)}>{tr('Decline')}</button></div>)}</div>}
    <div className="grid md:grid-cols-2 gap-4">
      <div className={`${card} hover:translate-y-0 p-5 flex flex-col`}><div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl grid place-items-center bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"><I n="target" c="w-5 h-5"/></span><div><h3 className="font-semibold">{tr('Play a bot')}</h3><p className="text-xs text-slate-500">{tr('Start right away, any time.')}</p></div></div>
        <div className="grid grid-cols-3 gap-2 mt-5">{Object.entries(BOTS).map(([k,b])=><button key={k} onClick={()=>setLvl(k)} aria-pressed={lvl===k} className={`rounded-xl border px-3 py-3 text-center transition ${lvl===k?'border-violet-500 bg-violet-50 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 hover:border-slate-300'}`}><p className="text-sm font-semibold">{tr({easy:'Easy',med:'Medium',hard:'Hard'}[k])}</p><p className="text-[11px] text-slate-500 mt-0.5">~{Math.round(b.acc*100)}% {tr('correct')}</p></button>)}</div>
        <button className={prim+' mt-5 w-full'} onClick={()=>startBot(lvl)}><I n="play" c="w-4 h-4"/>{tr('Start duel')}</button></div>
      <div className={`${card} hover:translate-y-0 p-5 flex flex-col`}><div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl grid place-items-center bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300"><I n="users" c="w-5 h-5"/></span><div><h3 className="font-semibold">{tr('Challenge a friend')}</h3><p className="text-xs text-slate-500">{tr('They get an invite and play live with you.')}</p></div></div>
        {fr.length?<div className="mt-4 -mx-1 max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5">{fr.map(p=><div key={p.id} className="flex items-center gap-3 px-1 py-2.5"><Av p={p} s="w-9 h-9"/><p className={`flex-1 min-w-0 text-sm font-medium truncate ${nameCls(lookOf(p))}`} style={{'--acc':lookOf(p).accent}}>{p.name}</p><button className={ghost+' !py-1.5 !px-3'} onClick={()=>challenge(p)}><I n="zap" c="w-4 h-4"/>{tr('Challenge')}</button></div>)}</div>
        :<p className="text-sm text-slate-500 mt-5">{tr('Connect with students in Discover, then challenge them here.')}</p>}</div>
    </div>
    {hist.length>0&&<div className={`${card} hover:translate-y-0 p-5 mt-4`}><h3 className="font-semibold mb-2">{tr('Recent duels')}</h3><div className="divide-y divide-slate-100 dark:divide-white/5">{hist.slice(0,6).map((h,n)=><div key={n} className="flex items-center gap-3 py-2.5 text-sm"><span className={`shrink-0 min-w-[4.5rem] px-2.5 text-center text-xs font-bold rounded-full py-1 ${h.res==='win'?'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300':h.res==='loss'?'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300':'bg-slate-100 dark:bg-white/10'}`}>{tr(h.res==='win'?'Win':h.res==='loss'?'Loss':'Draw')}</span><span className="flex-1 min-w-0 truncate">{h.opp} · {secName(h.sec)}</span><span className="tabular-nums text-slate-500">{h.me} : {h.them}</span></div>)}</div></div>}
    <p className="text-xs text-slate-400 mt-4">{tr('Up to 50 tokens a day from duels.')}</p>
  </div>;
}

function Exams(){
  const [view,setView]=useState(()=>lsGet('sm-exam-view','video'));
  const [cat,setCat]=useState('tarix'),[cur,setCur]=useState(null),[rev,setRev]=useState(null),[best,setBest]=useState(()=>lsGet('sm-exams',{}));
  if(cur){const d=EXAM_SETS.find(x=>x.id===cur);
    return <div><div className={`${card} p-5 mb-5 max-w-3xl`}><h3 className="font-semibold flex items-center gap-2"><I n="bulb" c="w-4 h-4 text-amber-500"/>{tr('Key points')}</h3><ul className="mt-2 space-y-1.5 text-sm list-disc pl-5">{d.pts.map(x=><li key={x}>{x}</li>)}</ul></div>
      <QuizRun key={cur+(rev?'r':'')} review={!!rev} init={rev||{}} title={d.name} qs={d.qs} mins={0} onBack={()=>{setCur(null);setRev(null)}} onFinish={a=>{const c=countRight(d.qs,a);const v={...best,[d.id]:Math.max(best[d.id]||0,c)};setBest(v);lsSet('sm-exams',v);setRev(a);if(c===d.qs.length)confetti()}}/></div>}
  const info=EXAM_INFO[cat],list=EXAM_SETS.filter(x=>x.cat===cat);
  return <div><Head t="DTM, CEFR and National Certificate" s="Short notes and tests by topic, for exams in Uzbekistan."/>
    <Tabs v={cat} set={setCat} opts={EXAM_CATS.map(([k,l])=>[k,l])}/>
    <div className="mt-3"><Tabs v={view} set={v=>{setView(v);lsSet('sm-exam-view',v)}} opts={[['video','Video lessons','play'],['tests','Topic tests','file']]}/></div>
    {view==='video'?<div className="mt-4"><Lessons key={cat} lessons={LESSONS[cat]||[]} sets={EXAM_SETS.filter(x=>x.cat===cat)} Quiz={QuizRun}/></div>:<>
    <div className={`${card} p-4 mt-4 text-sm`}><b>{info.t}</b><p className="text-slate-500 mt-1">{info.d}</p><a className="underline text-violet-600 dark:text-violet-300 mt-2 inline-block" href={info.u} target="_blank" rel="noopener noreferrer">gov.uz/oz/uzbmb</a></div>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">{list.map((d,i)=>{const b=best[d.id];return <div key={d.id} className={`${card} p-5 flex flex-col`}><p className="text-xs text-slate-500">{i+1} / {list.length}</p><h4 className="font-semibold mt-1 leading-snug">{d.name}</h4><p className="text-xs text-slate-500 mt-1">{d.qs.length} {tr('questions')}{b!=null?` · ${tr('Best')}: ${b}/${d.qs.length}`:''}</p><button className={(b!=null?ghost:prim)+' mt-auto !py-2 w-full mt-4'} onClick={()=>setCur(d.id)}>{b!=null?tr('Try again'):tr('Start')}</button></div>})}</div></>}</div>;
}

function Materials(p){const [m,setM]=useState(()=>lsGet('sm-mat-tab','admission'));const pick=v=>{setM(v);lsSet('sm-mat-tab',v)};return <div><div className="mb-6"><Tabs v={m} set={pick} opts={[['admission','Admission','home'],['exams','DTM · CEFR · Milliy','trophy'],['mistakes',LANG==='ru'?'Тетрадь ошибок':LANG==='en'?'Mistakes':'Xatolar daftari','reset'],['guides','Guides','cap'],['satprep','SAT prep','target'],['mocks','Mock tests','clock'],['duels','Duels','zap'],['practice','Practice','file'],['files','Files','file'],['essays','Essays','book']]}/></div>{m==='admission'?<Admission openTests={()=>pick('exams')}/>:m==='exams'?<Exams/>:m==='mistakes'?<Mistakes/>:m==='guides'?<Guides/>:m==='satprep'?<SatPrep/>:m==='mocks'?<MockTests/>:m==='duels'?<Duels {...p}/>:m==='practice'?<Practice tests={p.tests||[]}/>:m==='files'?<Files {...p}/>:<Essays {...p}/>}</div>}


// Shrink photos before sending: faster uploads and far less storage. GIFs and small files are kept as they are.
async function shrinkImage(f,max=1280){
  if(!f.type.startsWith('image/')||f.type==='image/gif'||f.size<300*1024)return f;
  try{const url=URL.createObjectURL(f);const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
    const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.8));if(!blob||blob.size>=f.size)return f;
    return new File([blob],(f.name||'photo').replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'})}catch(e){return f}}
const isImg=f=>f&&f.type&&f.type.startsWith('image/');
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';

function Composer({busy,progress,isS,att,setAtt,onSend,onMic}){
  const [txt,setTxt]=useState(''),[menu,setMenu]=useState(false),ta=useRef(null),mref=useRef(null);const [cfg]=useSettings();
  const add=files=>{const ok=[...files].filter(Boolean).slice(0,10);if(ok.length)setAtt(a=>[...a,...ok.map(f=>({f,id:Math.random().toString(36).slice(2),url:isImg(f)?URL.createObjectURL(f):''}))].slice(0,10));setMenu(false)};
  const go=()=>{const t=txt.trim();if(busy||(!t&&!att.length))return;onSend(t);setTxt('');if(ta.current)ta.current.style.height=''};
  const grow=e=>{const el=e.target;el.style.height='auto';el.style.height=Math.min(144,el.scrollHeight)+'px'};
  useEffect(()=>{if(!menu)return;const f=e=>{if(mref.current&&!mref.current.contains(e.target))setMenu(false)};const k=e=>{if(e.key==='Escape')setMenu(false)};document.addEventListener('pointerdown',f);document.addEventListener('keydown',k);return()=>{document.removeEventListener('pointerdown',f);document.removeEventListener('keydown',k)}},[menu]);
  const ib='w-9 h-9 rounded-full grid place-items-center shrink-0 text-slate-500 dark:text-slate-400 hover:text-violet-600 hover:bg-violet-100/70 dark:hover:text-violet-300 dark:hover:bg-white/10 transition cursor-pointer';
  const mi='flex items-center gap-3 w-full px-2.5 py-2 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer';
  const chip=(c,ic)=><span className={`w-9 h-9 rounded-xl grid place-items-center ${c}`}><I n={ic} c="w-[18px] h-[18px]" sw={1.75}/></span>;
  const file=(accept,extra={})=><input type="file" multiple accept={accept} className="hidden" onChange={e=>{add(e.target.files);e.target.value=''}} {...extra}/>;
  const can=txt.trim()||att.length;
  return <div className="border-t border-slate-200 dark:border-white/10">
    {att.length>0&&<div className="px-3 pt-3 flex gap-2 overflow-x-auto">{att.map(x=><div key={x.id} className="relative shrink-0 pop">
      {x.url?<img src={x.url} alt="" className="w-20 h-20 rounded-2xl object-cover border border-slate-200 dark:border-white/10"/>:<div className="w-36 h-20 rounded-2xl border border-slate-200 dark:border-white/10 p-2 text-xs flex flex-col justify-between"><I n="file" c="w-5 h-5 text-violet-600"/><span className="truncate">{x.f.name}</span><span className="text-slate-400">{kb(x.f.size)}</span></div>}
      {!busy&&<button onClick={()=>{x.url&&URL.revokeObjectURL(x.url);setAtt(a=>a.filter(y=>y.id!==x.id))}} aria-label={tr('Remove')} className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 grid place-items-center shadow"><I n="x" c="w-3.5 h-3.5"/></button>}</div>)}
      {!busy&&att.length<10&&<label className="w-20 h-20 shrink-0 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/20 grid place-items-center text-slate-400 hover:text-violet-600 hover:border-violet-400 cursor-pointer" title={tr('Add more')}><I n="plus"/>{file('image/*')}</label>}</div>}
    {busy&&progress&&<div className="px-3 pt-2"><div className="h-1 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden"><div className="h-full bg-violet-600 transition-all" style={{width:`${progress[0]/progress[1]*100}%`}}/></div><p className="text-[11px] text-slate-500 mt-1">{tr('Sending…')} {progress[0]}/{progress[1]}</p></div>}
    <div className="p-2.5 sm:p-3 flex items-end gap-2">
      <div className="flex-1 min-w-0 flex items-end gap-0.5 rounded-[22px] border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[.04] p-1 focus-within:border-violet-400 dark:focus-within:border-violet-500/60 focus-within:bg-white dark:focus-within:bg-white/[.06] focus-within:ring-4 focus-within:ring-violet-500/10 transition">
        <div className="relative" ref={mref}>
          <button type="button" onClick={()=>setMenu(!menu)} className={ib+(menu?' !text-violet-600 bg-violet-100/70 dark:bg-white/10':'')} aria-label={tr('Attach')} aria-expanded={menu} title={tr('Attach')}><I n="plus" c={`w-5 h-5 transition-transform ${menu?'rotate-45':''}`}/></button>
          {menu&&<div className="absolute bottom-12 left-0 z-20 w-56 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-xl p-1.5 pop" role="menu">
            <label className={mi} role="menuitem">{chip('bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200','image')}{tr('Photos')}{file('image/*')}</label>
            <label className={mi+' sm:hidden'} role="menuitem">{chip('bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200','camera')}{tr('Take a photo')}{file('image/*',{capture:'environment',multiple:false})}</label>
            <label className={mi} role="menuitem">{chip('bg-amber-100 text-amber-700 dark:bg-amber-400/20 dark:text-amber-200','file')}{tr('Document')}{file('.pdf,.txt,.md,.csv,.json,.doc,.docx,.ppt,.pptx,.xls,.xlsx')}</label>
          </div>}
        </div>
        <textarea ref={ta} rows="1" className="flex-1 min-w-0 bg-transparent resize-none outline-none py-2 px-1.5 max-h-36 text-base sm:text-sm leading-5 placeholder:text-slate-400" placeholder={busy?tr('Sending…'):att.length?tr('Add a caption…'):isS?tr('Save a note…'):tr('Write a message…')} value={txt}
          onChange={e=>{setTxt(e.target.value);grow(e)}} onKeyDown={e=>{if(e.key!=='Enter'||e.nativeEvent.isComposing)return;const send=cfg.enter?!e.shiftKey:(e.ctrlKey||e.metaKey);if(send){e.preventDefault();go()}}}
          onPaste={e=>{const fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(fs.length){e.preventDefault();add(fs)}}}/>
        <label className={ib} title={tr("Send photo")} aria-label={tr("Send photo")}><I n="image" c="w-5 h-5" sw={1.75}/>{file('image/*')}</label>
      </div>
      {can?<button key="s" onClick={go} disabled={busy} aria-label={tr('Send')} title={tr('Send')} className="pop w-11 h-11 rounded-full grid place-items-center shrink-0 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/25 transition active:scale-90 disabled:opacity-50"><I n="send" c="w-5 h-5 -ml-0.5" sw={1.9}/></button>
      :<button key="m" onClick={onMic} disabled={busy} aria-label={tr("Record voice message")} title={tr("Record voice message")} className="pop w-11 h-11 rounded-full grid place-items-center shrink-0 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/25 transition active:scale-90 disabled:opacity-50"><I n="mic" c="w-5 h-5" sw={1.9}/></button>}
    </div>
    <p className="hidden sm:block px-4 pb-2 -mt-1 text-[11px] text-slate-400">{cfg.enter?tr('Tip: drag photos into the chat or paste them with Ctrl+V. Shift+Enter for a new line.'):tr('Tip: drag photos into the chat or paste them with Ctrl+V. Ctrl+Enter to send.')}</p>
  </div>;
}

// Voice message bubble: play/pause, a waveform you can tap to seek, and playback speed.
function Voice({url,dur,mine,id}){
  const a=useRef(),[on,setOn]=useState(false),[t,setT]=useState(0),[d,setD]=useState(dur||0),[rate,setRate]=useState(1);
  const bars=useMemo(()=>{let h=7;for(const c of String(id||url||''))h=(h*31+c.charCodeAt(0))>>>0;return Array.from({length:30},()=>{h=(h*1103515245+12345)>>>0;return .22+((h>>>16)%100)/128})},[id,url]);
  const toggle=()=>{const el=a.current;if(!el)return;if(el.paused){document.querySelectorAll('audio[data-voice]').forEach(o=>o!==el&&o.pause());el.playbackRate=rate;el.play().catch(()=>{})}else el.pause()};
  const seek=e=>{const r=e.currentTarget.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));if(a.current&&d){a.current.currentTime=f*d;setT(f*d)}};
  const f2=n=>`${Math.floor((n||0)/60)}:${String(Math.floor((n||0)%60)).padStart(2,'0')}`;const prog=d?t/d:0;
  return <div className="flex items-center gap-2.5 w-60 max-w-full py-0.5">
    <audio data-voice ref={a} src={url} preload="metadata" onPlay={()=>setOn(true)} onPause={()=>setOn(false)} onEnded={()=>{setOn(false);setT(0)}} onTimeUpdate={e=>setT(e.currentTarget.currentTime)} onLoadedMetadata={e=>{const v=e.currentTarget.duration;if(isFinite(v)&&v>0)setD(v)}}/>
    <button onClick={toggle} className={`w-10 h-10 rounded-full grid place-items-center shrink-0 transition active:scale-90 ${mine?'bg-white text-violet-700 hover:bg-violet-50':'bg-violet-600 text-white hover:bg-violet-700'}`} aria-label={on?tr('Pause'):tr('Play')}><I n={on?'pause':'play'} c={`w-4 h-4 ${on?'':'ml-0.5'}`} sw={2.4}/></button>
    <div className="flex-1 min-w-0">
      <div onClick={seek} role="slider" aria-label={tr('Voice message')} aria-valuemin={0} aria-valuemax={Math.round(d)} aria-valuenow={Math.round(t)} className="flex items-center gap-[2px] h-7 cursor-pointer">{bars.map((h,i)=><span key={i} className={`flex-1 rounded-full transition-colors ${i/bars.length<prog?(mine?'bg-white':'bg-violet-600 dark:bg-violet-400'):(mine?'bg-white/40':'bg-slate-300 dark:bg-white/20')}`} style={{height:`${h*100}%`}}/>)}</div>
      <div className={`flex justify-between items-center text-[11px] mt-0.5 ${mine?'text-white/80':'text-slate-500'}`}><span className="tabular-nums">{f2(on||t?t:d)}</span><button onClick={()=>{const r=rate===1?1.5:rate===1.5?2:1;setRate(r);if(a.current)a.current.playbackRate=r}} className={`font-semibold px-1.5 rounded-md ${mine?'bg-white/15':'bg-slate-200/70 dark:bg-white/10'}`} title={tr('Playback speed')}>{rate}×</button></div>
    </div></div>;
}

function Messages({conn,active,setActive,msgs:allMsgs,send,myId,saved,saveItem,delSaved,flash,startCall,hidden={},clearChat,unfriend}){
  // Chats the user deleted only show messages newer than that moment.
  const msgs=useMemo(()=>allMsgs.filter(x=>{const peer=x.from===myId?x.to:x.from;return !hidden[peer]||(x.ts||0)>hidden[peer]}),[allMsgs,hidden,myId]);
  const [menu,setMenu]=useState(false),[ask,setAsk]=useState(null),[alsoMine,setAlsoMine]=useState(true);
  const [busy,setBusy]=useState(false),[progress,setProgress]=useState(null),[att,setAtt]=useState([]),[drag,setDrag]=useState(0),[q,setQ]=useState(''),[read,setRead]=useState(()=>lsGet('sm-read-'+myId,{})),box=useRef(),[view,setView]=useState(null),[recOn,setRecOn]=useState(false),[sec,setSec]=useState(0),end=useRef(),mrRef=useRef(),chunks=useRef([]),cancel=useRef(false),t0=useRef(0),tm=useRef(),[wave,setWave]=useState([]),recA=useRef(null),[peek,setPeek]=useState(null);
  const isS=active==='saved';
  const lastTs=id=>{const t=msgs.filter(x=>(x.from===myId&&x.to===id)||(x.from===id&&x.to===myId));return t.length?Math.max(...t.map(x=>x.ts||0)):0};
  const unreadOf=id=>msgs.filter(x=>x.from===id&&x.to===myId&&(x.ts||0)>(read[id]||0)).length;
  const list=PEOPLE.filter(p=>conn.has(p.id)||msgs.some(x=>x.from===p.id&&x.to===myId)).filter(p=>!q||p.name.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>lastTs(b.id)-lastTs(a.id)),cur=isS?{name:tr('Saved messages'),saved:true}:PEOPLE.find(p=>p.id===active);
  const thread=id=>msgs.filter(x=>(x.from===myId&&x.to===id)||(x.from===id&&x.to===myId)).sort((a,b)=>a.ts-b.ts);
  const m=useMemo(()=>isS?saved.map(x=>({...x,from:myId})).sort((a,b)=>a.ts-b.ts):active?thread(active):[],[msgs,saved,active,myId]);
  useEffect(()=>{const el=box.current;if(el)el.scrollTo({top:el.scrollHeight,behavior:m.length>40?'auto':'smooth'})},[m.length,active]);
  useEffect(()=>{if(!active||isS)return;const t=Date.now();setRead(r=>{const v={...r,[active]:t};lsSet('sm-read-'+myId,v);return v})},[active,m.length]);
  useEffect(()=>{setAtt([])},[active]);
  useEffect(()=>()=>{cancel.current=true;clearInterval(tm.current);try{mrRef.current&&mrRef.current.state!=='inactive'&&mrRef.current.stop()}catch(e){}},[]);
  const fmt=n=>`${Math.floor((n||0)/60)}:${String((n||0)%60).padStart(2,'0')}`;
  const label=x=>x.kind==='image'?tr('Photo'):x.kind==='voice'?tr('Voice message'):x.kind==='file'?(x.fn||tr('File')):x.t;
  const upload=async b=>{const as=await smApi.use('assets');if(!as)throw new Error('uploads are not available for your account');return (await as.upload(b)).url};
  const dlFile=async(url,fn)=>{try{const d=await smApi.use('downloads');if(!d)throw 0;const b=await (await fetch(url)).blob();await d.save({filename:fn||'file',data:b})}catch(e){flash(tr('Download is not available right now.'))}};
  const deliver1=async o=>{let extra={};if(o.blob){const url=await upload(o.blob);extra={kind:o.kind,url,fn:o.fn||'',dur:o.dur||0}}if(isS)await saveItem(o.t||'',extra);else await send(active,o.t||'',extra)};
  const deliver=async o=>{setBusy(true);try{await deliver1(o)}catch(e){flash(tr('Could not send')+': '+((e&&e.message)||'upload failed'))}setBusy(false)};
  const sendAll=async t=>{if(busy)return;const files=att;if(!files.length){deliver({t});return}
    setBusy(true);setProgress([0,files.length]);let failed=0;
    for(let i=0;i<files.length;i++){const x=files[i];try{const img=isImg(x.f);const blob=img?await shrinkImage(x.f,SETV.hq?2048:1280):x.f;await deliver1({kind:img?'image':'file',blob,fn:x.f.name,t:i===files.length-1?t:''})}catch(e){failed++}setProgress([i+1,files.length])}
    files.forEach(x=>x.url&&URL.revokeObjectURL(x.url));setAtt([]);setBusy(false);setProgress(null);if(failed)flash(`${tr('Could not send')}: ${failed}`)};
  const dropIn=e=>{e.preventDefault();setDrag(0);const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])];if(fs.length)setAtt(a=>[...a,...fs.slice(0,10).map(f=>({f,id:Math.random().toString(36).slice(2),url:isImg(f)?URL.createObjectURL(f):''}))].slice(0,10))};
  const startRec=async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:{deviceId:SETV.mic?{ideal:SETV.mic}:undefined,noiseSuppression:SETV.ns,echoCancellation:true}});const mr=new MediaRecorder(st);setWave([]);try{const C=window.AudioContext||window.webkitAudioContext,ac=new C(),an=ac.createAnalyser();an.fftSize=256;ac.createMediaStreamSource(st).connect(an);const buf=new Uint8Array(an.fftSize);let last=0,raf=0;const tick=ts=>{raf=requestAnimationFrame(tick);if(ts-last<70)return;last=ts;an.getByteTimeDomainData(buf);let sum=0;for(const x of buf){const d=(x-128)/128;sum+=d*d}const v=Math.min(1,Math.sqrt(sum/buf.length)*5);setWave(w=>[...w,v].slice(-40))};raf=requestAnimationFrame(tick);recA.current={stop:()=>{cancelAnimationFrame(raf);ac.close().catch(()=>{})}}}catch(e){}chunks.current=[];cancel.current=false;mr.ondataavailable=e=>{e.data&&e.data.size&&chunks.current.push(e.data)};mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());recA.current&&recA.current.stop();recA.current=null;clearInterval(tm.current);setRecOn(false);const dur=Math.round((Date.now()-t0.current)/1000);if(cancel.current||dur<1||!chunks.current.length)return;const mime=(mr.mimeType||'audio/webm').includes('mp4')?'video/mp4':'video/webm';deliver({kind:'voice',blob:new Blob(chunks.current,{type:mime}),dur,fn:'voice-message'})};mr.start();mrRef.current=mr;t0.current=Date.now();setSec(0);tm.current=setInterval(()=>setSec(Math.round((Date.now()-t0.current)/1000)),500);setRecOn(true)}catch(e){flash(tr('Microphone is not available. Allow microphone access for this page and try again.'))}};
  const stopRec=ok=>{cancel.current=!ok;try{mrRef.current&&mrRef.current.state!=='inactive'&&mrRef.current.stop()}catch(e){}};
  const bub=(x,i)=>{const mine=x.from===myId;
    const body=x.kind==='image'?<img src={x.url} alt="" loading="lazy" onClick={()=>setView(x.url)} className="rounded-xl max-w-[220px] sm:max-w-[280px] max-h-80 object-cover cursor-zoom-in block"/>:x.kind==='voice'?<Voice url={x.url} dur={x.dur} mine={mine} id={x.id}/>:x.kind==='file'?<button onClick={()=>dlFile(x.url,x.fn)} className="flex items-center gap-2 text-left"><I n="file" c="w-5 h-5 shrink-0"/><span className="text-sm underline break-all">{x.fn}</span></button>:null;
    const act=<span className="opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition flex gap-1 text-slate-400 shrink-0">{isS?<button title={tr("Delete")} onClick={()=>delSaved(x.id)}><I n="trash" c="w-4 h-4"/></button>:<button title={tr("Save to Saved messages")} onClick={()=>saveItem(x.t||'',{kind:x.kind,url:x.url,fn:x.fn,dur:x.dur})}><I n="bookmark" c="w-4 h-4"/></button>}</span>;
    const tm_=x.ts?new Date(x.ts).toTimeString().slice(0,5):'';const day=x.ts?iso(new Date(x.ts)):'';const prev=m[i-1];const newDay=day&&(!prev||!prev.ts||iso(new Date(prev.ts))!==day);const im=x.kind==='image';
    return <React.Fragment key={x.id||i}>{newDay&&<div className="flex justify-center py-1"><span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500">{day===iso(new Date())?tr('Today'):fd(new Date(x.ts),{day:'numeric',month:'long'})}</span></div>}<div className={`group flex items-end gap-1.5 ${mine?'justify-end':''}`}>{mine&&act}<div className={`pop max-w-[78%] text-sm ${im?'p-1 rounded-2xl':'px-3.5 py-2 rounded-2xl'} ${mine?'bg-violet-600 text-white rounded-br-md':'bg-slate-100 dark:bg-white/10 rounded-bl-md'}`}>{body}{x.t&&<p className={`whitespace-pre-line break-words ${body?(im?'px-2.5 pt-1.5':'mt-1.5'):''}`}>{x.t}</p>}<span className={`block text-right text-[10px] mt-0.5 tabular-nums ${im?'px-2 pb-0.5':''} ${mine?'text-violet-100':'text-slate-400'}`}>{tm_}</span></div>{!mine&&act}</div></React.Fragment>};
  const items=useMemo(()=>m.map(bub),[m,myId,isS,LANG]);
  const row=(id,av,name,sub,un=0,lk=null)=><button key={id} onClick={()=>setActive(id)} className={`w-full flex items-center gap-3 p-4 text-left hover:bg-slate-100 dark:hover:bg-white/5 transition ${active===id?'bg-violet-50 dark:bg-violet-500/10':''}`}>{av}<div className="min-w-0 flex-1" style={lk?{'--acc':lk.accent}:undefined}><p className={`text-sm truncate ${un?'font-bold':'font-semibold'} ${lk?nameCls(lk):''}`}>{name}</p><p className={`text-xs truncate ${un?'text-slate-900 dark:text-white font-medium':'text-slate-500'}`}>{sub}</p></div>{un>0&&<span className="min-w-[20px] h-5 px-1.5 rounded-full bg-violet-600 text-white text-[11px] font-bold grid place-items-center">{un}</span>}</button>;
  const sv=(c='w-11 h-11')=><div className={`${c} rounded-2xl grid place-items-center text-white shrink-0 bg-violet-600 shadow-lg`}><I n="bookmark" c="w-5 h-5"/></div>;
  const lastS=saved.slice().sort((a,b)=>b.ts-a.ts)[0];
  return <div>
    <div className={cur?'hidden md:block':''}><Head t="Messages" s="Chat, send photos, files and voice messages, and keep notes in Saved messages."/></div>
    <div className={`${card} hover:translate-y-0 overflow-hidden grid md:grid-cols-[280px_1fr] h-[calc(100dvh-10rem)] md:h-[72vh] min-h-[420px] up`}>
      <div className={`border-r border-slate-200 dark:border-white/10 overflow-y-auto ${cur?'hidden md:block':''}`}><div className="p-3 border-b border-slate-200 dark:border-white/10"><div className="relative"><span className="absolute left-3 top-2.5 text-slate-400"><I n="search" c="w-4 h-4"/></span><input className={inp+' !py-2 pl-9'} placeholder={tr('Search chats')} value={q} onChange={e=>setQ(e.target.value)}/></div></div>{row('saved',sv(),tr('Saved messages'),lastS?label(lastS):tr('Keep notes, photos, files and voice'))}{list.map(p=>{const l=thread(p.id).slice(-1)[0];return row(p.id,<Av p={p} s="w-11 h-11"/>,p.name,l?(l.from===myId?tr('You')+': ':'')+label(l):tr('Say hello'),active===p.id?0:unreadOf(p.id),p.look?lookOf(p):null)})}{!list.length&&<p className="p-4 text-xs text-slate-500">{tr("Connect with someone in Discover to start a chat.")}</p>}</div>
      {cur?<div className="relative flex flex-col min-h-0" onDragEnter={e=>{if([...(e.dataTransfer?.types||[])].includes('Files')){e.preventDefault();setDrag(d=>d+1)}}} onDragOver={e=>{if(drag)e.preventDefault()}} onDragLeave={()=>setDrag(d=>Math.max(0,d-1))} onDrop={dropIn}>{drag>0&&<div className="absolute inset-2 z-10 rounded-2xl border-2 border-dashed border-violet-500 bg-violet-50/90 dark:bg-violet-950/80 grid place-items-center text-violet-700 dark:text-violet-200 font-semibold pointer-events-none"><div className="text-center"><I n="image" c="w-10 h-10 mx-auto"/><p className="mt-2">{tr('Drop photos to send')}</p></div></div>}<div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-white/10"><button className="md:hidden -ml-2 w-9 h-9 rounded-xl grid place-items-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={()=>setActive(null)} aria-label={tr('Back')}><I n="back" c="w-5 h-5"/></button>{cur.saved?<>{sv('w-10 h-10')}<div><p className="font-semibold text-sm">{cur.name}</p><p className="text-xs text-slate-500">{tr('Only you can see this')}</p></div></>
        :<><button onClick={()=>setPeek(cur)} className="shrink-0 rounded-[1.2rem] focus-visible:ring-2 focus-visible:ring-violet-500" aria-label={tr('View profile')} title={tr('View profile')}><Av p={cur} s="w-10 h-10"/></button><div className="min-w-0 cursor-pointer" onClick={()=>setPeek(cur)} style={{'--acc':lookOf(cur).accent}}><p className={`font-semibold text-sm truncate ${nameCls(lookOf(cur))}`}>{cur.name}</p><p className="text-xs text-slate-500 truncate">{cur.look&&cur.look.status?`${cur.look.emoji||''} ${cur.look.status}`:mj(cur.major)}</p></div></>}{!cur.saved&&<div className="ml-auto flex gap-1"><button onClick={()=>startCall(cur.id,false)} className="w-10 h-10 rounded-xl grid place-items-center text-slate-500 dark:text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:text-violet-300 dark:hover:bg-white/10 transition active:scale-95" title={tr('Voice call')} aria-label={tr('Voice call')}><I n="phone" c="w-5 h-5" sw={1.75}/></button><button onClick={()=>startCall(cur.id,true)} className="w-10 h-10 rounded-xl grid place-items-center text-slate-500 dark:text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:text-violet-300 dark:hover:bg-white/10 transition active:scale-95" title={tr('Video call')} aria-label={tr('Video call')}><I n="video" c="w-5 h-5" sw={1.75}/></button><div className="relative"><button onClick={()=>setMenu(o=>!o)} className="w-10 h-10 rounded-xl grid place-items-center text-slate-500 dark:text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:text-violet-300 dark:hover:bg-white/10 transition active:scale-95" title={tr('More')} aria-label={tr('More')} aria-expanded={menu}><I n="dots" c="w-5 h-5"/></button>
          {menu&&<><div className="fixed inset-0 z-20" onClick={()=>setMenu(false)}/><div className="pop absolute right-0 top-11 z-30 w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-xl p-1.5 text-sm">
            <button onClick={()=>{setMenu(false);setPeek(cur)}} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-left"><I n="user" c="w-4 h-4"/>{tr('View profile')}</button>
            <button onClick={()=>{setMenu(false);setAlsoMine(true);setAsk({kind:'clear',p:cur})}} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-rose-600 text-left"><I n="trash" c="w-4 h-4"/>{tr('Delete chat')}</button>
            {conn.has(cur.id)&&<button onClick={()=>{setMenu(false);setAsk({kind:'unfriend',p:cur})}} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-rose-600 text-left"><I n="userX" c="w-4 h-4"/>{tr('Remove connection')}</button>}
          </div></>}</div></div>}</div>
        <div ref={box} className="flex-1 overflow-y-auto p-4 space-y-2">{!m.length&&<p className="text-center text-sm text-slate-500 pt-10">{isS?tr('Save anything you need here: notes, links, photos, files and voice messages.'):tr('No messages yet.')}</p>}{items}<div ref={end}/></div>
        {recOn?<div className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-white/10 flex items-center gap-2">
          <button onClick={()=>stopRec(false)} className="w-11 h-11 rounded-full grid place-items-center shrink-0 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition active:scale-90" title={tr("Cancel")} aria-label={tr("Cancel")}><I n="trash" c="w-5 h-5" sw={1.75}/></button>
          <div className="flex-1 min-w-0 flex items-center gap-3 h-11 rounded-[22px] bg-red-50 dark:bg-red-500/10 px-4"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0"/><span className="text-sm font-semibold tabular-nums text-red-600 dark:text-red-300 shrink-0">{fmt(sec)}</span><div className="flex-1 min-w-0 flex items-center justify-end gap-[3px] h-7 overflow-hidden">{(wave.length?wave:[0]).map((v,i)=><i key={i} className="w-[3px] shrink-0 rounded-full bg-red-400 dark:bg-red-300" style={{height:`${Math.max(12,v*100)}%`}}/>)}</div></div>
          <button onClick={()=>stopRec(true)} className="pop w-11 h-11 rounded-full grid place-items-center shrink-0 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/25 transition active:scale-90" title={tr("Send voice")} aria-label={tr("Send voice")}><I n="send" c="w-5 h-5 -ml-0.5" sw={1.9}/></button></div>
        :<Composer busy={busy} progress={progress} isS={isS} att={att} setAtt={setAtt} onSend={sendAll} onMic={startRec}/>}
      </div>:<div className="hidden md:grid place-items-center text-slate-500 text-sm">{tr("Select a conversation")}</div>}
    </div>
    {ask&&<Modal onClose={()=>setAsk(null)}><div className="text-center"><span className="w-12 h-12 mx-auto rounded-2xl grid place-items-center bg-rose-50 text-rose-600 dark:bg-rose-500/15"><I n={ask.kind==='clear'?'trash':'userX'} c="w-6 h-6"/></span>
      <h3 className="font-display text-xl mt-4">{ask.kind==='clear'?tr('Delete this chat?'):tr('Remove connection?')}</h3>
      <p className="text-sm text-slate-500 mt-2">{ask.kind==='clear'?tr('The chat disappears from your list. New messages will start a fresh chat.'):`${ask.p.name} ${tr('will no longer be in your connections. You can connect again later from Discover.')}`}</p></div>
      {ask.kind==='clear'&&<label className="flex items-start gap-3 mt-5 p-3 rounded-xl bg-slate-50 dark:bg-white/5 text-sm cursor-pointer"><input type="checkbox" className="mt-0.5 w-4 h-4 accent-violet-600" checked={alsoMine} onChange={e=>setAlsoMine(e.target.checked)}/><span>{tr('Also delete my messages for')} {ask.p.name}</span></label>}
      <div className="grid grid-cols-2 gap-2 mt-5"><button className={ghost} onClick={()=>setAsk(null)}>{tr('Cancel')}</button><button className={`${btn} text-white bg-rose-600 hover:bg-rose-700`} onClick={async()=>{const a=ask;setAsk(null);try{if(a.kind==='clear'){await clearChat(a.p.id,alsoMine);setActive(null);flash(tr('Chat deleted'))}else{await unfriend(a.p.id);flash(tr('Connection removed'))}}catch(e){flash(tr('Could not update.'))}}}>{ask.kind==='clear'?tr('Delete'):tr('Remove')}</button></div></Modal>}
    {peek&&<Modal onClose={()=>setPeek(null)}><div className="-mx-6 -mt-6"><ProfileCard p={peek}/></div><div className="grid grid-cols-2 gap-2 mt-5"><button className={ghost} onClick={()=>{const id=peek.id;setPeek(null);startCall(id,false)}}><I n="phone" c="w-4 h-4"/>{tr('Voice call')}</button><button className={prim} onClick={()=>{const id=peek.id;setPeek(null);startCall(id,true)}}><I n="video" c="w-4 h-4"/>{tr('Video call')}</button></div></Modal>}
    {view&&<div className="fixed inset-0 z-[60] bg-slate-950/90 grid place-items-center p-4" onClick={()=>setView(null)}><img src={view} alt="" className="max-w-full max-h-[85vh] rounded-xl shadow-2xl"/><button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/20" aria-label={tr('Close')}><I n="x"/></button></div>}
  </div>;
}

// ---- Tokens & Discord-style profile looks ----
Object.assign(P,{chevL:'<path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/>',chevR:'<path d="m13 17 5-5-5-5M6 17l5-5-5-5"/>',screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M9 10l3-3 3 3M12 7v6"/>',brush:'<path d="M9.06 11.9 17.5 3.5a2.12 2.12 0 0 1 3 3l-8.4 8.44"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'});
const Coin=({c='w-4 h-4'})=><svg viewBox="0 0 24 24" className={c+' shrink-0'} aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#d97706"/><circle cx="12" cy="12" r="8.5" fill="#fbbf24"/><path d="M12 6.6l1.6 3.3 3.6.5-2.6 2.5.6 3.6L12 14.8l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fffbeb"/></svg>;
const earnSubs=new Set();
const getEarn=()=>{const v=lsGet('sm-earn',null);return v&&v.tot?{days:[],log:[],...v}:{tot:{},log:[],days:[]}};
const logEarn=(k,n,note='')=>{n=Math.round(n);if(!(n>0))return;const v=getEarn(),d=iso(new Date());v.tot[k]=(v.tot[k]||0)+n;v.log=[{k,n,ts:Date.now(),note},...v.log].slice(0,40);if(!v.days.includes(d))v.days=[...v.days,d].slice(-500);lsSet('sm-earn',v);earnSubs.forEach(f=>f())};
// Server tokens (Supabase): SRV.api is set once token_balance() answers; SRV.set pushes fresh totals into App.
const SRV={api:null,set:null};let CUR_MOCK='';
const srvCall=fn=>{if(!SRV.api)return;Promise.resolve(fn(SRV.api)).then(d=>{if(d&&typeof d==='object'&&'balance' in d&&SRV.set)SRV.set(d)}).catch(()=>{})};
function useEarn(){const [v,setV]=useState(getEarn);useEffect(()=>{const f=()=>setV(getEarn());earnSubs.add(f);const st=e=>{if(e.key==='sm-earn')f()};addEventListener('storage',st);return()=>{earnSubs.delete(f);removeEventListener('storage',st)}},[]);return v}

const BANNERS=[
 ['b-violet','Indigo',0,'linear-gradient(135deg,#6d28d9,#4f46e5)'],
 ['b-ocean','Ocean',0,'linear-gradient(135deg,#0284c7,#1e3a8a)'],
 ['b-mint','Mint',0,'linear-gradient(135deg,#059669,#0f766e)'],
 ['b-sunset','Sunset',0,'linear-gradient(135deg,#ea580c,#be185d)'],
 ['b-sakura','Sakura',60,'linear-gradient(135deg,#fbcfe8,#f472b6 55%,#a78bfa)'],
 ['b-aurora','Aurora',90,'radial-gradient(at 15% 30%,#22d3ee 0,transparent 50%),radial-gradient(at 80% 15%,#a855f7 0,transparent 50%),radial-gradient(at 55% 95%,#10b981 0,transparent 55%),#0f172a'],
 ['b-galaxy','Galaxy',120,'radial-gradient(1.5px 1.5px at 12% 30%,#fff,transparent),radial-gradient(1px 1px at 33% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 58% 22%,#fff,transparent),radial-gradient(1px 1px at 72% 64%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 35%,#fff,transparent),radial-gradient(ellipse at 30% 45%,#7c3aed99,transparent 60%),radial-gradient(ellipse at 78% 70%,#db277788,transparent 55%),#0b1020'],
 ['b-gold','Gold',150,'linear-gradient(120deg,#78350f,#d97706 30%,#fde68a 50%,#d97706 70%,#78350f)'],
 ['b-midnight','Midnight',0,'linear-gradient(135deg,#0f172a,#334155)'],
 ['b-peach','Peach',40,'linear-gradient(135deg,#fed7aa,#fda4af 55%,#f9a8d4)'],
 ['b-forest','Forest',40,'linear-gradient(135deg,#052e16,#15803d 55%,#a3e635)'],
 ['b-mono','Monochrome',60,'repeating-linear-gradient(45deg,#18181b 0 12px,#27272a 12px 24px)'],
 ['b-glacier','Glacier',80,'linear-gradient(135deg,#e0f2fe,#7dd3fc 45%,#6366f1)'],
 ['b-lava','Lava',80,'radial-gradient(at 20% 85%,#f97316 0,transparent 50%),radial-gradient(at 80% 15%,#dc2626 0,transparent 55%),#450a0a'],
 ['b-emerald','Emerald silk',100,'linear-gradient(120deg,#022c22,#059669 35%,#6ee7b7 50%,#059669 65%,#022c22)'],
 ['b-cyber','Cyber grid',140,'linear-gradient(transparent 94%,rgba(34,211,238,.45) 94%) 0 0/100% 16px,linear-gradient(90deg,transparent 94%,rgba(236,72,153,.45) 94%) 0 0/16px 100%,linear-gradient(180deg,#0f0524,#4c1d95)'],
 ['b-nebula','Nebula',170,'radial-gradient(1.5px 1.5px at 20% 25%,#fff,transparent),radial-gradient(1px 1px at 45% 75%,#fff,transparent),radial-gradient(1.5px 1.5px at 75% 30%,#fff,transparent),radial-gradient(ellipse at 25% 60%,#0ea5e9aa,transparent 55%),radial-gradient(ellipse at 70% 40%,#f43f5eaa,transparent 55%),radial-gradient(ellipse at 50% 100%,#a855f7aa,transparent 60%),#020617'],
 ['b-photo','Your own picture',200,''],
];
const FRAMES=[['f-none','None',0],['f-ring','Accent ring',0],['f-emerald','Emerald',60],['f-ice','Ice',60],['f-sakura','Sakura',80],['f-gold','Gold',90],['f-shadow','Shadow',100],['f-neon','Neon',120],['f-pulse','Pulse',130],['f-fire','Fire',150],['f-holo','Holographic',180],['f-rainbow','Rainbow',220]];
const NAMEFX=[['n-none','Plain',0],['n-glow','Glow',60],['n-ocean','Ocean',80],['n-sunset','Sunset',80],['n-ice','Frost',90],['n-grad','Gradient',100],['n-neon','Neon',120],['n-gold','Golden',140],['n-chrome','Chrome',160],['n-rainbow','Rainbow',180]];
const EFFECTS=[['e-none','None',0],['e-rain','Rain',70],['e-snow','Snowfall',80],['e-stars','Starfield',90],['e-bubbles','Bubbles',90],['e-petals','Petals',110],['e-spark','Sparkles',120],['e-fireflies','Fireflies',130],['e-aurora','Aurora glow',140]];
const ACCENTS=['#4f46e5','#2563eb','#7c3aed','#a855f7','#db2777','#e11d48','#ea580c','#f59e0b','#ca8a04','#16a34a','#059669','#14b8a6','#0891b2','#475569','#0f172a'];
const STATUS_EMO=['📚','🎯','🔥','☕','🚀','🧠','🎧','🌙','✈️','💡','😴','🏆'];
const ITEM={};[BANNERS,FRAMES,NAMEFX,EFFECTS].forEach(a=>a.forEach(x=>{if(x[0] in TOKEN_ITEMS)x[2]=TOKEN_ITEMS[x[0]];ITEM[x[0]]={n:x[1],cost:x[2]}}));
const defLook={banner:'b-violet',accent:'#4f46e5',frame:'f-none',name:'n-none',fx:'e-none',emoji:'📚',status:'',about:'',bannerImg:''};
const lookOf=p=>({...defLook,...((p&&p.look)||{})});
const bannerBg=lk=>lk.banner==='b-photo'&&lk.bannerImg?`center/cover no-repeat url("${lk.bannerImg}")`:((BANNERS.find(x=>x[0]===lk.banner)||BANNERS[0])[3]||BANNERS[0][3]);
// A quiet wash of the owner's accent colour behind their card, so each card feels like theirs.
const lookTint=lk=>({backgroundImage:`linear-gradient(180deg,${lk.accent}26 0%,${lk.accent}0d 45%,transparent 75%)`,borderColor:`${lk.accent}59`,boxShadow:`0 12px 32px -20px ${lk.accent}`});
const nameCls=lk=>lk.name&&lk.name!=='n-none'?'nm-'+lk.name.slice(2):'';

// Admins (rows in the admins table) get a large token bonus. With server-side tokens the database adds it; otherwise it is added here.
const ADM={v:false,subs:new Set()};
const admCheck=()=>{try{window.smApi&&smApi.use('admin').then(a=>a&&a.isAdmin?a.isAdmin():false).then(v=>{if(ADM.v!==!!v){ADM.v=!!v;ADM.subs.forEach(f=>f())}}).catch(()=>{})}catch(e){}};
function useAdmin(myId){const [v,setV]=useState(ADM.v);useEffect(()=>{const f=()=>setV(ADM.v);f();ADM.subs.add(f);admCheck();return()=>{ADM.subs.delete(f)}},[myId]);return v}
function useTokens({joined,friends,all,myId,focus,srv}){
  const adm=useAdmin(myId);
  const ev=useEarn();const [owned,setOwned]=useState(()=>lsGet('sm-owned-'+myId,[]));
  useEffect(()=>{const f=()=>setOwned(lsGet('sm-owned-'+myId,[]));f();earnSubs.add(f);return()=>{earnSubs.delete(f)}},[myId]);
  const perDay={};all.forEach(m=>{if(m.from===myId&&m.ts){const d=dayKey(m.ts);perDay[d]=(perDay[d]||0)+1}});
  const chat=Object.values(perDay).reduce((a,n)=>a+Math.min(n,20),0);
  const focusMin=focus.reduce((a,x)=>a+(+x.min||0),0);
  const days=new Set([...Object.keys(perDay),...focus.map(x=>dayKey(x.ts)),...ev.days]).size;
  const src=[
    ['chat','msg','Chatting','1 per message, up to 20 a day',chat],
    ['friends','users','Connections','10 per connection',friends.size*10],
    ['word','book','Vocabulary','3 per word you learn',ev.tot.word||0],
    ['quiz','target','Practice and drills','1 per correct answer',ev.tot.quiz||0],
    ['mock','trophy','Mock tests','25 per finished mock test',ev.tot.mock||0],
    ['focus','clock','Focus timer','1 per 5 focus minutes',Math.floor(focusMin/5)],
    ['days','flame','Active days','5 per active day',days*5],
    ['profile','user','Profile','50 for creating your profile',joined?50:0],
    ...(adm?[['admin','star','Admin','Admin bonus',1000000]]:[]),
  ];
  const earned=src.reduce((a,x)=>a+x[4],0),spent=owned.reduce((a,id)=>a+((ITEM[id]&&ITEM[id].cost)||0),0);
  if(srv){const own=srv.owned||[];return {server:true,bal:srv.balance,earned:srv.earned,spent:srv.spent,src:src.map(([k,ic,t,rule])=>[k,ic,t,rule,(srv.src&&srv.src[k])||0]),owned:own,log:srv.log||[],has:id=>!ITEM[id]||!ITEM[id].cost||own.includes(id),
    buy:async id=>{try{const d=await SRV.api.buy(id);SRV.set(d);return true}catch(e){return false}}}}
  const buy=id=>{const it=ITEM[id];if(!it||owned.includes(id)||earned-spent<it.cost)return false;const v=[...owned,id];lsSet('sm-owned-'+myId,v);setOwned(v);return true};
  return {bal:earned-spent,earned,spent,src,owned,buy,has:id=>!ITEM[id]||!ITEM[id].cost||owned.includes(id),log:ev.log};
}

function TokenPill({bal,onClick}){
  const prev=useRef(bal),born=useRef(Date.now()),[d,setD]=useState(null);
  useEffect(()=>{const diff=bal-prev.current;prev.current=bal;if(diff>0&&Date.now()-born.current>2500){const k=Date.now();setD({n:diff,k});const t=setTimeout(()=>setD(x=>x&&x.k===k?null:x),1100);return()=>clearTimeout(t)}},[bal]);
  return <button onClick={onClick} title={tr('Tokens')} aria-label={`${tr('Tokens')}: ${bal}`} className="relative inline-flex items-center gap-1.5 h-[38px] px-2.5 rounded-lg border border-amber-300/70 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200 font-bold text-sm tabular-nums hover:bg-amber-100 dark:hover:bg-amber-400/20 transition">
    <Coin c="w-[18px] h-[18px]"/>{bal}{d&&<span key={d.k} className="tok-pop absolute -top-2 right-0 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">+{d.n}</span>}</button>;
}

const FXN=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const FxLayer=({fx})=>{
  const w=(c,kids)=><div className={`fx-layer ${c}`} aria-hidden="true">{kids}</div>;
  switch(fx){
    case 'e-snow':return w('fx-snow',FXN(22,i=><i key={i} style={{left:`${(i*47)%100}%`,animationDuration:`${5+(i%5)}s`,animationDelay:`${-(i*0.8)}s`,width:3+(i%3)*2,height:3+(i%3)*2}}/>));
    case 'e-spark':return w('fx-spark',FXN(16,i=><i key={i} style={{left:`${(i*37)%94}%`,top:`${(i*61)%92}%`,animationDelay:`${(i*0.31)%2.4}s`,fontSize:9+(i%3)*4}}>✦</i>));
    case 'e-rain':return w('fx-rain',FXN(34,i=><i key={i} style={{left:`${(i*29)%100}%`,animationDuration:`${.7+(i%4)*.15}s`,animationDelay:`${-(i*0.13)}s`}}/>));
    case 'e-stars':return w('fx-stars',FXN(40,i=><i key={i} style={{left:`${(i*53)%100}%`,top:`${(i*31)%100}%`,animationDelay:`${(i*0.27)%3}s`,width:1+(i%3),height:1+(i%3)}}/>));
    case 'e-bubbles':return w('fx-bubbles',FXN(14,i=><i key={i} style={{left:`${(i*41)%96}%`,animationDuration:`${6+(i%5)}s`,animationDelay:`${-(i*0.9)}s`,width:6+(i%4)*4,height:6+(i%4)*4}}/>));
    case 'e-petals':return w('fx-petals',FXN(16,i=><i key={i} style={{left:`${(i*43)%100}%`,animationDuration:`${7+(i%5)}s`,animationDelay:`${-(i*1.1)}s`,width:7+(i%3)*2,height:7+(i%3)*2}}/>));
    case 'e-fireflies':return w('fx-fireflies',FXN(14,i=><i key={i} style={{left:`${(i*37)%92+4}%`,top:`${(i*59)%86+6}%`,animationDuration:`${4+(i%4)}s`,animationDelay:`${-(i*0.7)}s`}}/>));
    case 'e-aurora':return w('fx-aurora',<><i/><i/><i/></>);
    default:return null;
  }
};

// Framed avatar used on profile cards and pickers (radius matches the frame)
function BigAv({p,lk,size='w-24 h-24',txt='text-3xl'}){
  const inner=p.photo?<img src={p.photo} alt="" className={`${size} rounded-[1.4rem] object-cover`}/>:<div className={`${size} ${txt} rounded-[1.4rem] grid place-items-center text-white font-bold`} style={{background:grad(p.hue||265)}}>{ini(p.name)}</div>;
  const f=lk.frame;return <span className={`inline-grid rounded-[1.75rem] p-[4px] ${f&&f!=='f-none'?'fr '+f:'bg-white dark:bg-slate-900'}`} style={{'--acc':lk.accent}}><span className="rounded-[1.55rem] p-[2px] bg-white dark:bg-slate-900 inline-grid">{inner}</span></span>;
}

function ProfileCard({p,pr,tok,stats}){
  const lk=lookOf(p);
  const skills=(Array.isArray(p.skills)?p.skills:String(p.skills||'').split(',')).map(s=>s.trim()).filter(Boolean);
  const won=pr?pr.badges.filter(b=>b.ok):[];
  const where=p.type==='School'?(p.target?`${tr('Target university')}: ${p.target}`:''):(p.inst||'');
  return <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-white/10" style={{'--acc':lk.accent,backgroundImage:`linear-gradient(180deg,transparent 30%,${lk.accent}14 100%)`}}>
    <div className="h-28 sm:h-32" style={{background:bannerBg(lk)}}/>
    <div className="absolute inset-x-0 top-0 h-1" style={{background:lk.accent}}/>
    {lk.fx==='e-aurora'?<div className="absolute inset-x-0 top-0 h-28 sm:h-32 overflow-hidden"><FxLayer fx={lk.fx}/></div>:<FxLayer fx={lk.fx}/>}
    <div className="relative px-5 pb-5">
      <div className="flex items-end justify-between gap-3 -mt-12">
        <div className="relative"><BigAv p={p} lk={lk}/>{lk.emoji&&<span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white dark:bg-slate-900 grid place-items-center text-base shadow ring-2 ring-white dark:ring-slate-900">{lk.emoji}</span>}</div>
        {pr&&<div className="flex gap-1.5 mb-1"><span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{background:lk.accent}}>{tr('Level')} {pr.level}</span>{tok&&<span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200 inline-flex items-center gap-1"><Coin c="w-3.5 h-3.5"/>{tok.bal}</span>}</div>}
      </div>
      <h3 className={`font-display text-2xl mt-3 break-words ${nameCls(lk)}`}>{p.name||tr('Your name')}</h3>
      <p className="text-sm text-slate-500">{[p.major&&mj(p.major.trim()),p.age&&`${p.age}`].filter(Boolean).join(' · ')}</p>
      {lk.status&&<div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-2xl rounded-tl-md px-3 py-2 text-sm bg-slate-100 dark:bg-white/10"><span>{lk.emoji}</span><span className="break-words min-w-0">{lk.status}</span></div>}
      {won.length>0&&<div className="mt-3 flex flex-wrap gap-1.5">{won.map(b=><span key={b.id} title={`${tr(b.t)}: ${tr(b.dsc)}`} className="w-7 h-7 rounded-lg grid place-items-center bg-slate-100 dark:bg-white/10" style={{color:lk.accent}}><I n={b.ic} c="w-4 h-4"/></span>)}</div>}
      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 space-y-3 text-sm">
        {(lk.about||p.goal)&&<div><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{tr('About me')}</p><p className="mt-1 whitespace-pre-line break-words">{lk.about||p.goal}</p></div>}
        {where&&<div><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{tr('Studying')}</p><p className="mt-1">{where}</p></div>}
        {skills.length>0&&<div className="flex flex-wrap gap-1.5">{skills.map(s=><Chip key={s}>{s}</Chip>)}</div>}
      </div>
      {stats&&<div className="mt-4 grid grid-cols-3 gap-2 text-center">{stats.map(([v,l])=><div key={l} className="rounded-xl bg-slate-50 dark:bg-white/5 py-2"><p className="font-display text-lg tabular-nums">{v}</p><p className="text-[11px] text-slate-500">{tr(l)}</p></div>)}</div>}
    </div>
  </div>;
}

function cropTo(file,w,h){return new Promise(res=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const k=Math.max(w/img.width,h/img.height),sw=w/k,sh=h/k;c.getContext('2d').drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,w,h);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};img.onerror=()=>res('');img.src=u})}

const Tile=({tok,pick,id,name,cost,active,apply,children})=>{const own=tok.has(id);return <button type="button" onClick={()=>pick(id,cost,name,apply)} className={`relative rounded-2xl border-2 p-2 text-left transition active:scale-[.98] ${active?'border-violet-600 ring-4 ring-violet-600/15':'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25'}`}>
    {children}<div className="flex items-center justify-between gap-1 mt-2 text-xs"><span className="font-medium truncate">{tr(name)}</span>{active?<I n="check" c="w-4 h-4 text-violet-600 shrink-0"/>:own?<span className={cost?'text-emerald-600 dark:text-emerald-400':'text-slate-400'}>{tr(cost?'Owned':'Free')}</span>:<span className={`inline-flex items-center gap-1 font-bold ${tok.bal>=cost?'text-amber-700 dark:text-amber-300':'text-slate-400'}`}><Coin c="w-3.5 h-3.5"/>{cost}</span>}</div>
    {!own&&tok.bal<cost&&<div className="mt-1.5 h-1 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden" title={`${tok.bal}/${cost}`}><div className="h-full rounded-full bg-amber-400" style={{width:`${Math.max(4,Math.min(100,tok.bal/cost*100))}%`}}/></div>}
    {!own&&<span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-slate-900/70 text-white grid place-items-center"><I n="lock" c="w-3 h-3"/></span>}</button>};
const Sec=({t,s,children})=><section className={`${card} hover:translate-y-0 p-5`}><h3 className="font-semibold">{tr(t)}</h3>{s&&<p className="text-xs text-slate-500 mt-0.5">{tr(s)}</p>}<div className="mt-4">{children}</div></section>;

function Appearance({f,lk,setLk,tok,flash,goTokens}){
  const [buying,setBuying]=useState(null),photoIn=useRef();
  const pick=(id,cost,name,apply)=>{if(tok.has(id))return apply();setBuying({id,cost,name,apply,short:Math.max(0,cost-tok.bal)})};
  const onPhoto=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;const u=await cropTo(file,960,320);if(u){setLk('bannerImg',u);setLk('banner','b-photo')}};
  return <div className="space-y-4">
    <div className={`${card} hover:translate-y-0 p-4 flex items-center gap-3`}><span className="w-11 h-11 rounded-xl grid place-items-center bg-amber-50 dark:bg-amber-400/10 shrink-0"><Coin c="w-6 h-6"/></span><div className="flex-1 min-w-0"><p className="text-xs text-slate-500">{tr('Your balance')}</p><p className="font-display text-xl tabular-nums leading-tight">{tok.bal} <span className="text-sm font-sans font-medium text-slate-500">{tr('tokens')}</span></p></div>{goTokens&&<button type="button" onClick={goTokens} className={ghost+' !py-2 shrink-0'}>{tr('How to earn')}</button>}</div>
    <Sec t="Status and about me" s="Show what you are up to, like on Discord.">
      <div className="flex flex-wrap gap-1.5">{STATUS_EMO.map(e=><button key={e} type="button" onClick={()=>setLk('emoji',e)} aria-label={e} className={`w-10 h-10 rounded-xl text-lg grid place-items-center transition ${lk.emoji===e?'bg-violet-100 dark:bg-violet-500/20 ring-2 ring-violet-600':'bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20'}`}>{e}</button>)}</div>
      <div className="grid gap-4 mt-4"><L l="Custom status"><input className={inp} maxLength={60} placeholder={tr('e.g. Preparing for SAT · 1450 goal')} value={lk.status} onChange={e=>setLk('status',e.target.value)}/></L>
        <L l="About me"><textarea rows="3" maxLength={190} className={inp} placeholder={tr('A few words about you')} value={lk.about} onChange={e=>setLk('about',e.target.value)}/><p className="text-[11px] text-slate-400 text-right mt-1 tabular-nums">{lk.about.length}/190</p></L></div>
    </Sec>
    <Sec t="Accent colour" s="Used for your profile border, level badge and ring.">
      <div className="flex flex-wrap items-center gap-2">{ACCENTS.map(c=><button key={c} type="button" onClick={()=>setLk('accent',c)} aria-label={c} className={`w-9 h-9 rounded-full transition ${lk.accent===c?'ring-4 ring-offset-2 ring-offset-white dark:ring-offset-slate-900':''}`} style={{background:c,'--tw-ring-color':c+'66'}}/>)}
        <label className="relative w-9 h-9 rounded-full border-2 border-dashed border-slate-300 dark:border-white/20 grid place-items-center cursor-pointer text-slate-400" title={tr('Custom colour')}><I n="plus" c="w-4 h-4"/><input type="color" value={lk.accent} onChange={e=>setLk('accent',e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer"/></label></div>
    </Sec>
    <Sec t="Profile banner">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{BANNERS.map(([id,n,cost,bg])=><Tile tok={tok} pick={pick} key={id} id={id} name={n} cost={cost} active={lk.banner===id} apply={()=>id==='b-photo'?photoIn.current.click():setLk('banner',id)}>
        {id==='b-photo'?<div className="h-16 rounded-xl grid place-items-center bg-slate-100 dark:bg-white/10 text-slate-500" style={lk.bannerImg?{background:`center/cover url("${lk.bannerImg}")`}:{}}>{!lk.bannerImg&&<I n="upload"/>}</div>:<div className="h-16 rounded-xl" style={{background:bg}}/>}</Tile>)}</div>
      <input ref={photoIn} type="file" accept="image/*" className="hidden" onChange={onPhoto}/>
      {lk.banner==='b-photo'&&tok.has('b-photo')&&<button type="button" className="text-xs text-violet-600 underline mt-3" onClick={()=>photoIn.current.click()}>{tr('Change picture')}</button>}
    </Sec>
    <Sec t="Avatar frame" s="Your frame shows next to your name everywhere: search, chats and requests.">
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">{FRAMES.map(([id,n,cost])=><Tile tok={tok} pick={pick} key={id} id={id} name={n} cost={cost} active={lk.frame===id} apply={()=>setLk('frame',id)}><div className="h-20 grid place-items-center"><BigAv p={f} lk={{...lk,frame:id}} size="w-12 h-12" txt="text-base"/></div></Tile>)}</div>
    </Sec>
    <Sec t="Name style">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{NAMEFX.map(([id,n,cost])=><Tile tok={tok} pick={pick} key={id} id={id} name={n} cost={cost} active={lk.name===id} apply={()=>setLk('name',id)}><div className="h-14 grid place-items-center px-1 rounded-xl bg-slate-50 dark:bg-white/5" style={{'--acc':lk.accent}}><span className={`font-display text-lg truncate max-w-full ${nameCls({name:id})}`}>{(f.name||'Studymatch').split(' ')[0]}</span></div></Tile>)}</div>
    </Sec>
    <Sec t="Profile effect">
      <div className="grid grid-cols-3 gap-3">{EFFECTS.map(([id,n,cost])=><Tile tok={tok} pick={pick} key={id} id={id} name={n} cost={cost} active={lk.fx===id} apply={()=>setLk('fx',id)}><div className="relative h-16 rounded-xl overflow-hidden" style={{background:bannerBg(lk)}}><FxLayer fx={id}/></div></Tile>)}</div>
    </Sec>
    {buying&&buying.short>0&&<Modal onClose={()=>setBuying(null)}><div className="text-center pt-2"><span className="w-14 h-14 mx-auto rounded-2xl grid place-items-center bg-slate-100 dark:bg-white/10"><I n="lock" c="w-6 h-6 text-slate-500"/></span>
      <h3 className="font-display text-xl mt-3">{tr('Not enough tokens yet')}</h3>
      <p className="text-sm text-slate-500 mt-2">«{tr(buying.name)}» · <b className="text-amber-700 dark:text-amber-300">{buying.cost}</b> · {tr('You have')} <b>{tok.bal}</b></p>
      <div className="mt-4 h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden"><div className="h-full rounded-full bg-amber-400" style={{width:`${Math.max(3,Math.min(100,tok.bal/buying.cost*100))}%`}}/></div>
      <p className="text-sm font-semibold mt-2">{L3({en:`${buying.short} more to unlock`,ru:`Ещё ${buying.short}, чтобы открыть`,uz:`Ochish uchun yana ${buying.short} ta kerak`})}</p>
      <ul className="text-left text-sm mt-5 space-y-2">{[['book','Learn words in Flashcards','+3'],['trophy','Finish a mock test','+25'],['clock','Focus for 5 minutes','+1'],['msg','Chat with study partners','+1'],['users','Make a connection','+10']].map(([ic,t,n])=><li key={t} className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-white/5 px-3 py-2"><I n={ic} c="w-4 h-4 text-violet-600 dark:text-violet-300 shrink-0"/><span className="flex-1">{tr(t)}</span><span className="font-bold text-amber-700 dark:text-amber-300 tabular-nums">{n}</span></li>)}</ul>
      <div className="grid grid-cols-2 gap-2 mt-6"><button className={ghost} onClick={()=>setBuying(null)}>{tr('Close')}</button><button className={prim} onClick={()=>{setBuying(null);goTokens&&goTokens()}}>{tr('How to earn')}</button></div></div></Modal>}
    {buying&&!buying.short&&<Modal onClose={()=>setBuying(null)}><div className="text-center pt-2"><Coin c="w-12 h-12 mx-auto"/><h3 className="font-display text-xl mt-3">{tr('Unlock')} «{tr(buying.name)}»?</h3>
      <p className="text-sm text-slate-500 mt-2">{tr('Price')}: <b className="text-amber-700 dark:text-amber-300">{buying.cost}</b> · {tr('Balance after')}: <b>{tok.bal-buying.cost}</b></p>
      <div className="grid grid-cols-2 gap-2 mt-6"><button className={ghost} onClick={()=>setBuying(null)}>{tr('Not now')}</button><button className={prim} onClick={async()=>{const b=buying;setBuying(null);if(await tok.buy(b.id)){b.apply();confetti();flash(tr('Unlocked! Save to show it to others.'))}else flash(tr('Could not unlock. Check your balance and try again.'))}}><Coin c="w-4 h-4"/>{tr('Unlock')} · {buying.cost}</button></div></div></Modal>}
  </div>;
}

function TokensTab({tok,go}){
  const lab=Object.fromEntries(tok.src.map(x=>[x[0],x[2]]));
  return <div className="space-y-4">
    <div className="rounded-2xl p-6 text-white relative overflow-hidden" style={{background:'linear-gradient(135deg,#b45309,#f59e0b 60%,#fbbf24)'}}>
      <div className="absolute -right-6 -top-6 opacity-25"><Coin c="w-40 h-40"/></div>
      <p className="text-sm font-medium text-amber-50">{tr('Your balance')}</p><p className="font-display text-5xl mt-1 tabular-nums flex items-center gap-3"><Coin c="w-10 h-10"/>{tok.bal}</p>
      <p className="text-sm text-amber-50 mt-2">{tr('Earned')} {tok.earned} · {tr('Spent')} {tok.spent}</p>
      <button className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white text-amber-800 px-4 py-2 text-sm font-semibold hover:bg-amber-50" onClick={go}><I n="brush" c="w-4 h-4"/>{tr('Spend on your profile')}</button></div>
    <section className={`${card} hover:translate-y-0 p-5`}><h3 className="font-semibold">{tr('How to earn tokens')}</h3>
      <div className="mt-3 divide-y divide-slate-100 dark:divide-white/5">{tok.src.map(([k,ic,t,rule,n])=><div key={k} className="flex items-center gap-3 py-3"><span className="w-9 h-9 rounded-xl grid place-items-center bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 shrink-0"><I n={ic} c="w-4 h-4"/></span><div className="min-w-0 flex-1"><p className="text-sm font-medium">{tr(t)}</p><p className="text-xs text-slate-500">{tr(rule)}</p></div><span className="text-sm font-bold tabular-nums inline-flex items-center gap-1">{n}<Coin c="w-3.5 h-3.5"/></span></div>)}</div></section>
    <section className={`${card} hover:translate-y-0 p-5`}><h3 className="font-semibold">{tr('Recent rewards')}</h3>
      {tok.log.length?<div className="mt-3 space-y-2">{tok.log.slice(0,10).map((x,i)=><div key={i} className="flex items-center justify-between gap-3 text-sm"><span className="min-w-0 truncate">{tr(lab[x.k]||x.k)}{x.note?` · ${tr(x.note)}`:''}</span><span className="shrink-0 text-xs text-slate-500 tabular-nums">{fd(new Date(x.ts),{day:'numeric',month:'short'})} {new Date(x.ts).toTimeString().slice(0,5)}</span><span className="shrink-0 font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">+{x.n}</span></div>)}</div>
      :<p className="text-sm text-slate-500 mt-2">{tr('Learn words, do drills or finish a mock test to see rewards here.')}</p>}
      <p className="text-[11px] text-slate-400 mt-4 flex items-center gap-1.5">{tok.server?<><I n="check" c="w-3.5 h-3.5 text-emerald-500"/>{tr('Tokens are counted and checked on the server, so they are the same on every device.')}</>:tr('Vocabulary, practice and mock-test tokens are counted on this device. Messages and connections count everywhere.')}</p></section>
  </div>;
}

const L=({l,children})=><label className="block text-sm font-medium">{tr(l)}<div className="mt-1.5">{children}</div></label>;
function Profile({me,setMe,pr,tok,flash,tab,setTab,friends}){
  const [f,setF]=useState(me),[ok,setOk]=useState(false),dirty=useRef(false),set=k=>e=>{dirty.current=true;setF({...f,[k]:e.target.value});setOk(false)};
  useEffect(()=>{if(!dirty.current)setF(me)},[me]);
  const need=[!(f.name||'').trim()&&'Full name',!(+f.age>=12)&&'Age',!(f.major||'').trim()&&'Major / field of study',(f.type==='School'?!(f.target||'').trim():!(f.inst||'').trim())&&(f.type==='School'?'Target university':'Educational institution')].filter(Boolean);
  const pick=e=>{const file=e.target.files[0];if(!file)return;const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=192;const m=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,192,192);dirty.current=true;setF(v=>({...v,photo:c.toDataURL('image/jpeg',.82)}));setOk(false);URL.revokeObjectURL(u)};img.src=u};

  const lk=lookOf(f);const setLk=(k,v)=>{dirty.current=true;setOk(false);setF(x=>({...x,look:{...lookOf(x),[k]:v}}))};
  const save=async()=>{const r=await setMe(f);setOk(r!==false);if(r!==false)dirty.current=false};
  return <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
    <div className="lg:sticky lg:top-24 up"><ProfileCard p={f} pr={pr} tok={tok} stats={[[friends,'Connections'],[pr.streak,'Day streak'],[(lsGet('sm-words',[])||[]).length,'Words']]}/><p className="text-xs text-center text-slate-500 mt-3">{tr('Live preview: this is how others see you')}</p></div>
    <div className="space-y-4 min-w-0 up">
      <div className="overflow-x-auto -mx-1 px-1"><Tabs v={tab} set={setTab} opts={[['info','Profile info','user'],['look','Appearance','brush'],['tokens','Tokens','coin']]}/></div>
      {tab==='info'&&<section className={`${card} hover:translate-y-0 p-5 sm:p-6 space-y-4`}><div className="flex flex-wrap items-center gap-4"><BigAv p={f} lk={lk} size="w-16 h-16" txt="text-xl"/><div className="flex flex-wrap gap-2"><label className={ghost+' cursor-pointer !py-2 !px-3'}><I n="image" c="w-4 h-4"/>{f.photo?tr('Change photo'):tr('Upload photo')}<input type="file" accept="image/*" className="hidden" onChange={pick}/></label>{f.photo&&<button className={ghost+' !py-2 !px-3'} onClick={()=>{dirty.current=true;setF({...f,photo:''});setOk(false)}}>{tr("Remove")}</button>}</div></div>
      <div className="grid sm:grid-cols-2 gap-4"><L l="Full name"><input className={inp} value={f.name} onChange={set('name')}/></L><L l="Age"><input type="number" min="12" max="60" className={inp} value={f.age} onChange={set('age')}/></L><L l="Institution type"><select className={inp} value={f.type||'University'} onChange={set('type')}><option value="University">{tr("University")}</option><option value="School">{tr("School")}</option></select></L>
        <L l="Major / field of study"><select className={inp} value={MAJORS.some(m=>m.en===f.major)?f.major:(f.major?'__other':'')} onChange={e=>{dirty.current=true;setOk(false);setF({...f,major:e.target.value==='__other'?' ':e.target.value})}}><option value="">{tr('Choose…')}</option>{MAJORS.map(m=><option key={m.en} value={m.en}>{L3(m.name)}</option>)}<option value="__other">{tr('Other')}</option></select>{f.major&&!MAJORS.some(m=>m.en===f.major)&&<input className={inp+' mt-2'} placeholder={tr('Your major')} value={f.major.trim()} onChange={set('major')}/>}</L>{f.type==='School'?<L l="Target university"><input list="ins" className={inp} placeholder={tr('Your dream university')} value={f.target||''} onChange={set('target')}/><datalist id="ins">{INST.map(i=><option key={i.n} value={i.n}/>)}</datalist></L>:<L l="Educational institution"><input list="ins" className={inp} value={f.inst} onChange={set('inst')}/><datalist id="ins">{INST.map(i=><option key={i.n} value={i.n}/>)}</datalist></L>}</div>
      <L l="I’m looking for"><select className={inp} value={f.mode} onChange={set('mode')}><option value="partner">{tr("Study partner")}</option><option value="cofounder">{tr("Startup co-founder")}</option><option value="both">{tr("Both")}</option></select></L><L l="Skills (comma separated)"><input className={inp} value={f.skills} onChange={set('skills')}/></L><L l="Goals"><textarea rows="3" className={inp} value={f.goal} onChange={set('goal')}/></L>
      </section>}
      {tab==='look'&&<Appearance f={f} lk={lk} setLk={setLk} tok={tok} flash={flash} goTokens={()=>{setTab('tokens');window.scrollTo({top:0,behavior:'smooth'})}}/>}
      {tab==='tokens'&&<TokensTab tok={tok} go={()=>setTab('look')}/>}
      {tab!=='tokens'&&<div className={`sticky bottom-20 lg:bottom-4 z-20 ${card} hover:translate-y-0 p-3 flex flex-wrap items-center gap-3 shadow-lg`}><button className={prim} disabled={need.length>0} onClick={save}>{ok?<><I n="check" c="w-4 h-4"/>{tr("Saved")}</>:tr('Save changes')}</button>{need.length>0?<p className="text-xs text-amber-600 dark:text-amber-400">{tr('Fill in to create your profile')}: {need.map(x=>tr(x)).join(', ')}</p>:dirty.current&&!ok?<p className="text-xs text-slate-500">{tr('You have unsaved changes')}</p>:null}</div>}
    </div></div>;
}

const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const LOC={en:'en-GB',ru:'ru-RU',uz:'uz-UZ'};
const pname=id=>(PEOPLE.find(p=>p.id===id)||{}).name||tr('Someone');

function Calendar({myId,friends,deadlines,sessions,addDeadline,toggleDeadline,delDeadline,book,answer,cancel,call}){
  const [intro,setIntro]=useState(()=>{try{return !localStorage.getItem('sm-cal-intro')}catch(e){return false}});
  const closeIntro=()=>{try{localStorage.setItem('sm-cal-intro','1')}catch(e){}setIntro(false)};
  const [cur,setCur]=useState(()=>{const d=new Date();d.setDate(1);return d}),[day,setDay]=useState(iso(new Date())),[modal,setModal]=useState(null),[f,setF]=useState({title:'',date:iso(new Date()),time:'16:00',to:''});
  const y=cur.getFullYear(),m=cur.getMonth(),off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
  const cells=[...Array(off).fill(null),...Array.from({length:dim},(_,i)=>i+1)];
  const key=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const live=sessions.filter(s=>s.status!=='declined');
  const dl=date=>deadlines.filter(x=>x.date===date),ss=date=>live.filter(x=>x.date===date).sort((a,b)=>a.time.localeCompare(b.time));
  const title=fd(cur,{month:'long',year:'numeric'});
  const wd=Array.from({length:7},(_,i)=>fd(new Date(2024,0,1+i),{weekday:'short'}));
  const fl=PEOPLE.filter(p=>friends.has(p.id));
  const open=k=>{setF({title:'',date:day,time:'16:00',to:fl[0]?fl[0].id:''});setModal(k)};
  const today=iso(new Date());
  const badge=s=>s.status==='accepted'?tr('Confirmed'):tr('Waiting for reply');
  return <div>
    <Head t="Calendar" s="Your deadlines and study sessions with friends."/>
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <div className={`${card} hover:border-slate-200 p-5 up`}>
        <div className="flex items-center justify-between mb-4"><h3 className="font-display text-xl capitalize">{title}</h3><div className="flex gap-1"><button className={ghost+' !px-3 !py-1.5'} onClick={()=>setCur(new Date(y,m-1,1))}>←</button><button className={ghost+' !px-3 !py-1.5'} onClick={()=>{const d=new Date();d.setDate(1);setCur(d);setDay(today)}}>{tr('Today')}</button><button className={ghost+' !px-3 !py-1.5'} onClick={()=>setCur(new Date(y,m+1,1))}>→</button></div></div>
        <div className="grid grid-cols-7 text-center text-xs text-slate-500 mb-1">{wd.map(w=><div key={w} className="py-1">{w}</div>)}</div>
        <div className="grid grid-cols-7 gap-1">{cells.map((d,i)=>d==null?<div key={i}/>:<button key={i} onClick={()=>setDay(key(d))} className={`aspect-square rounded-lg text-sm flex flex-col items-center justify-center gap-1 transition ${key(d)===day?'bg-violet-600 text-white':key(d)===today?'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300':'hover:bg-slate-100 dark:hover:bg-white/10'}`}>{d}<span className="flex gap-0.5 h-1.5">{dl(key(d)).length>0&&<i className={`w-1.5 h-1.5 rounded-full ${key(d)===day?'bg-white':'bg-orange-500'}`}/>}{ss(key(d)).length>0&&<i className={`w-1.5 h-1.5 rounded-full ${key(d)===day?'bg-white/70':'bg-slate-700 dark:bg-slate-300'}`}/>}</span></button>)}</div>
        <p className="text-xs text-slate-500 mt-4"><i className="inline-block w-2 h-2 rounded-full bg-orange-500 mr-1"/>{tr('Deadline')} <i className="inline-block w-2 h-2 rounded-full bg-slate-700 dark:bg-slate-300 ml-3 mr-1"/>{tr('Session')}</p>
      </div>
      <div className="space-y-4 up">
        <div className={`${card} hover:border-slate-200 p-5`}><h3 className="font-semibold mb-3">{fd(new Date(day+'T12:00'),{day:'numeric',month:'long',weekday:'long'})}</h3>
          {ss(day).map(s=>{const other=s.from===myId?s.to:s.from;return <div key={s.id} className="mb-3 rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-sm"><div className="flex justify-between gap-2"><b>{s.time} · {s.title}</b><Chip>{badge(s)}</Chip></div><p className="text-slate-500 mt-1">{tr('With')} {pname(other)}</p>
            <div className="flex flex-wrap gap-2 mt-2">{s.to===myId&&s.status==='pending'&&<><button className={prim+' !py-1.5 !px-3 text-xs'} onClick={()=>answer(s,'accepted')}>{tr('Accept')}</button><button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>answer(s,'declined')}>{tr('Decline')}</button></>}{s.status==='accepted'&&<button className={prim+' !py-1.5 !px-3 text-xs'} onClick={()=>call(other,true)}><I n="video" c="w-3.5 h-3.5"/>{tr('Join call')}</button>}{(s.from===myId||s.status==='accepted')&&<button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>cancel(s)}>{tr('Cancel')}</button>}</div></div>})}
          {dl(day).map(d=><label key={d.id} className="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" checked={!!d.done} onChange={()=>toggleDeadline(d)} className="accent-violet-600"/><span className={d.done?'line-through text-slate-400':''}>{d.title}</span><button onClick={e=>{e.preventDefault();delDeadline(d)}} className="ml-auto text-slate-400 hover:text-red-500" title={tr('Delete')}><I n="trash" c="w-4 h-4"/></button></label>)}
          {!ss(day).length&&!dl(day).length&&<p className="text-sm text-slate-500">{tr('Nothing planned for this day.')}</p>}
        </div>
        <div className="flex gap-2"><button className={prim+' flex-1'} onClick={()=>open('deadline')}><I n="plus" c="w-4 h-4"/>{tr('Add deadline')}</button><button className={ghost+' flex-1'} onClick={()=>open('session')}><I n="calendar" c="w-4 h-4"/>{tr('Book a session')}</button></div>
      </div>
    </div>
    {intro&&<Modal onClose={closeIntro}><h3 className="font-display text-xl">{tr('How the calendar works')}</h3><ol className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">{['Add a deadline for anything with a date: exam registration, an application, a project.','Book a session with a friend. They get an invitation, and it shows in both calendars once they accept.','On the day, press Join call to talk without leaving Studymatch.'].map((x,i)=><li key={i} className="flex gap-3"><span className="w-6 h-6 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 grid place-items-center text-xs font-semibold shrink-0">{i+1}</span>{tr(x)}</li>)}</ol><button className={prim+' w-full mt-6'} onClick={closeIntro}>{tr('Got it')}</button></Modal>}
    {modal==='deadline'&&<Modal onClose={()=>setModal(null)}><h3 className="font-display text-xl mb-4">{tr('Add deadline')}</h3><div className="space-y-3"><input className={inp} placeholder={tr('What is due? (e.g. IELTS registration)')} value={f.title} onChange={e=>setF({...f,title:e.target.value})}/><input type="date" className={inp} value={f.date} onChange={e=>setF({...f,date:e.target.value})}/><button className={prim+' w-full'} disabled={!f.title.trim()||!f.date} onClick={()=>{addDeadline(f.title.trim(),f.date);setDay(f.date);setModal(null)}}>{tr('Save')}</button></div></Modal>}
    {modal==='session'&&<Modal onClose={()=>setModal(null)}><h3 className="font-display text-xl mb-4">{tr('Book a session')}</h3>
      {!fl.length?<p className="text-sm text-slate-500">{tr('You can book sessions with friends. Send a connection request in Discover first.')}</p>:<div className="space-y-3">
        <select className={inp} value={f.to} onChange={e=>setF({...f,to:e.target.value})}>{fl.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
        <input className={inp} placeholder={tr('Topic (e.g. SAT math practice)')} value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
        <div className="grid grid-cols-2 gap-3"><input type="date" className={inp} value={f.date} onChange={e=>setF({...f,date:e.target.value})}/><input type="time" className={inp} value={f.time} onChange={e=>setF({...f,time:e.target.value})}/></div>
        <button className={prim+' w-full'} disabled={!f.to||!f.title.trim()||!f.date||!f.time} onClick={()=>{book({to:f.to,title:f.title.trim(),date:f.date,time:f.time});setDay(f.date);setModal(null)}}>{tr('Send invitation')}</button></div>}</Modal>}
  </div>;
}

// STUN finds a direct route; TURN (set VITE_TURN_URL, VITE_TURN_USER, VITE_TURN_PASS) relays calls on mobile networks that block direct ones.
// ---- Settings, sounds and system notifications ----
Object.assign(P,{back:'<path d="m15 18-6-6 6-6"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  volume:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  micOff:'<path d="m2 2 20 20M18.89 13.23A7 7 0 0 0 19 12v-2M5 10v2a7 7 0 0 0 12 5M15 9.34V5a3 3 0 0 0-5.68-1.33M9 9v3a3 3 0 0 0 5.12 2.12M12 19v3"/>',
  videoOff:'<path d="m2 2 20 20M10.66 6H14a2 2 0 0 1 2 2v2.34l1 1L22 8v8M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
  phoneDown:'<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91"/><path d="m22 2-20 20"/>',
  install:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>'});

const SET_DEF={ring:'classic',ping:'chime',vol:.7,sndCall:true,sndNote:true,vib:true,nMsg:true,nCall:true,nReq:true,nSess:true,nDue:true,nUp:true,dnd:false,quiet:false,qFrom:'22:00',qTo:'07:00',badge:true,enter:true,hq:false,mic:'',cam:'',ns:true,theme:'system',size:'md',motion:false};
const setSubs=new Set();
let SETV=(()=>{try{return {...SET_DEF,...JSON.parse(localStorage.getItem('sm-settings')||'{}')}}catch(e){return {...SET_DEF}}})();
const putSet=p=>{SETV={...SETV,...p};try{localStorage.setItem('sm-settings',JSON.stringify(SETV))}catch(e){}setSubs.forEach(f=>f(SETV))};
function useSettings(){const [v,setV]=useState(SETV);useEffect(()=>{setSubs.add(setV);return()=>{setSubs.delete(setV)}},[]);return [v,putSet]}
// Do not disturb, or inside the quiet hours (which may cross midnight).
const quietNow=()=>{if(SETV.dnd)return true;if(!SETV.quiet)return false;const n=new Date(),m=n.getHours()*60+n.getMinutes(),p=t=>{const [h,mm]=String(t||'0:0').split(':').map(Number);return (h||0)*60+(mm||0)},a=p(SETV.qFrom),b=p(SETV.qTo);return a===b?false:a<b?(m>=a&&m<b):(m>=a||m<b)};

// Every sound is synthesised with Web Audio, so there are no files to load and they work offline.
// A pattern is a list of [start, frequency (or chord), length, options]; rings repeat every `len` seconds.
const SND=(()=>{let A=null;
  const ctx=()=>{try{if(!A){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C()}if(A.state==='suspended')A.resume().catch(()=>{});return A}catch(e){return null}};
  if(typeof window!=='undefined'){const u=()=>{ctx();removeEventListener('pointerdown',u,true);removeEventListener('keydown',u,true)};addEventListener('pointerdown',u,true);addEventListener('keydown',u,true)}
  const tone=(a,t,f,d,o={})=>{const os=a.createOscillator(),g=a.createGain(),peak=Math.max(.0002,(o.g||.22)*SETV.vol);os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t+d*.9);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+(o.a||.012));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(a.destination);os.start(t);os.stop(t+d+.05)};
  const RINGS={
    classic:{len:3,n:[[0,[440,480],.42],[.6,[440,480],.42]],o:{g:.12}},
    marimba:{len:2.4,n:[[0,659,.32],[.16,784,.32],[.32,988,.32],[.48,1319,.5],[.9,988,.32],[1.06,1319,.6]],o:{type:'triangle',g:.3}},
    soft:{len:3.2,n:[[0,523,.9],[.32,659,.9],[.64,784,1.1],[1.4,659,.9]],o:{g:.18,a:.06}},
    digital:{len:1.9,n:[[0,1046,.09],[.14,1046,.09],[.28,1046,.09],[.42,1046,.09]],o:{type:'square',g:.05}},
    bright:{len:2.2,n:[[0,698,.22],[.14,880,.22],[.28,1047,.22],[.42,1397,.45]],o:{g:.22}}};
  const PINGS={
    chime:{n:[[0,880,.22],[.12,1320,.4]],o:{g:.2}},
    pop:{n:[[0,620,.11,{f2:300,g:.3}]]},
    ding:{n:[[0,1568,.7]],o:{type:'triangle',g:.22}},
    bubble:{n:[[0,380,.14,{f2:920,g:.22}],[.12,520,.12,{f2:1100,g:.14}]]},
    soft:{n:[[0,1047,.45]],o:{g:.12,a:.03}},
    none:{n:[]}};
  const play=p=>{const a=ctx();if(!a||!p)return;const t=a.currentTime+.03;p.n.forEach(([d,f,du,o])=>(Array.isArray(f)?f:[f]).forEach(ff=>tone(a,t+d,ff,du,{...p.o,...o})))};
  const loop=p=>{play(p);const id=setInterval(()=>play(p),p.len*1000);return()=>clearInterval(id)};
  return {RINGS,PINGS,ctx,
    ring:(name=SETV.ring)=>loop(RINGS[name]||RINGS.classic),
    back:()=>loop({len:4,n:[[0,425,1.1]],o:{g:.08,a:.03}}),
    ping:(name=SETV.ping)=>play(PINGS[name]||PINGS.chime),
    preview:(kind,name)=>play(kind==='ring'?(RINGS[name]||RINGS.classic):(PINGS[name]||PINGS.chime)),
    done:()=>play({n:[[0,660,.25],[.18,880,.25],[.36,990,.35]],o:{g:.2}})};
})();
const vibe=p=>{try{SETV.vib&&navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

// System notifications. Through the service worker when there is one (needed on Android), otherwise the plain API.
let SWR=null;
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').then(r=>{SWR=r}).catch(()=>{})}catch(e){}
const canNotify=()=>typeof Notification!=='undefined';
const notify=(title,body,{tag='',sticky=false,onClick}={})=>{try{if(!canNotify()||Notification.permission!=='granted')return false;
  const o={body,tag:tag||undefined,renotify:!!tag,requireInteraction:sticky,icon:'./icon-192.png',badge:'./icon-192.png',data:{tag}};
  if(SWR&&SWR.showNotification){SWR.showNotification(title,o).catch(()=>{});return true}
  const n=new Notification(title,o);n.onclick=()=>{try{focus()}catch(e){}onClick&&onClick();n.close()};return true}catch(e){return false}};
const unnotify=tag=>{try{SWR&&SWR.getNotifications&&SWR.getNotifications({tag}).then(a=>a.forEach(n=>n.close()))}catch(e){}};
let INSTALL=null;const installSubs=new Set();
if(typeof window!=='undefined')addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;installSubs.forEach(f=>f(e))});

// ---- Settings page ----
const Sw=({on,set,label})=><button type="button" role="switch" aria-checked={!!on} aria-label={label} onClick={()=>set(!on)} className={`relative w-11 h-6 rounded-full shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${on?'bg-violet-600':'bg-slate-300 dark:bg-white/15'}`}><span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on?'translate-x-5':''}`}/></button>;
const Seg=({v,set,opts})=><div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-white/5 gap-1 flex-wrap">{opts.map(([k,l])=><button key={k} type="button" onClick={()=>set(k)} aria-pressed={v===k} className={`px-3 h-8 rounded-lg text-sm font-medium transition ${v===k?'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white':'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}>{tr(l)}</button>)}</div>;
const SRow=({t,s,children,top})=><div className={`flex ${top?'flex-col sm:flex-row sm:items-start':'items-center'} justify-between gap-3 sm:gap-6 py-4 border-t border-slate-100 dark:border-white/5 first:border-0 first:pt-0 last:pb-0`}><div className="min-w-0"><p className="text-sm font-medium">{tr(t)}</p>{s&&<p className="text-xs text-slate-500 mt-0.5">{tr(s)}</p>}</div><div className="shrink-0">{children}</div></div>;
const SCard=({id,ic,t,s,children})=><section id={'set-'+id} className={`${card} hover:translate-y-0 p-5 sm:p-6 scroll-mt-24`}><div className="flex items-start gap-3 mb-5"><span className="w-10 h-10 rounded-xl grid place-items-center bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 shrink-0"><I n={ic} c="w-5 h-5"/></span><div><h3 className="font-display text-lg leading-tight">{tr(t)}</h3>{s&&<p className="text-sm text-slate-500 mt-0.5">{tr(s)}</p>}</div></div>{children}</section>;

function SoundPick({kind,list,v,set}){
  return <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{list.map(([k,l])=><div key={k} className={`flex items-center gap-1 rounded-xl border p-1 pl-3 transition ${v===k?'border-violet-500 bg-violet-50/60 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'}`}>
    <button type="button" onClick={()=>{set(k);SND.preview(kind,k)}} className="flex-1 text-left text-sm font-medium py-1.5 min-w-0 truncate" aria-pressed={v===k}>{tr(l)}</button>
    {k!=='none'&&<button type="button" onClick={()=>SND.preview(kind,k)} className="w-8 h-8 rounded-lg grid place-items-center text-slate-500 hover:text-violet-600 hover:bg-white dark:hover:bg-white/10" aria-label={tr('Play')+' '+tr(l)} title={tr('Play')}><I n="play" c="w-4 h-4"/></button>}
  </div>)}</div>;
}

function DeviceTest({s}){
  const [on,setOn]=useState(false),[lvl,setLvl]=useState(0),[err,setErr]=useState(''),v=useRef(),st=useRef(),raf=useRef(),ac=useRef();
  const stop=()=>{cancelAnimationFrame(raf.current);st.current&&st.current.getTracks().forEach(t=>t.stop());st.current=null;try{ac.current&&ac.current.close()}catch(e){}ac.current=null;setOn(false);setLvl(0)};
  const start=async()=>{setErr('');try{const m=await navigator.mediaDevices.getUserMedia({audio:{deviceId:s.mic?{ideal:s.mic}:undefined,noiseSuppression:s.ns,echoCancellation:true},video:{deviceId:s.cam?{ideal:s.cam}:undefined,width:{ideal:640}}});st.current=m;setOn(true);
    const C=window.AudioContext||window.webkitAudioContext;const a=new C();ac.current=a;const an=a.createAnalyser();an.fftSize=512;a.createMediaStreamSource(m).connect(an);const buf=new Uint8Array(an.fftSize);
    const tick=()=>{an.getByteTimeDomainData(buf);let sum=0;for(const x of buf){const d=(x-128)/128;sum+=d*d}setLvl(Math.min(1,Math.sqrt(sum/buf.length)*4));raf.current=requestAnimationFrame(tick)};tick()}
    catch(e){setErr(tr('Camera or microphone is not available.'));stop()}};
  useEffect(()=>stop,[]);
  useEffect(()=>{if(on&&v.current&&st.current)v.current.srcObject=st.current},[on]);
  useEffect(()=>{if(on){stop();start()}},[s.mic,s.cam,s.ns]);
  return <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
    <div className="w-full sm:w-48 aspect-video rounded-xl bg-slate-900 overflow-hidden grid place-items-center shrink-0">{on?<video ref={v} autoPlay playsInline muted className="w-full h-full object-cover -scale-x-100"/>:<I n="camera" c="w-7 h-7 text-white/40"/>}</div>
    <div className="flex-1 w-full min-w-0">
      <p className="text-sm font-medium">{tr('Test your microphone and camera')}</p><p className="text-xs text-slate-500 mt-0.5">{tr('Speak and watch the bar move. Nothing is recorded or sent.')}</p>
      <div className="flex items-center gap-2 mt-3"><I n="mic" c="w-4 h-4 text-slate-400 shrink-0"/><div className="flex-1 flex gap-[3px] h-3">{Array.from({length:24}).map((_,i)=><span key={i} className={`flex-1 rounded-sm transition-colors duration-75 ${i/24<lvl?(i>19?'bg-amber-500':'bg-emerald-500'):'bg-slate-200 dark:bg-white/10'}`}/>)}</div></div>
      {err&&<p className="text-xs text-red-600 mt-2">{err}</p>}
      <button type="button" onClick={()=>on?stop():start()} className={(on?ghost:prim)+' !py-2 mt-3'}>{on?<><I n="stop" c="w-4 h-4"/>{tr('Stop test')}</>:<><I n="play" c="w-4 h-4"/>{tr('Start test')}</>}</button>
    </div></div>;
}

function Settings({lang,setLang,setTheme,flash,myId}){
  const [s,set]=useSettings();const up=k=>v=>set({[k]:v});
  const [perm,setPerm]=useState(()=>canNotify()?Notification.permission:'unsupported');
  const [devs,setDevs]=useState([]),[inst,setInst]=useState(INSTALL),[sec,setSec]=useState('notif');
  const loadDevs=()=>{try{navigator.mediaDevices.enumerateDevices().then(d=>setDevs(d)).catch(()=>{})}catch(e){}};
  useEffect(()=>{loadDevs();const f=e=>setInst(e);installSubs.add(f);try{navigator.mediaDevices.addEventListener('devicechange',loadDevs)}catch(e){}return()=>{installSubs.delete(f);try{navigator.mediaDevices.removeEventListener('devicechange',loadDevs)}catch(e){}}},[]);
  const ask=async()=>{try{const r=await Notification.requestPermission();setPerm(r);if(r==='granted'){notify('Studymatch',tr('Notifications are on. You will hear from us when something happens.'),{tag:'test'});SND.ping()}}catch(e){}};
  const test=()=>{SND.ping();vibe(120);if(!notify('Studymatch',tr('This is a test notification.'),{tag:'test'}))flash(tr('This is a test notification.'))};
  const named=devs.some(d=>d.label);const mics=devs.filter(d=>d.kind==='audioinput'),cams=devs.filter(d=>d.kind==='videoinput');
  const allow=async()=>{try{const m=await navigator.mediaDevices.getUserMedia({audio:true,video:true});m.getTracks().forEach(t=>t.stop());loadDevs()}catch(e){flash(tr('Camera or microphone is not available.'))}};
  const exportData=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sm-'))o[k]=localStorage.getItem(k)}const b=new Blob([JSON.stringify({app:'Studymatch',exported:new Date().toISOString(),data:o},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`studymatch-${iso(new Date())}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  const secs=[['download','install','Download the app'],['notif','bell','Notifications'],['sound','volume','Sounds'],['calls','phone','Calls & devices'],['look','palette','Appearance'],['chat','msg','Chat'],['app','shield','App & data']];
  const go=k=>{setSec(k);const el=document.getElementById('set-'+k);el&&el.scrollIntoView({behavior:SETV.motion?'auto':'smooth',block:'start'})};
  const sel=inp+' !py-2 sm:w-64';
  const permBadge={granted:['bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300','On'],denied:['bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300','Blocked'],default:['bg-amber-50 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200','Off'],unsupported:['bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300','Not supported']}[perm]||['',''];
  return <div>
    <Head t="Settings" s="Notifications, sounds, devices and how Studymatch looks."/>
    <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 items-start">
      <nav className="lg:sticky lg:top-6 flex lg:flex-col gap-1 overflow-x-auto no-sb -mx-4 px-4 lg:mx-0 lg:px-0">{secs.map(([k,ic,l])=><button key={k} onClick={()=>go(k)} className={`flex items-center gap-2.5 h-10 px-3 rounded-xl text-sm whitespace-nowrap transition ${sec===k?'bg-white dark:bg-slate-900 shadow-sm font-semibold text-violet-700 dark:text-violet-200 border border-slate-200 dark:border-white/10':'text-slate-500 hover:text-slate-900 dark:hover:text-white border border-transparent'}`}><I n={ic} c="w-4 h-4"/>{tr(l)}</button>)}</nav>
      <div className="space-y-6 min-w-0">
        <SCard id="download" ic="install" t="Download the app" s="Install Studymatch on your phone or computer. It opens in its own window, works like a normal app and gets notifications.">
          {(()=>{const ua=navigator.userAgent,os=/Android/i.test(ua)?'android':/iPhone|iPad|iPod/i.test(ua)?'ios':/Mac/i.test(ua)?'mac':/Win/i.test(ua)?'win':'other';
            const P_=[{k:'phone',ic:'mobile',t:'Phone',sub:'Android and iPhone',mine:os==='android'||os==='ios',steps:os==='ios'?['Open studymatch.website in Safari.','Tap Share (the square with an arrow).','Tap “Add to Home Screen”, then Add.']:['Open studymatch.website in Chrome.','Tap ⋮ in the top right corner.','Tap “Install app” or “Add to Home screen”.'],alt:os==='ios'?'On Android: Chrome → ⋮ → Install app.':'On iPhone: Safari → Share → Add to Home Screen.'},
              {k:'win',ic:'monitor',t:'Windows',sub:'Chrome or Edge',mine:os==='win',steps:['Open studymatch.website in Chrome or Edge.','Click the install icon at the right end of the address bar.','Click Install. Studymatch appears in the Start menu and on the taskbar.']},
              {k:'mac',ic:'laptop',t:'Mac',sub:'Chrome or Safari',mine:os==='mac',steps:['Chrome: click the install icon in the address bar, then Install.','Safari: File → Add to Dock.','Studymatch opens from the Dock and Launchpad.']}];
            return <div className="grid md:grid-cols-3 gap-3 py-4">{P_.map(x=><div key={x.k} className={`rounded-2xl border p-4 flex flex-col ${x.mine?'border-violet-300 dark:border-violet-500/40 bg-violet-50/50 dark:bg-violet-500/5':'border-slate-200 dark:border-white/10'}`}>
              <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl grid place-items-center bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-violet-600 dark:text-violet-300"><I n={x.ic} c="w-5 h-5"/></span><div className="min-w-0"><p className="font-semibold text-sm flex flex-wrap items-center gap-x-2 gap-y-1">{tr(x.t)}{x.mine&&<span className="whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-violet-600 text-white">{tr('This device')}</span>}</p><p className="text-xs text-slate-500">{tr(x.sub)}</p></div></div>
              {x.mine&&standalone?<p className="mt-4 text-sm text-emerald-600 font-medium flex items-center gap-1.5"><I n="check" c="w-4 h-4"/>{tr('Studymatch is installed on this device.')}</p>
              :x.mine&&inst?<button onClick={async()=>{try{inst.prompt();await inst.userChoice}catch(e){}INSTALL=null;setInst(null)}} className={prim+' mt-4 w-full'}><I n="install" c="w-4 h-4"/>{tr('Download')}</button>
              :<ol className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-4">{x.steps.map(t=><li key={t}>{tr(t)}</li>)}</ol>}
              {x.alt&&<p className="mt-2 text-[11px] text-slate-400">{tr(x.alt)}</p>}
              {!x.mine&&<><div className="flex-1 min-h-4"/><button onClick={()=>{try{navigator.clipboard.writeText('https://studymatch.website/').then(()=>flash(tr('Link copied')))}catch(e){}}} className={ghost+' !py-2 w-full text-xs'}><I n="copy" c="w-4 h-4"/>{tr('Copy link')}</button></>}
            </div>)}</div>})()}
        </SCard>

        <SCard id="notif" ic="bell" t="Notifications" s="Get an alert on this phone or computer when something happens.">
          <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-4 flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
            <div className="flex-1 min-w-0"><div className="flex items-center gap-2"><p className="text-sm font-semibold">{tr('System notifications')}</p><span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${permBadge[0]}`}>{tr(permBadge[1])}</span></div>
              <p className="text-xs text-slate-500 mt-1">{perm==='denied'?tr('Notifications are blocked for this site. Open the lock icon next to the address bar and allow them.'):perm==='unsupported'?(isIOS&&!standalone?tr('On iPhone, add Studymatch to your Home Screen first (Share → Add to Home Screen), then open it from there.'):tr('This browser cannot show notifications.')):tr('They arrive while Studymatch is open in a tab or installed as an app.')}</p></div>
            <div className="flex gap-2 shrink-0">{perm==='default'&&<button onClick={ask} className={prim+' !py-2'}><I n="bell" c="w-4 h-4"/>{tr('Turn on')}</button>}<button onClick={test} className={ghost+' !py-2'}>{tr('Send a test')}</button></div>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">{tr('Notify me about')}</p>
          <SRow t="Messages" s="New chat messages, photos and voice messages"><Sw on={s.nMsg} set={up('nMsg')} label={tr('Messages')}/></SRow>
          <SRow t="Calls" s="Incoming voice and video calls"><Sw on={s.nCall} set={up('nCall')} label={tr('Calls')}/></SRow>
          <SRow t="Study partner requests" s="New requests and accepted requests"><Sw on={s.nReq} set={up('nReq')} label={tr('Study partner requests')}/></SRow>
          <SRow t="Study sessions" s="Invitations and replies"><Sw on={s.nSess} set={up('nSess')} label={tr('Study sessions')}/></SRow>
          <SRow t="Deadlines" s="Deadlines due in the next three days"><Sw on={s.nDue} set={up('nDue')} label={tr('Deadlines')}/></SRow>
          <SRow t="Shared materials" s="New files and essays from the community"><Sw on={s.nUp} set={up('nUp')} label={tr('Shared materials')}/></SRow>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mt-6 mb-1">{tr('Quiet time')}</p>
          <SRow t="Do not disturb" s="Mute all sounds and alerts until you turn it off. Calls still appear on screen."><Sw on={s.dnd} set={up('dnd')} label={tr('Do not disturb')}/></SRow>
          <SRow t="Quiet hours" s="Mute sounds and alerts every day at these times" top><div className="flex flex-wrap items-center gap-2 sm:gap-3"><Sw on={s.quiet} set={up('quiet')} label={tr('Quiet hours')}/><input type="time" aria-label={tr('From')} value={s.qFrom} disabled={!s.quiet} onChange={e=>set({qFrom:e.target.value})} className={inp+' !py-1.5 !px-2.5 !w-[7.5rem] disabled:opacity-40'}/><span className="text-slate-400">–</span><input type="time" aria-label={tr('To')} value={s.qTo} disabled={!s.quiet} onChange={e=>set({qTo:e.target.value})} className={inp+' !py-1.5 !px-2.5 !w-[7.5rem] disabled:opacity-40'}/></div></SRow>
          <SRow t="Unread count in the tab title" s="Shows (3) Studymatch when you have unread notifications"><Sw on={s.badge} set={up('badge')} label={tr('Unread count in the tab title')}/></SRow>
        </SCard>

        <SCard id="sound" ic="volume" t="Sounds" s="Pick how calls and notifications sound. Tap a sound to hear it.">
          <div className="space-y-6">
            <div><div className="flex items-center justify-between mb-2"><p className="text-sm font-medium">{tr('Ringtone')}</p><Sw on={s.sndCall} set={up('sndCall')} label={tr('Ringtone')}/></div><div className={s.sndCall?'':'opacity-40 pointer-events-none'}><SoundPick kind="ring" v={s.ring} set={up('ring')} list={[['classic','Classic'],['marimba','Marimba'],['soft','Soft'],['digital','Digital'],['bright','Bright']]}/></div></div>
            <div><div className="flex items-center justify-between mb-2"><p className="text-sm font-medium">{tr('Notification sound')}</p><Sw on={s.sndNote} set={up('sndNote')} label={tr('Notification sound')}/></div><div className={s.sndNote?'':'opacity-40 pointer-events-none'}><SoundPick kind="ping" v={s.ping} set={up('ping')} list={[['chime','Chime'],['pop','Pop'],['ding','Ding'],['bubble','Bubble'],['soft','Soft'],['none','Silent']]}/></div></div>
            <div><p className="text-sm font-medium mb-2">{tr('Volume')}</p><div className="flex items-center gap-3"><I n="volume" c="w-4 h-4 text-slate-400"/><input type="range" min="0" max="1" step="0.05" value={s.vol} onChange={e=>set({vol:+e.target.value})} onPointerUp={()=>SND.ping()} onKeyUp={()=>SND.ping()} aria-label={tr('Volume')} className="flex-1 accent-violet-600"/><span className="w-10 text-right text-sm tabular-nums text-slate-500">{Math.round(s.vol*100)}%</span></div></div>
            {'vibrate' in navigator&&<SRow t="Vibration" s="Vibrate the phone for calls and messages"><Sw on={s.vib} set={up('vib')} label={tr('Vibration')}/></SRow>}
          </div>
        </SCard>

        <SCard id="calls" ic="phone" t="Calls & devices" s="Choose the microphone and camera used in calls.">
          {!named&&<div className="rounded-xl bg-slate-50 dark:bg-white/5 p-3 mb-4 flex flex-col sm:flex-row sm:items-center gap-3 text-sm"><p className="flex-1 text-slate-600 dark:text-slate-300">{tr('Allow camera and microphone access once to see your device names.')}</p><button onClick={allow} className={ghost+' !py-2'}>{tr('Allow access')}</button></div>}
          <SRow t="Microphone" top><select aria-label={tr('Microphone')} className={sel} value={s.mic} onChange={e=>set({mic:e.target.value})}><option value="">{tr('System default')}</option>{mics.filter(d=>d.deviceId&&d.deviceId!=='default').map((d,i)=><option key={d.deviceId} value={d.deviceId}>{d.label||`${tr('Microphone')} ${i+1}`}</option>)}</select></SRow>
          <SRow t="Camera" top><select aria-label={tr('Camera')} className={sel} value={s.cam} onChange={e=>set({cam:e.target.value})}><option value="">{tr('System default')}</option>{cams.filter(d=>d.deviceId).map((d,i)=><option key={d.deviceId} value={d.deviceId}>{d.label||`${tr('Camera')} ${i+1}`}</option>)}</select></SRow>
          <SRow t="Noise suppression" s="Reduce background noise like fans and typing"><Sw on={s.ns} set={up('ns')} label={tr('Noise suppression')}/></SRow>
          <div className="mt-4"><DeviceTest s={s}/></div>
        </SCard>

        <SCard id="look" ic="palette" t="Appearance" s="Theme, language and text size.">
          <SRow t="Theme" top><Seg v={s.theme} set={t=>setTheme(t)} opts={[['system','System'],['light','Light'],['dark','Dark']]}/></SRow>
          <SRow t="Language" top><Seg v={lang} set={setLang} opts={[['en','English'],['ru','Русский'],['uz','Oʻzbekcha']]}/></SRow>
          <SRow t="Text size" top><Seg v={s.size} set={up('size')} opts={[['sm','Small'],['md','Default'],['lg','Large']]}/></SRow>
          <SRow t="Reduce motion" s="Turn off animations and moving effects"><Sw on={s.motion} set={up('motion')} label={tr('Reduce motion')}/></SRow>
        </SCard>

        <SCard id="chat" ic="msg" t="Chat" s="How sending messages and photos works.">
          <SRow t="Press Enter to send" s="Off: Enter adds a new line and Ctrl+Enter sends"><Sw on={s.enter} set={up('enter')} label={tr('Press Enter to send')}/></SRow>
          <SRow t="Send photos in high quality" s="Larger files, sharper photos. Off saves data."><Sw on={s.hq} set={up('hq')} label={tr('Send photos in high quality')}/></SRow>
        </SCard>

        <SCard id="app" ic="shield" t="App & data" s="Install Studymatch, shortcuts and your data.">
          <SRow t="Keyboard shortcuts" top><div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">{[['Ctrl K','Search everything'],['Enter','Send a message'],['Shift Enter','New line'],['Ctrl V','Paste a photo into the chat'],['Esc','Close a window']].map(([k,l])=><React.Fragment key={k}><span className="flex gap-1">{k.split(' ').map(x=><kbd key={x} className="font-sans text-[11px] font-semibold border border-slate-200 dark:border-white/15 border-b-2 rounded-md px-1.5 py-0.5 text-slate-600 dark:text-slate-300">{x}</kbd>)}</span><span className="text-slate-500">{tr(l)}</span></React.Fragment>)}</div></SRow>
          <SRow t="Download my data" s="A JSON file with everything saved on this device"><button onClick={exportData} className={ghost+' !py-2'}><I n="dl" c="w-4 h-4"/>{tr('Download')}</button></SRow>
          <SRow t="Reset settings" s="Put every setting on this page back to default"><button onClick={()=>{set({...SET_DEF});setTheme('system');flash(tr('Settings reset'))}} className={ghost+' !py-2'}>{tr('Reset')}</button></SRow>
        </SCard>
      </div>
    </div>
  </div>;
}

// ---- AI study assistant (Claude via the Supabase Edge Function "ai-tutor") ----
Object.assign(P,{mobile:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',monitor:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',userX:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5M22 8l-5 5"/>',sparkle:'<path d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.4l-1.8-4.9L5 9.7l5.2-1.8z"/><path d="M19 14.5l.8 2.1 2.2.8-2.2.8L19 20.4l-.8-2.2-2.2-.8 2.2-.8z"/><path d="M5 15l.6 1.5 1.5.6-1.5.6L5 19.2l-.6-1.5-1.5-.6 1.5-.6z"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'});

// Small, safe Markdown: headings, lists, **bold**, `code` and paragraphs. No HTML is ever injected.
function Inline({t}){
  const parts=String(t).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((x,i)=>x.startsWith('**')&&x.endsWith('**')&&x.length>4?<b key={i} className="font-semibold">{x.slice(2,-2)}</b>:x.startsWith('`')&&x.endsWith('`')&&x.length>2?<code key={i} className="px-1 py-0.5 rounded bg-slate-200/70 dark:bg-white/10 text-[0.92em]">{x.slice(1,-1)}</code>:<React.Fragment key={i}>{x}</React.Fragment>);
}
function Md({text}){
  const out=[];let list=null;
  const flush=()=>{if(list){out.push(list.o?<ol key={out.length} className="list-decimal pl-5 space-y-1 my-1.5">{list.items}</ol>:<ul key={out.length} className="list-disc pl-5 space-y-1 my-1.5">{list.items}</ul>);list=null}};
  String(text||'').split('\n').forEach((ln,i)=>{
    const ul=ln.match(/^\s*[-*•]\s+(.*)/),ol=ln.match(/^\s*\d+[.)]\s+(.*)/),h=ln.match(/^\s*#{1,4}\s+(.*)/);
    if(ul||ol){const o=!!ol;if(!list||list.o!==o){flush();list={o,items:[]}}list.items.push(<li key={i}><Inline t={(ul||ol)[1]}/></li>);return}
    flush();
    if(h)out.push(<p key={i} className="font-semibold mt-3 first:mt-0">{h[1].replace(/\*\*/g,'')}</p>);
    else if(ln.trim())out.push(<p key={i} className="my-1.5 first:mt-0 last:mb-0"><Inline t={ln}/></p>);
  });
  flush();return <div className="break-words">{out}</div>;
}

const AI_LIMIT=100;
function AiTutor({me,myId,flash,goProfile}){
  const key='sm-ai-'+myId;
  // Past conversations live on this device (sm-ai-chats-<id>); the first visit moves the old single chat in.
  const ckey='sm-ai-chats-'+myId;
  const [chats,setChats]=useState(()=>{let a=lsGet(ckey,null);if(!Array.isArray(a)){a=[];const old=lsGet(key,[]);if(Array.isArray(old)&&old.length)a=[{id:'c'+Date.now(),ts:Date.now(),title:((old.find(m=>m.role==='user')||{}).text||'').slice(0,60),msgs:old}]}return a});
  const [cid,setCid]=useState(()=>(chats[0]&&chats[0].id)||'c'+Date.now()),[histOpen,setHistOpen]=useState(false);
  const [api,setApi]=useState(undefined),[msgs,setMsgs]=useState(()=>(chats[0]&&chats[0].msgs)||[]),[txt,setTxt]=useState(''),[img,setImg]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[left,setLeft]=useState(null);
  const box=useRef(),ta=useRef(),ctl=useRef(null);
  useEffect(()=>{let on=true;smApi.use('ai').then(a=>{if(!on)return;setApi(a||null);a&&a.left&&a.left().then(n=>on&&n!=null&&setLeft(n))}).catch(()=>on&&setApi(null));return()=>{on=false;ctl.current&&ctl.current.abort()}},[]);
  // Keep the last 40 turns on this device; photos are not stored, only a note that one was sent.
  useEffect(()=>{if(busy||!msgs.length)return;const plain=msgs.slice(-40).map(m=>({role:m.role,text:m.text,img:!!(m.img||m.imgUrl)}));const title=((msgs.find(m=>m.role==='user')||{}).text||'').slice(0,60);
    setChats(cs=>{const v=[{id:cid,ts:Date.now(),title,msgs:plain},...cs.filter(c=>c.id!==cid)].slice(0,30);lsSet(ckey,v);return v})},[msgs,busy]);
  const newChat=()=>{if(busy&&ctl.current)ctl.current.abort();setCid('c'+Date.now());setMsgs([]);setErr('');setHistOpen(false)};
  const openChat=c=>{if(busy&&ctl.current)ctl.current.abort();setCid(c.id);setMsgs(c.msgs||[]);setErr('');setHistOpen(false)};
  const delChat=c=>{setChats(cs=>{const v=cs.filter(x=>x.id!==c.id);lsSet(ckey,v);return v});if(c.id===cid){setCid('c'+Date.now());setMsgs([])}};
  useEffect(()=>{if(!histOpen)return;const f=e=>e.key==='Escape'&&setHistOpen(false);addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[histOpen]);
  useEffect(()=>{const el=box.current;if(el)el.scrollTop=el.scrollHeight},[msgs]);
  const errText=c=>({sign_in:tr('Sign in to use the AI assistant.'),not_configured:tr('The AI assistant is not switched on yet. The site owner needs to add the AI key in Supabase.'),not_deployed:tr('The AI assistant is not switched on yet. The site owner needs to add the AI key in Supabase.'),daily_limit:L3({en:`You have used today's ${AI_LIMIT} questions. Come back tomorrow.`,ru:`Вы использовали ${AI_LIMIT} вопросов на сегодня. Возвращайтесь завтра.`,uz:`Bugungi ${AI_LIMIT} ta savol tugadi. Ertaga qaytib keling.`}),busy:tr('The assistant is busy right now. Try again in a minute.'),bad_key:tr('The AI key is not valid. The site owner needs to check it in Supabase.')})[c]||`${tr('Something went wrong. Try again.')}${c&&c!=='error'?` (${c})`:''}`;
  const ask=async(q0)=>{const q=(q0??txt).trim();if(busy||(!q&&!img)||!api)return;setErr('');
    const user={role:'user',text:q||tr('What is in this picture?'),imgUrl:img&&img.url};const history=[...msgs,user];
    setMsgs([...history,{role:'assistant',text:'',live:true}]);setTxt('');if(ta.current)ta.current.style.height='';
    const image=img?{type:'image/jpeg',data:img.b64}:undefined;setImg(null);setBusy(true);
    const ac=new AbortController();ctl.current=ac;let acc='';
    try{
      const payload=history.map((m,i)=>({role:m.role,text:m.text||'',...(i===history.length-1&&image?{image}:{})}));
      const end=await api.chat(payload,{major:me.major||'',goal:me.goal||'',target:me.target||''},t=>{acc+=t;setMsgs(a=>{const b=a.slice();b[b.length-1]={role:'assistant',text:acc,live:true};return b})},ac.signal);
      if(end&&typeof end.left==='number')setLeft(end.left);
      setMsgs(a=>{const b=a.slice();b[b.length-1]={role:'assistant',text:acc||(end&&end.refusal?tr('I can’t help with that one. Try asking in a different way.'):'…')};return b});
    }catch(e){
      const stopped=ac.signal.aborted;
      setMsgs(a=>{const b=a.slice();if(acc)b[b.length-1]={role:'assistant',text:acc+(stopped?' …':'')};else{b.pop();if(!stopped&&!q0)b.pop()}return b});
      if(!stopped){const c=(e&&e.code)||'error';setErr(c);if(c==='daily_limit')setLeft(0);if(!acc&&!q0)setTxt(q)}
    }
    ctl.current=null;setBusy(false)};
  const pickImg=async f=>{if(!f||!isImg(f))return;try{const b=await shrinkImage(f,1280);const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});setImg({url,b64:String(url).split(',')[1]})}catch(e){flash(tr('Could not read that picture.'))}};
  const copy=t=>{try{navigator.clipboard.writeText(t).then(()=>flash(tr('Copied')))}catch(e){}};
  const tips=[
    ['target',L3({en:'Explain an SAT math problem',ru:'Объясни задачу SAT по математике',uz:'SAT matematikadan masala tushuntir'}),L3({en:'Explain step by step how to solve: if 3x + 7 = 2x − 5, what is x? Then give me a similar problem to try.',ru:'Объясни по шагам, как решить: если 3x + 7 = 2x − 5, чему равен x? Потом дай похожую задачу.',uz:'Qadamma-qadam tushuntir: 3x + 7 = 2x − 5 bo‘lsa, x nechaga teng? Keyin menga shunga o‘xshash masala ber.'})],
    ['calendar',L3({en:'Make me a 4-week IELTS plan',ru:'Составь план IELTS на 4 недели',uz:'4 haftalik IELTS reja tuz'}),L3({en:'I have 4 weeks before IELTS and my target is 7.0. Make me a week-by-week study plan with daily tasks.',ru:'До IELTS 4 недели, цель 7.0. Составь план по неделям с задачами на каждый день.',uz:'IELTS ga 4 hafta qoldi, maqsadim 7.0. Har kunlik vazifalari bilan haftama-hafta reja tuzib ber.'})],
    ['book',L3({en:'Check my essay',ru:'Проверь моё эссе',uz:'Esseimni tekshir'}),L3({en:'I will paste my essay. Tell me its strongest and weakest parts and how to improve the weakest one:\n\n',ru:'Сейчас вставлю эссе. Скажи, что в нём сильное, что слабое и как улучшить слабое место:\n\n',uz:'Esseimni tashlayman. Eng kuchli va eng zaif joylarini va zaif joyini qanday yaxshilashni ayt:\n\n'}),true],
    ['cap',L3({en:'Find scholarships for me',ru:'Подбери стипендии',uz:'Menga grant topib ber'}),L3({en:'Which full scholarships for bachelor’s degrees can students from Uzbekistan apply to? Group them by country and say what each needs.',ru:'На какие полные стипендии на бакалавриат могут подать студенты из Узбекистана? Сгруппируй по странам и напиши требования.',uz:'O‘zbekistonlik talabalar bakalavriat uchun qaysi to‘liq grantlarga topshira oladi? Davlatlar bo‘yicha guruhlab, har biri nimani talab qilishini yoz.'})],
  ];
  const head=<div className="flex flex-wrap items-end justify-between gap-3 mb-6"><div><h1 className="font-display text-3xl sm:text-4xl flex items-center gap-3"><span className="w-11 h-11 rounded-2xl grid place-items-center bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-600/25"><I n="sparkle" c="w-6 h-6"/></span>{tr('AI assistant')}</h1><p className="text-slate-500 mt-2">{tr('Ask about SAT, IELTS, essays, universities and scholarships. It answers in your language.')}</p></div>
    <div className="flex items-center gap-2">{left!=null&&<span className="text-xs font-medium px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 tabular-nums" title={tr('Questions left today')}>{tr('Today')}: {left>AI_LIMIT?'∞':left+'/'+AI_LIMIT}</span>}{chats.length>0&&<button onClick={()=>setHistOpen(true)} className={ghost+' !py-2'} aria-label={tr('History')}><I n="clock" c="w-4 h-4"/><span className="hidden sm:inline">{tr('History')}</span></button>}{msgs.length>0&&<button onClick={newChat} className={ghost+' !py-2'}><I n="plus" c="w-4 h-4"/>{tr('New chat')}</button>}</div></div>;
  if(api===undefined)return <div>{head}<p className="text-slate-500 py-10 text-center">…</p></div>;
  if(api===null)return <div>{head}<div className={`${card} hover:translate-y-0 p-8 text-center max-w-lg mx-auto`}><span className="w-14 h-14 mx-auto rounded-2xl grid place-items-center bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"><I n="sparkle" c="w-7 h-7"/></span><h3 className="font-display text-xl mt-4">{tr('The AI assistant works on the live site')}</h3><p className="text-sm text-slate-500 mt-2">{tr('This preview keeps everything in your browser, so it cannot reach the assistant. Open Studymatch online and sign in to use it.')}</p></div></div>;
  return <div>{head}
    {histOpen&&createPortal(<div className="fixed inset-0 z-[70] flex justify-end"><div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" onClick={()=>setHistOpen(false)}/>
      <aside className="relative w-[min(22rem,100vw)] h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col sheet-in" role="dialog" aria-label={tr('History')}>
        <div className="flex items-center justify-between gap-2 p-4 border-b border-slate-200 dark:border-white/10"><h3 className="font-semibold flex items-center gap-2"><I n="clock" c="w-4 h-4"/>{tr('History')}</h3><button onClick={()=>setHistOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Close')}><I n="x" c="w-4 h-4"/></button></div>
        <div className="p-3"><button onClick={newChat} className={prim+' w-full !py-2'}><I n="plus" c="w-4 h-4"/>{tr('New chat')}</button></div>
        <div className="flex-1 overflow-y-auto px-2 pb-4">{chats.map(c=><div key={c.id} className={`group flex items-center gap-1 rounded-xl ${c.id===cid?'bg-violet-50 dark:bg-violet-500/10':'hover:bg-slate-100 dark:hover:bg-white/5'}`}><button onClick={()=>openChat(c)} className="flex-1 min-w-0 text-left px-3 py-2.5"><p className="text-sm font-medium truncate">{c.title||tr('New chat')}</p><p className="text-[11px] text-slate-500 mt-0.5">{new Date(c.ts).toLocaleDateString()} · {Math.ceil((c.msgs||[]).length/2)} {tr('questions')}</p></button><button onClick={()=>delChat(c)} className="p-2 mr-1 rounded-lg text-slate-400 hover:text-rose-600 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 transition" aria-label={tr('Delete')} title={tr('Delete')}><I n="trash" c="w-4 h-4"/></button></div>)}</div>
      </aside></div>,document.body)}
    <div className={`${card} hover:translate-y-0 overflow-hidden flex flex-col h-[calc(100dvh-14rem)] md:h-[68vh] min-h-[440px]`}>
      <div ref={box} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {!msgs.length&&<div className="h-full flex flex-col items-center justify-center text-center py-6"><p className="font-display text-xl">{L3({en:`Hi${me.name?', '+me.name.split(' ')[0]:''}! What are we studying today?`,ru:`Привет${me.name?', '+me.name.split(' ')[0]:''}! Что изучаем сегодня?`,uz:`Salom${me.name?', '+me.name.split(' ')[0]:''}! Bugun nima o‘rganamiz?`})}</p><p className="text-sm text-slate-500 mt-1">{tr('Pick one to start, or write your own question.')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 w-full max-w-2xl">{tips.map(([ic,t,q,edit])=><button key={t} onClick={()=>{if(edit){setTxt(q);setTimeout(()=>{const el=ta.current;if(el){el.focus();el.style.height='auto';el.style.height=Math.min(160,el.scrollHeight)+'px'}},0)}else ask(q)}} className="flex items-center gap-3 text-left rounded-2xl border border-slate-200 dark:border-white/10 hover:border-violet-400 dark:hover:border-violet-500/60 hover:bg-violet-50/50 dark:hover:bg-violet-500/5 px-4 py-3 transition"><span className="w-9 h-9 rounded-xl grid place-items-center bg-slate-100 dark:bg-white/10 text-violet-600 dark:text-violet-300 shrink-0"><I n={ic} c="w-[18px] h-[18px]"/></span><span className="text-sm font-medium">{t}</span></button>)}</div></div>}
        {msgs.map((m,i)=>m.role==='user'?<div key={i} className="flex justify-end"><div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-md bg-violet-600 text-white px-4 py-2.5 text-sm">{m.imgUrl&&<img src={m.imgUrl} alt="" className="rounded-xl max-h-56 mb-2"/>}{m.img&&!m.imgUrl&&<p className="text-xs opacity-75 mb-1">📷 {tr('Photo')}</p>}<p className="whitespace-pre-wrap break-words">{m.text}</p></div></div>
          :<div key={i} className="flex gap-3 group"><span className="w-8 h-8 rounded-xl grid place-items-center bg-gradient-to-br from-violet-500 to-indigo-600 text-white shrink-0 mt-0.5"><I n="sparkle" c="w-4 h-4"/></span><div className="min-w-0 flex-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {m.text?<Md text={m.text}/>:<span className="inline-flex gap-1 py-2">{[0,1,2].map(d=><i key={d} className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/30 animate-pulse" style={{animationDelay:`${d*150}ms`}}/>)}</span>}
            {m.live&&m.text&&<span className="inline-block w-2 h-4 align-middle bg-violet-500 animate-pulse ml-0.5"/>}
            {!m.live&&m.text&&<button onClick={()=>copy(m.text)} className="mt-1.5 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-violet-600 sm:opacity-0 group-hover:opacity-100 transition"><I n="copy" c="w-3.5 h-3.5"/>{tr('Copy')}</button>}
          </div></div>)}
        {err&&<div className="flex items-start gap-3 rounded-2xl bg-amber-50 dark:bg-amber-400/10 text-amber-900 dark:text-amber-100 px-4 py-3 text-sm"><I n="bulb" c="w-5 h-5 shrink-0 mt-0.5"/><div className="flex-1">{errText(err)}{err==='sign_in'&&goProfile&&<button onClick={goProfile} className="block mt-2 font-semibold underline">{tr('Sign in')}</button>}</div></div>}
      </div>
      <div className="border-t border-slate-200 dark:border-white/10 p-2.5 sm:p-3">
        {img&&<div className="relative inline-block mb-2 ml-1"><img src={img.url} alt="" className="h-20 rounded-xl border border-slate-200 dark:border-white/10"/><button onClick={()=>setImg(null)} aria-label={tr('Remove')} className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 grid place-items-center shadow"><I n="x" c="w-3.5 h-3.5"/></button></div>}
        <div className="flex items-end gap-2">
          <div className="flex-1 min-w-0 flex items-end gap-0.5 rounded-[22px] border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[.04] p-1 focus-within:border-violet-400 dark:focus-within:border-violet-500/60 focus-within:bg-white dark:focus-within:bg-white/[.06] focus-within:ring-4 focus-within:ring-violet-500/10 transition">
            <label className="w-9 h-9 rounded-full grid place-items-center shrink-0 text-slate-500 hover:text-violet-600 hover:bg-violet-100/70 dark:hover:bg-white/10 cursor-pointer transition" title={tr('Add a photo of the task')} aria-label={tr('Add a photo of the task')}><I n="image" c="w-5 h-5" sw={1.75}/><input type="file" accept="image/*" className="hidden" onChange={e=>{pickImg(e.target.files[0]);e.target.value=''}}/></label>
            <textarea ref={ta} rows="1" value={txt} disabled={busy} placeholder={busy?tr('Thinking…'):tr('Ask anything about your studies…')} className="flex-1 min-w-0 bg-transparent resize-none outline-none py-2 px-1.5 max-h-40 text-base sm:text-sm leading-5 placeholder:text-slate-400"
              onChange={e=>{setTxt(e.target.value);const el=e.target;el.style.height='auto';el.style.height=Math.min(160,el.scrollHeight)+'px'}}
              onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();ask()}}}
              onPaste={e=>{const f=[...(e.clipboardData&&e.clipboardData.files||[])].find(isImg);if(f){e.preventDefault();pickImg(f)}}}/>
          </div>
          {busy?<button onClick={()=>ctl.current&&ctl.current.abort()} aria-label={tr('Stop')} title={tr('Stop')} className="w-11 h-11 rounded-full grid place-items-center shrink-0 bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition active:scale-90"><I n="stop" c="w-4 h-4"/></button>
          :<button onClick={()=>ask()} disabled={!txt.trim()&&!img} aria-label={tr('Send')} title={tr('Send')} className="w-11 h-11 rounded-full grid place-items-center shrink-0 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/25 transition active:scale-90 disabled:opacity-40 disabled:shadow-none"><I n="send" c="w-5 h-5 -ml-0.5" sw={1.9}/></button>}
        </div>
        <p className="text-[11px] text-slate-400 mt-1.5 px-2">{tr('AI can make mistakes. Check important facts like deadlines on official websites.')}</p>
      </div>
    </div>
  </div>;
}

const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']},
  ...(import.meta.env.VITE_TURN_URL?[{urls:String(import.meta.env.VITE_TURN_URL).split(',').map(x=>x.trim()),username:import.meta.env.VITE_TURN_USER||'',credential:import.meta.env.VITE_TURN_PASS||''}]:[])];
const canShare=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia);
function CallLayer({rt,myId,meName,cmd,flash}){
  const [st,setSt]=useState(null),[mic,setMic]=useState(true),[cam,setCam]=useState(true),[sec,setSec]=useState(0);
  const [blocked,setBlocked]=useState(false),[share,setShare]=useState(false),[peerShare,setPeerShare]=useState(false),scr=useRef(null),ra=useRef(null),rs=useRef(null),pc=useRef(null),local=useRef(null),pend=useRef([]),stRef=useRef(null),lv=useRef(null),rv=useRef(null),tm=useRef(),to=useRef(),h=useRef();
  stRef.current=st;
  const sig=(peer,m)=>rt&&rt.send('u:'+peer,{...m,from:myId,name:meName}).catch(()=>{});
  const cleanup=()=>{clearInterval(tm.current);clearTimeout(to.current);try{pc.current&&pc.current.close()}catch(e){}pc.current=null;if(local.current){local.current.getTracks().forEach(t=>t.stop());local.current=null}if(scr.current){scr.current.getTracks().forEach(t=>t.stop());scr.current=null}setShare(false);setPeerShare(false);pend.current=[];rs.current=null;if(ra.current)ra.current.srcObject=null;setBlocked(false);setSt(null);setSec(0);setMic(true);setCam(true)};
  const media=async v=>{const au={deviceId:SETV.mic?{ideal:SETV.mic}:undefined,echoCancellation:true,noiseSuppression:SETV.ns,autoGainControl:true};local.current=await navigator.mediaDevices.getUserMedia({audio:au,video:v?{deviceId:SETV.cam?{ideal:SETV.cam}:undefined,width:{ideal:1280},height:{ideal:720}}:false});return local.current};
  const missed=s=>{const t=tr('Missed call')+' · '+s.name;flash(t);if(SETV.nCall&&!quietNow()&&(document.hidden||!document.hasFocus()))notify('Studymatch',t,{tag:'missed'})};
  const mkpc=(peer,caller)=>{const p=new RTCPeerConnection({iceServers:ICE});local.current.getTracks().forEach(t=>p.addTrack(t,local.current));
    // A video slot even in voice calls, so either side can share the screen later without renegotiating.
    if(caller&&!local.current.getVideoTracks().length)p.addTransceiver('video',{direction:'sendrecv'});
    p.onicecandidate=e=>{if(e.candidate)sig(peer,{t:'ice',c:e.candidate})};
    p.ontrack=e=>{const ms=rs.current||(rs.current=new MediaStream());ms.addTrack(e.track);if(rv.current)rv.current.srcObject=ms;if(ra.current){ra.current.srcObject=ms;const pl=ra.current.play();if(pl&&pl.catch)pl.catch(()=>setBlocked(true))}};
    p.onconnectionstatechange=()=>{if(p.connectionState==='connected'){setSt(s=>s&&{...s,status:'active'});if(ra.current&&ra.current.srcObject){const pl=ra.current.play();if(pl&&pl.catch)pl.catch(()=>setBlocked(true))}clearTimeout(to.current);clearInterval(tm.current);const t0=Date.now();tm.current=setInterval(()=>setSec(Math.round((Date.now()-t0)/1000)),1000)}else if(p.connectionState==='failed'){flash(tr('Call failed. Your network may block direct calls.'));cleanup()}};
    pc.current=p;return p};
  const start=async(peer,v)=>{
    if(!rt)return flash(tr('Calls need the online version of Studymatch.'));
    if(stRef.current)return;
    if(!window.RTCPeerConnection||!navigator.mediaDevices)return flash(tr('Calls are not supported in this browser.'));
    try{await media(v)}catch(e){return flash(tr('Camera or microphone is not available.'))}
    setSt({status:'calling',peer,name:pname(peer),video:v});sig(peer,{t:'invite',video:v});
    to.current=setTimeout(()=>{sig(peer,{t:'end'});flash(tr('No answer'));cleanup()},45000)};
  const accept=async()=>{const s=stRef.current;try{await media(s.video)}catch(e){sig(s.peer,{t:'decline'});flash(tr('Camera or microphone is not available.'));return cleanup()}clearTimeout(to.current);mkpc(s.peer);setSt({...s,status:'connecting'});sig(s.peer,{t:'accept'})};
  const vSender=()=>{const p=pc.current;if(!p)return null;const t=p.getTransceivers().find(t=>(t.sender.track&&t.sender.track.kind==='video')||(t.receiver.track&&t.receiver.track.kind==='video'));return t?t.sender:null};
  const stopShare=async()=>{const s=stRef.current,cam_=local.current&&local.current.getVideoTracks()[0];const snd=vSender();try{snd&&await snd.replaceTrack(cam_||null)}catch(e){}
    if(scr.current){scr.current.getTracks().forEach(t=>t.stop());scr.current=null}setShare(false);if(lv.current)lv.current.srcObject=local.current;if(s)sig(s.peer,{t:'screen',on:false})};
  const startShare=async()=>{const s=stRef.current;if(!s||!pc.current)return;
    let st_;try{st_=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:15},audio:false})}catch(e){return}
    const tr_=st_.getVideoTracks()[0];const snd=vSender();if(!snd){st_.getTracks().forEach(t=>t.stop());return flash(tr('Screen sharing is not available in this call.'))}
    try{tr_.contentHint='detail'}catch(e){}await snd.replaceTrack(tr_);scr.current=st_;setShare(true);if(lv.current)lv.current.srcObject=st_;sig(s.peer,{t:'screen',on:true});tr_.onended=()=>stopShare()};
  const hang=()=>{const s=stRef.current;if(s)sig(s.peer,{t:s.status==='ringing'?'decline':'end'});cleanup()};
  h.current=async m=>{const s=stRef.current;
    if(m.t==='invite'){if(s){sig(m.from,{t:'busy'});return}setSt({status:'ringing',peer:m.from,name:pname(m.from)!==tr('Someone')?pname(m.from):(m.name||tr('Someone')),video:!!m.video});to.current=setTimeout(()=>{const s2=stRef.current;if(s2&&s2.status==='ringing')missed(s2);cleanup()},45000);return}
    if(!s||m.from!==s.peer)return;
    try{
      if(m.t==='accept'){clearTimeout(to.current);const p=mkpc(s.peer,true);const o=await p.createOffer();await p.setLocalDescription(o);sig(s.peer,{t:'offer',sdp:o});setSt({...s,status:'connecting'})}
      else if(m.t==='offer'&&pc.current){await pc.current.setRemoteDescription(m.sdp);pc.current.getTransceivers().forEach(t=>{if(t.receiver.track&&t.receiver.track.kind==='video'&&t.direction==='recvonly')t.direction='sendrecv'});for(const c of pend.current)await pc.current.addIceCandidate(c);pend.current=[];const a=await pc.current.createAnswer();await pc.current.setLocalDescription(a);sig(s.peer,{t:'answer',sdp:a})}
      else if(m.t==='answer'&&pc.current){await pc.current.setRemoteDescription(m.sdp);for(const c of pend.current)await pc.current.addIceCandidate(c);pend.current=[]}
      else if(m.t==='ice'){if(pc.current&&pc.current.remoteDescription)await pc.current.addIceCandidate(m.c);else pend.current.push(m.c)}
      else if(m.t==='screen'){setPeerShare(!!m.on)}
      else if(['decline','busy','end'].includes(m.t)){if(m.t==='end'&&s.status==='ringing'){missed(s);return cleanup()}flash(m.t==='busy'?tr('Line is busy'):m.t==='decline'?tr('Call declined'):tr('Call ended'));cleanup()}
    }catch(e){cleanup()}};
  useEffect(()=>{if(!rt||!myId||myId==='local')return;return rt.subscribe('u:'+myId,m=>h.current(m))},[rt,myId]);
  useEffect(()=>{if(cmd)start(cmd.peer,cmd.video)},[cmd]);
  // Ringtone, vibration and a system notification while a call is ringing; a soft ringback tone while calling out.
  useEffect(()=>{const ss=st&&st.status;
    if(ss==='ringing'){const q=quietNow();let off=()=>{},vi=0;if(SETV.sndCall&&!q)off=SND.ring();if(!q){vibe([500,300,500]);vi=setInterval(()=>vibe([500,300,500]),2600)}
      if(SETV.nCall&&!q&&(document.hidden||!document.hasFocus()))notify(st.name,st.video?tr('Incoming video call'):tr('Incoming voice call'),{tag:'call',sticky:true});
      return()=>{off();clearInterval(vi);try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}unnotify('call')}}
    if(ss==='calling'&&SETV.sndCall)return SND.back()},[st&&st.status]);
  useEffect(()=>()=>cleanup(),[]);
  useEffect(()=>{if(lv.current&&local.current)lv.current.srcObject=local.current},[st&&st.status]);
  if(!st)return null;
  const fmt=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
  const label=st.status==='ringing'?tr('Incoming call'):st.status==='calling'?tr('Calling…'):st.status==='connecting'?tr('Connecting…'):fmt(sec);
  const showV=(st.video||peerShare)&&st.status==='active';
  const peerP=PEOPLE.find(p=>p.id===st.peer),waiting=st.status==='ringing'||st.status==='calling';
  const toggleMic=()=>{local.current&&local.current.getAudioTracks().forEach(t=>t.enabled=!mic);setMic(!mic)};
  const toggleCam=()=>{local.current&&local.current.getVideoTracks().forEach(t=>t.enabled=!cam);setCam(!cam)};
  const ctl=(on,ic,icOff,label,onClick)=><div className="flex flex-col items-center gap-1.5 w-16"><button onClick={onClick} aria-label={label} title={label} aria-pressed={!on} className={`w-14 h-14 rounded-full grid place-items-center transition active:scale-90 ${on?'bg-white/10 hover:bg-white/20 text-white':'bg-white text-slate-900 hover:bg-white/90'}`}><I n={on?ic:icOff} c="w-6 h-6" sw={1.75}/></button><span className="text-[11px] text-white/70 text-center leading-tight">{label}</span></div>;
  const big=(cls,ic,label,onClick,anim)=><div className="flex flex-col items-center gap-2"><button onClick={onClick} aria-label={label} title={label} className={`relative w-16 h-16 rounded-full grid place-items-center text-white transition active:scale-90 shadow-lg ${cls}`}>{anim&&<span className="absolute inset-0 rounded-full bg-emerald-400/60 animate-ping"/>}<I n={ic} c="relative w-7 h-7" sw={1.75}/></button><span className="text-xs text-white/80">{label}</span></div>;
  return <div className="fixed inset-0 z-[70] bg-slate-950 text-white flex flex-col overflow-hidden">
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,.38),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(42,67,232,.22),transparent_55%)]"/>
    <audio ref={ra} autoPlay playsInline/><video ref={rv} autoPlay playsInline muted className={showV?`absolute inset-0 w-full h-full ${peerShare?'object-contain bg-black':'object-cover'}`:'hidden'}/>
    {peerShare&&st.status==='active'&&<div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur text-xs font-medium flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/>{st.name} · {tr('is sharing the screen')}</div>}
    <div className={`relative flex-1 grid place-items-center text-center p-6 ${showV?'opacity-0 pointer-events-none':''}`}><div>
      <div className="relative w-32 h-32 mx-auto grid place-items-center">{waiting&&<><span className="absolute inset-0 rounded-full bg-violet-500/25 animate-ping"/><span className="absolute -inset-4 rounded-full border border-white/10"/><span className="absolute -inset-9 rounded-full border border-white/5"/></>}
        <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-white/10 bg-violet-600 grid place-items-center text-4xl font-semibold">{peerP&&peerP.photo?<img src={peerP.photo} alt="" className="w-full h-full object-cover"/>:ini(st.name)}</div></div>
      <h3 className="font-display text-3xl mt-8">{st.name}</h3><p className="text-white/70 mt-2 tabular-nums">{label}</p>
      {st.video&&st.status!=='active'&&<p className="text-xs text-white/50 mt-1">{tr('Video call')}</p>}
      {st.status==='active'&&!mic&&<p className="inline-flex items-center gap-1.5 text-xs text-amber-200 bg-amber-400/10 rounded-full px-3 py-1 mt-3"><I n="micOff" c="w-3.5 h-3.5"/>{tr('Your microphone is off')}</p>}
    </div></div>
    {(st.video||share)&&<video ref={lv} autoPlay playsInline muted className={`absolute right-4 top-4 z-10 w-28 sm:w-48 rounded-2xl border border-white/20 bg-slate-900 shadow-2xl ${share?'':'-scale-x-100'}`}/>}
    {share&&<div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-red-600 text-xs font-semibold flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-white animate-pulse"/>{tr('You are sharing your screen')}</div>}
    <div className="relative px-4 pt-4 flex justify-center" style={{paddingBottom:'calc(2rem + env(safe-area-inset-bottom,0px))'}}>
      {st.status==='ringing'?<div className="flex justify-center gap-20">{big('bg-red-600 hover:bg-red-500','phoneDown',tr('Decline'),hang)}{big('bg-emerald-500 hover:bg-emerald-400',st.video?'video':'phone',tr('Accept'),accept,true)}</div>
      :<div className="flex items-start gap-2 sm:gap-3 rounded-[28px] bg-white/[.06] border border-white/10 backdrop-blur-xl px-3 sm:px-5 pt-3 pb-2">
        {st.status!=='calling'&&ctl(mic,'mic','micOff',mic?tr('Mute'):tr('Unmute'),toggleMic)}
        {st.status!=='calling'&&st.video&&ctl(cam,'video','videoOff',cam?tr('Camera off'):tr('Camera on'),toggleCam)}
        {st.status==='active'&&canShare()&&ctl(!share,'screen','screen',share?tr('Stop sharing'):tr('Share screen'),()=>share?stopShare():startShare())}
        <div className="flex flex-col items-center gap-1.5 w-16"><button onClick={hang} className="w-14 h-14 rounded-full grid place-items-center bg-red-600 hover:bg-red-500 text-white transition active:scale-90 shadow-lg shadow-red-900/40" title={st.status==='calling'?tr('Cancel'):tr('End call')} aria-label={st.status==='calling'?tr('Cancel'):tr('End call')}><I n="phoneDown" c="w-6 h-6" sw={1.75}/></button><span className="text-[11px] text-white/70 text-center leading-tight">{st.status==='calling'?tr('Cancel'):tr('End call')}</span></div>
      </div>}
      {blocked&&<button onClick={()=>{const pl=ra.current&&ra.current.play();if(pl&&pl.then)pl.then(()=>setBlocked(false)).catch(()=>{})}} className={`${btn} bg-white text-slate-900 absolute -top-6`}>{tr('Tap to enable sound')}</button>}
    </div></div>;
}

function Practice({tests}){
  const [kind,setKind]=useState('SAT'),[run,setRun]=useState(null),[ans,setAns]=useState({}),[done,setDone]=useState(false),[left,setLeft]=useState(0);
  const list=[...SAMPLE_TESTS,...tests].filter(t=>t.kind===kind);
  const start=t=>{setRun(t);setAns({});setDone(false);setLeft((t.mins||0)*60);window.scrollTo(0,0)};
  useEffect(()=>{if(!run||done||!run.mins)return;const id=setInterval(()=>setLeft(x=>{if(x<=1){setDone(true);return 0}return x-1}),1000);return()=>clearInterval(id)},[run,done]);
  useEffect(()=>{if(run&&done)recordAnswers(run.questions.map((q,i)=>[q,ans[i]]),run.title,run.passage)},[done]);
  const fmt=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
  if(run){const n=run.questions.length,score=run.questions.filter((q,i)=>ans[i]===q.ans).length;
    return <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-5"><button className={ghost+' !py-2'} onClick={()=>setRun(null)}>← {tr('Back to tests')}</button>{run.mins>0&&!done&&<span className="font-semibold tabular-nums">{tr('Time left')}: {fmt(left)}</span>}</div>
      <h2 className="text-2xl mb-4">{run.title}</h2>
      {done&&<div className={`${card} p-5 mb-6`}><p className="text-sm text-slate-500">{tr('Your score')}</p><p className="font-display text-4xl">{score}/{n} <span className="text-lg text-slate-500">({Math.round(score/n*100)}%)</span></p></div>}
      {run.passage&&<div className={`${card} p-5 mb-6 whitespace-pre-line text-sm leading-relaxed`}>{run.passage}</div>}
      <div className="space-y-5">{run.questions.map((q,i)=><div key={i} className={`${card} p-5`}>
        <p className="font-medium mb-3">{i+1}. {q.q}</p>
        <div className="space-y-2">{q.opts.map((o,j)=>{const picked=ans[i]===j,right=q.ans===j;
          const cls=done?(right?'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10':picked?'border-red-400 bg-red-50 dark:bg-red-500/10':'border-slate-200 dark:border-white/10'):(picked?'border-violet-600 bg-violet-50 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5');
          return <label key={j} className={`flex gap-3 items-start rounded-xl border p-3 text-sm cursor-pointer ${cls}`}><input type="radio" className="mt-1 accent-violet-600" name={'q'+i} checked={picked} disabled={done} onChange={()=>setAns({...ans,[i]:j})}/><span><b className="mr-1">{'ABCD'[j]}.</b>{o}</span></label>})}</div>
        {done&&ans[i]!==q.ans&&<p className="text-xs text-slate-500 mt-3">{tr('Correct answer')}: {'ABCD'[q.ans]}. {q.opts[q.ans]}</p>}
      </div>)}</div>
      {!done?<button className={prim+' mt-6'} onClick={()=>setDone(true)}>{tr('Finish and see score')}</button>:<button className={ghost+' mt-6'} onClick={()=>start(run)}>{tr('Try again')}</button>}
    </div>}
  return <div>
    <Head t="Practice tests" s="Short sets you can take right here. Answers are checked instantly."/>
    <div className="mb-6 up"><Tabs v={kind} set={setKind} opts={[['SAT','SAT'],['IELTS','IELTS']]}/></div>
    {!list.length&&<p className="text-slate-500 py-10 text-center">{tr('No tests here yet.')}</p>}
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{list.map((t,i)=><div key={t.id} className={`${card} p-5 flex flex-col up`} style={{animationDelay:`${i*40}ms`}}>
      <Chip>{t.kind}</Chip><h3 className="font-semibold mt-3 leading-snug">{t.title}</h3><p className="text-xs text-slate-500 mt-1">{t.questions.length} {tr('questions')}{t.mins?` · ${t.mins} ${tr('min')}`:''}</p>
      <button className={prim+' mt-auto !py-2 w-full mt-4'} onClick={()=>start(t)}>{tr('Start test')}</button></div>)}</div>
  </div>;
}

function parseTest(raw){
  const lines=raw.replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean);
  const qs=[],pass=[],key={};let cur=null,keyMode=false;
  for(const l of lines){
    if(/^(answer key|answers)\s*:?\s*$/i.test(l)){keyMode=true;continue}
    if(keyMode){for(const m of l.matchAll(/(\d{1,3})\s*[.):\-]?\s*\(?([A-D])\b/g))key[+m[1]]='ABCD'.indexOf(m[2]);continue}
    let m;
    if((m=l.match(/^(\d{1,3})[.)]\s+(.*)/))){cur={n:+m[1],q:m[2],opts:[],ans:-1};qs.push(cur);continue}
    if(cur&&(m=l.match(/^answer\s*[:\-]\s*\(?([A-D])/i))){cur.ans='ABCD'.indexOf(m[1].toUpperCase());continue}
    if(cur&&(m=l.match(/^\(?([A-D])[.)]\s*(.*)/))){cur.opts.push(m[2]);continue}
    if(cur){if(cur.opts.length)cur.opts[cur.opts.length-1]+=' '+l;else cur.q+=' '+l}else pass.push(l);
  }
  qs.forEach(q=>{if(key[q.n]!=null)q.ans=key[q.n]});
  return {passage:pass.join('\n'),questions:qs.filter(q=>q.opts.length>=2).map(({q,opts,ans})=>({q,opts,ans}))};
}
async function pdfText(file){
  const pdfjs=await import('pdfjs-dist');
  const w=await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc=w.default;
  const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
  let out='';
  for(let p=1;p<=doc.numPages;p++){const pg=await doc.getPage(p),c=await pg.getTextContent();let y=null,line='';
    for(const it of c.items){const yy=Math.round(it.transform[5]);if(y!==null&&Math.abs(yy-y)>3){out+=line.trim()+'\n';line=''}y=yy;line+=it.str+' '}
    out+=line.trim()+'\n'}
  return out;
}

function TestBuilder({db,onDone}){
  const [f,setF]=useState({kind:'IELTS',title:'',mins:20,passage:''}),[raw,setRaw]=useState(''),[qs,setQs]=useState([]),[busy,setBusy]=useState(false),[note,setNote]=useState('');
  const run=txt=>{const r=parseTest(txt);setQs(r.questions);setF(v=>({...v,passage:r.passage}));setNote(r.questions.length?`Found ${r.questions.length} questions. Check each one, set the correct answer, then publish.`:'No questions found. Questions must be numbered (1. 2. 3.) with options A. B. C. D.')};
  const onPdf=async e=>{const file=e.target.files[0];if(!file)return;setBusy(true);setNote('Reading PDF…');try{const t=await pdfText(file);setRaw(t);if(!f.title)setF(v=>({...v,title:file.name.replace(/\.pdf$/i,'')}));run(t);if(!t.trim())setNote('No text found. Scanned PDFs (images) cannot be read automatically.')}catch(x){setNote('Could not read this PDF: '+(x.message||x))}setBusy(false);e.target.value=''};
  const setQ=(i,p)=>setQs(qs.map((q,k)=>k===i?{...q,...p}:q));
  const publish=async()=>{setBusy(true);try{await db.collection('tests').add({kind:f.kind,title:f.title,mins:+f.mins||0,passage:f.passage,questions:qs.filter(q=>q.q.trim()&&q.opts.length>=2&&q.ans>=0),ts:Date.now()});onDone()}catch(x){setNote('Could not publish: '+(x.message||x))}setBusy(false)};
  const valid=f.title.trim()&&qs.some(q=>q.ans>=0);
  return <div className="space-y-4">
    <div className="grid sm:grid-cols-3 gap-3"><select className={inp} value={f.kind} onChange={e=>setF({...f,kind:e.target.value})}><option>IELTS</option><option>SAT</option></select><input className={inp} placeholder="Test title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/><input type="number" className={inp} placeholder="Minutes (0 = no timer)" value={f.mins} onChange={e=>setF({...f,mins:e.target.value})}/></div>
    <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-white/15 p-5 text-sm"><label className="cursor-pointer underline">Upload a PDF<input type="file" accept="application/pdf" className="hidden" onChange={onPdf}/></label> or paste the text below. Format: numbered questions (1. 2. …), options A. B. C. D., and either “Answer: B” after a question or an “Answer Key” list at the end.<p className="text-xs text-slate-500 mt-2">Only upload material you created or have the right to share.</p></div>
    <textarea rows="8" className={inp+' font-mono text-xs'} placeholder="Paste test text here" value={raw} onChange={e=>setRaw(e.target.value)}/>
    <div className="flex gap-2 items-center"><button className={ghost} onClick={()=>run(raw)} disabled={!raw.trim()}>Parse text</button>{note&&<span className="text-xs text-slate-500">{note}</span>}</div>
    {f.passage&&<textarea rows="5" className={inp+' text-sm'} value={f.passage} onChange={e=>setF({...f,passage:e.target.value})} placeholder="Passage (optional)"/>}
    {qs.map((q,i)=><div key={i} className={`${card} p-4 space-y-2`}><div className="flex gap-2"><textarea rows="2" className={inp+' text-sm'} value={q.q} onChange={e=>setQ(i,{q:e.target.value})}/><button className="text-slate-400 hover:text-red-500" onClick={()=>setQs(qs.filter((_,k)=>k!==i))}><I n="trash" c="w-4 h-4"/></button></div>
      {q.opts.map((o,j)=><div key={j} className="flex items-center gap-2"><b className="w-5 text-sm">{'ABCD'[j]}</b><input className={inp+' !py-1.5 text-sm'} value={o} onChange={e=>setQ(i,{opts:q.opts.map((x,k)=>k===j?e.target.value:x)})}/></div>)}
      <label className="text-xs text-slate-500">Correct answer <select className={inp+' !w-auto inline-block ml-2 !py-1'} value={q.ans} onChange={e=>setQ(i,{ans:+e.target.value})}><option value="-1">— choose —</option>{q.opts.map((_,j)=><option key={j} value={j}>{'ABCD'[j]}</option>)}</select></label></div>)}
    <button className={prim} disabled={!valid||busy} onClick={publish}>{busy?'Working…':'Publish test'}</button>
  </div>;
}

const ARow=({children,onDel})=><div className="flex items-center gap-3 py-2.5 border-b border-slate-200 dark:border-white/10 text-sm"><div className="min-w-0 flex-1">{children}</div>{onDel}</div>;
const AdminShell=({children,ok,onExit,out})=><div className="min-h-screen max-w-4xl mx-auto px-4 py-8"><div className="flex items-center justify-between mb-6"><h1 className="text-2xl">Studymatch admin</h1><div className="flex gap-2"><button className={ghost+' !py-2'} onClick={()=>{location.hash='';onExit()}}>← Back to site</button>{ok&&<button className={ghost+' !py-2'} onClick={out}>Sign out</button>}</div></div>{children}</div>;
function Admin({db,people,mats,ess,tests,uinfo,onExit}){
  const [ok,setOk]=useState(null),[em,setEm]=useState(''),[pw,setPw]=useState(''),[err,setErr]=useState(''),[sec,setSec]=useState('members'),[bans,setBans]=useState([]),[uni,setUni]=useState(INST[0].slug),[form,setForm]=useState({}),[saved,setSaved]=useState(''),[building,setBuilding]=useState(false),[bulk,setBulk]=useState(''),[bulkMsg,setBulkMsg]=useState('');
  const api=useRef(null);
  useEffect(()=>{(async()=>{try{api.current=await smApi.use('admin');setOk(api.current?await api.current.isAdmin():false)}catch(e){setOk(false)}})()},[]);
  useEffect(()=>{if(ok&&sec==='members')api.current.bans().then(setBans).catch(()=>{})},[ok,sec]);
  useEffect(()=>{setForm(uinfo[uni]||{});setSaved('')},[uni,uinfo]);
  const login=async()=>{setErr('');try{await api.current.signIn(em,pw);location.reload()}catch(e){setErr(e.message||'Sign-in failed')}};
  const out=async()=>{try{await api.current.signOut()}catch(e){}location.hash='';location.reload()};
  const del=async(col,id)=>{if(!confirm('Delete this?'))return;try{await db.collection(col).doc(id).delete()}catch(e){alert('Failed: '+(e.message||e))}};
  const ban=async p=>{if(!confirm(`Ban ${p.name} and remove everything they posted?`))return;try{await api.current.ban(p.id);api.current.bans().then(setBans)}catch(e){alert('Failed: '+(e.message||e))}};
  const unban=async id=>{try{await api.current.unban(id);api.current.bans().then(setBans)}catch(e){alert('Failed: '+(e.message||e))}};
  const bulkImport=async()=>{let n=0;const bad=[];for(const line of bulk.split('\n')){const p=line.split('|').map(x=>x.trim());if(p.length<2||!p[0])continue;const k=p[0].toLowerCase();const u=INST.find(i=>i.n.toLowerCase()===k)||INST.find(i=>i.n.toLowerCase().includes(k));if(!u){bad.push(p[0]);continue}const [,ielts,toefl,sat,gpa,deadline,scholarship,how,url]=p;try{await db.collection('uni_info').doc(u.slug).set({ielts:ielts||'',toefl:toefl||'',sat:sat||'',gpa:gpa||'',deadline:deadline||'',scholarship:scholarship||'',how:how||'',url:url||''});n++}catch(e){bad.push(p[0])}}setBulkMsg(`Imported ${n}.`+(bad.length?' Not found or failed: '+bad.join('; '):''))};
  const saveUni=async()=>{try{await db.collection('uni_info').doc(uni).set(form);setSaved('Saved')}catch(e){setSaved('Failed: '+(e.message||e))}};
  if(ok===null)return <AdminShell ok={ok} onExit={onExit} out={out}><p className="text-slate-500">Loading…</p></AdminShell>;
  if(!ok)return <AdminShell ok={ok} onExit={onExit} out={out}><div className={`${card} p-6 max-w-sm`}><h2 className="text-xl mb-4">Admin sign-in</h2>
    {!api.current?<p className="text-sm text-slate-500">Admin works only with the online version (Supabase).</p>:<div className="space-y-3"><input className={inp} type="email" placeholder="Email" value={em} onChange={e=>setEm(e.target.value)}/><input className={inp} type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==='Enter'&&login()}/>{err&&<p className="text-xs text-red-500">{err}</p>}<button className={prim+' w-full'} onClick={login}>Sign in</button><p className="text-xs text-slate-500">Only accounts listed as admins can use this page.</p></div>}</div></AdminShell>;
  const U=INST.find(i=>i.slug===uni)||INST[0];
  const fld=(k,l,ph)=><label className="block text-sm font-medium">{l}<input className={inp+' mt-1.5'} placeholder={ph} value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>;
  return <AdminShell ok={ok} onExit={onExit} out={out}>
    <div className="mb-6"><Tabs v={sec} set={setSec} opts={[['members','Members'],['materials','Files'],['essays','Essays'],['tests','Tests'],['unis','Universities']]}/></div>
    {sec==='members'&&<div><p className="text-sm text-slate-500 mb-3">{people.length} members. “Delete” removes the profile only. “Ban” removes everything the person posted and blocks new posts.</p>
      {people.map(p=><ARow key={p.id} onDel={<div className="flex gap-2"><button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>del('members',p.id)}>Delete</button><button className="rounded-xl px-3 py-1.5 text-xs font-semibold bg-red-600 text-white" onClick={()=>ban(p)}>Ban</button></div>}><b>{p.name}</b> <span className="text-slate-500">· {p.major} · {p.inst} · {p.age}</span><div className="text-[10px] text-slate-400">{p.id}</div></ARow>)}
      {bans.length>0&&<><h3 className="font-semibold mt-6 mb-2">Banned</h3>{bans.map(b=><ARow key={b.user_id} onDel={<button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>unban(b.user_id)}>Unban</button>}><span className="text-xs">{b.user_id}</span></ARow>)}</>}</div>}
    {sec==='materials'&&<div>{!mats.length&&<p className="text-slate-500">No files.</p>}{mats.map(m=><ARow key={m.id} onDel={<button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>del('materials',m.id)}>Delete</button>}><b>{m.t}</b> <span className="text-slate-500">· {m.k} · {m.s} · by {m.a}</span></ARow>)}</div>}
    {sec==='essays'&&<div>{!ess.length&&<p className="text-slate-500">No essays.</p>}{ess.map(m=><ARow key={m.id} onDel={<button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>del('essays',m.id)}>Delete</button>}><b>{m.t}</b> <span className="text-slate-500">· {m.sec} · by {m.a}</span></ARow>)}</div>}
    {sec==='tests'&&<div>{building?<><button className={ghost+' !py-2 mb-4'} onClick={()=>setBuilding(false)}>← Back</button><TestBuilder db={db} onDone={()=>setBuilding(false)}/></>:<><button className={prim+' mb-4'} onClick={()=>setBuilding(true)}><I n="plus" c="w-4 h-4"/>New test (PDF or text)</button>
      {!tests.length&&<p className="text-slate-500">No custom tests yet.</p>}{tests.map(t=><ARow key={t.id} onDel={<button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>del('tests',t.id)}>Delete</button>}><b>{t.title}</b> <span className="text-slate-500">· {t.kind} · {t.questions.length} questions</span></ARow>)}</>}</div>}
    {sec==='unis'&&<div className="space-y-4"><select className={inp} value={uni} onChange={e=>setUni(e.target.value)}>{INST.map(i=><option key={i.slug} value={i.slug}>#{i.r} {i.n}</option>)}</select>
      <p className="text-sm text-slate-500">Details shown to students for <b>{U.n}</b>. Leave a field empty to show a dash.</p>
      <div className="grid sm:grid-cols-2 gap-3">{fld('ielts','IELTS','e.g. 7.0 overall, no band below 6.5')}{fld('toefl','TOEFL','e.g. 100')}{fld('sat','SAT / ACT','e.g. SAT required, middle 50%: 1500–1570')}{fld('gpa','GPA','e.g. 3.9+ / top of class')}{fld('deadline','Application deadline','e.g. 1 Jan (Regular)')}{fld('url','Official admissions link','https://…')}</div>
      <label className="block text-sm font-medium">Scholarships<textarea rows="3" className={inp+' mt-1.5'} value={form.scholarship||''} onChange={e=>setForm({...form,scholarship:e.target.value})}/></label>
      <label className="block text-sm font-medium">How to apply<textarea rows="4" className={inp+' mt-1.5'} value={form.how||''} onChange={e=>setForm({...form,how:e.target.value})}/></label>
      <div className="flex items-center gap-3"><button className={prim} onClick={saveUni}>Save</button>{saved&&<span className="text-sm text-slate-500">{saved}</span>}</div>
      <div className="pt-6 border-t border-slate-200 dark:border-white/10"><h3 className="font-semibold mb-1">Bulk import</h3><p className="text-xs text-slate-500 mb-2">One university per line, fields separated by | in this order: name | IELTS | TOEFL | SAT/ACT | GPA | deadline | scholarship | how to apply | link. The name must match the list (part of the name is enough).</p><textarea rows="6" className={inp+' font-mono text-xs'} value={bulk} onChange={e=>setBulk(e.target.value)} placeholder="Harvard University | no minimum | 100 | SAT or ACT | top of class | 1 Jan | need-based aid | apply via Common App | https://..."/><div className="flex items-center gap-3 mt-2"><button className={ghost} onClick={bulkImport} disabled={!bulk.trim()}>Import</button>{bulkMsg&&<span className="text-xs text-slate-500">{bulkMsg}</span>}</div></div></div>}
  </AdminShell>;
}

function AuthCard({api}){
  const [mode,setMode]=useState('signup'),[em,setEm]=useState(''),[pw,setPw]=useState(''),[msg,setMsg]=useState(''),[err,setErr]=useState(''),[busy,setBusy]=useState(false);
  const [prov,setProv]=useState(null);useEffect(()=>{let on=true;api.providers&&api.providers().then(x=>on&&setProv(x));return()=>{on=false}},[]);
  const google=true; // always offer Google; if it is off in Supabase the sign-in shows that error
  const run=async f=>{setErr('');setMsg('');setBusy(true);try{await f()}catch(e){setErr((e&&e.message)||String(e))}setBusy(false)};
  const submit=()=>{if(!em.trim()||!pw)return setErr(tr('Please enter email and password.'));if(pw.length<6)return setErr(tr('Use at least 6 characters.'));
    run(async()=>{if(mode==='signup'){const r=await api.signUp(em.trim(),pw);if(r.needsConfirm)setMsg(tr('Check your email to confirm your account, then sign in.'));else location.reload()}else{await api.signIn(em.trim(),pw);location.reload()}})};
  const magic=()=>{if(!em.trim())return setErr(tr('Please enter your email.'));run(async()=>{await api.magic(em.trim());setMsg(tr('Check your email for the link.'))})};
  return <div className={`${card} p-7 max-w-md mx-auto up`}>
    <h2 className="text-2xl">{mode==='signup'?tr('Create your account'):tr('Welcome back')}</h2>
    <p className="text-sm text-slate-500 mt-1">{mode==='signup'?tr('Create an account to make your profile, chat and book sessions.'):tr('Sign in to open your profile.')}</p>
    {google&&<><button disabled={busy} onClick={()=>run(()=>api.google())} className={`${btn} w-full mt-6 border border-slate-300 dark:border-white/20 bg-white dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 !py-3`}>
      <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
      {tr('Continue with Google')}</button>
    <div className="flex items-center gap-3 my-5 text-xs text-slate-400"><span className="flex-1 h-px bg-slate-200 dark:bg-white/10"/>{tr('or')}<span className="flex-1 h-px bg-slate-200 dark:bg-white/10"/></div></>}
    <div className={`space-y-3 ${google?'':'mt-6'}`}><input className={inp} type="email" placeholder={tr('Email')} value={em} onChange={e=>setEm(e.target.value)}/><input className={inp} type="password" placeholder={tr('Password')} value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()}/></div>
    {err&&<p className="text-xs text-red-500 mt-3">{err}</p>}{msg&&<p className="text-xs text-emerald-600 dark:text-emerald-400 mt-3">{msg}</p>}
    <button disabled={busy} onClick={submit} className={prim+' w-full mt-4 !py-3'}>{mode==='signup'?tr('Create account'):tr('Sign in')}</button>
    <button disabled={busy} onClick={magic} className="w-full mt-3 text-sm text-violet-600 dark:text-violet-300 hover:underline">{tr('Email me a sign-in link')}</button>
    <p className="text-sm text-slate-500 text-center mt-6">{mode==='signup'?<>{tr('Have an account?')} <button className="font-semibold text-violet-600 dark:text-violet-300 hover:underline" onClick={()=>{setMode('signin');setErr('');setMsg('')}}>{tr('Sign in')}</button></>:<>{tr('New here?')} <button className="font-semibold text-violet-600 dark:text-violet-300 hover:underline" onClick={()=>{setMode('signup');setErr('');setMsg('')}}>{tr('Create account')}</button></>}</p>
  </div>;
}

const Mark=()=><span className="font-display text-xl tracking-tight">Study<span className="text-violet-600">match</span></span>;
const LangSwitch=({lang,set})=><div className="flex text-xs font-semibold border border-slate-200 dark:border-white/15 rounded-lg overflow-hidden">{['en','ru','uz'].map(l=><button key={l} onClick={()=>set(l)} className={`px-2.5 py-1.5 uppercase transition ${lang===l?'bg-slate-900 text-white dark:bg-white dark:text-slate-900':'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10'}`}>{l}</button>)}</div>;

function Landing({onEnter,onAdmin,dark,setDark,lang,setLang,signed}){
  const F=[['People','Filter by major, age, school and skills. Send a request, then chat or call inside the site.'],['Universities','The QS World University Rankings 2027 top 100, with country, city and a link to each QS profile.'],['Schools with scholarships','Schools that have offered scholarships to Uzbek students, and how to apply.'],['Exams','Find your study match for exam preparation or building a startup. Guides, practice tests, scholarships and files students share.'],['Calendar','Deadlines and study sessions with friends in one place.'],['Essays','Read essays with reviews, or post your own.'],['Dashboard','Your week at a glance: focus time, streak, level, upcoming sessions and your best matches.'],['Focus timer','A built-in Pomodoro timer. Every focus minute earns XP and keeps your streak alive.'],['Match score','See how well each student fits you, based on major, skills, goals and age.']];
  const Q=[['Who is it for?','Students in schools and universities who want a study partner, a co-founder, or just clearer information about studying abroad.'],['How do I join?','Open the invite link, make a profile, and you show up for other members.'],['Is the university data official?','Ranks and names come from the QS World University Rankings 2027. Each university links to its own QS page for details.']];
  const go=t=>()=>{window.scrollTo(0,0);onEnter(t)};
  return <div className="min-h-screen">
    <header className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between"><Mark/><div className="flex items-center gap-2"><LangSwitch lang={lang} set={setLang}/><button onClick={()=>setDark(!dark)} className="p-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Toggle theme')}><I n={dark?'sun':'moon'} c="w-4 h-4"/></button></div></header>
    <section className="max-w-5xl mx-auto px-5 pt-14 sm:pt-24 pb-16 border-b border-slate-200 dark:border-white/10">
      <h1 className="text-4xl sm:text-6xl leading-[1.05] max-w-3xl">{tr('Your next study buddy or co-founder is right here.')}</h1>
      <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">{tr('Find your study match for exam preparation or building a startup. Studymatch is where students in Uzbekistan and beyond find study partners and co-founders, prepare for exams, and compare universities and scholarships without ten tabs open.')}</p>
      <div className="mt-8 flex flex-wrap gap-3">{!signed&&<button onClick={go('profile')} className={prim+' !px-6 !py-3'}>{tr('Create a profile')}</button>}<button onClick={go('dashboard')} className={(signed?prim:ghost)+' !px-6 !py-3'}><I n="grid" c="w-4 h-4"/>{tr('Open dashboard')}</button><button onClick={go('discover')} className={ghost+' !px-6 !py-3'}>{tr('Look around')}</button></div>
    </section>
    <section className="max-w-5xl mx-auto px-5 py-16 border-b border-slate-200 dark:border-white/10"><h2 className="text-3xl mb-10">{tr('What is inside')}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">{F.map(([t,d],i)=><div key={t} className="flex gap-4"><span className="font-display text-violet-600 text-xl w-6">{i+1}</span><div><h3 className="font-semibold flex items-center gap-2">{tr(t)}{i>5&&<span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-violet-600 text-white">{tr('New')}</span>}</h3><p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{tr(d)}</p></div></div>)}</div></section>
    <section className="max-w-5xl mx-auto px-5 py-16 border-b border-slate-200 dark:border-white/10 grid md:grid-cols-[1fr_2fr] gap-8"><h2 className="text-3xl">{tr('Why it exists')}</h2><p className="text-slate-600 dark:text-slate-300 text-lg">{tr('Information about studying abroad is scattered across channels, PDFs and chat threads. Studymatch puts the useful parts in one place, in Uzbek, Russian and English.')}</p></section>
    <section className="max-w-5xl mx-auto px-5 py-16"><h2 className="text-3xl mb-8">{tr('Questions')}</h2><div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">{Q.map(([q,a])=><details key={q} className="py-4 group"><summary className="cursor-pointer list-none flex justify-between font-medium">{tr(q)}<span className="text-violet-600 group-open:rotate-45 transition-transform"><I n="plus" c="w-4 h-4"/></span></summary><p className="text-sm text-slate-600 dark:text-slate-300 mt-3 max-w-2xl">{tr(a)}</p></details>)}</div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4"><p className="text-xs text-slate-500">Studymatch · {tr('University ranks')}: QS World University Rankings 2027</p>{!signed&&<button onClick={go('profile')} className={prim}>{tr('Create a profile')}</button>}</div><div className="text-center mt-10"><button onClick={onAdmin} className="text-[10px] text-slate-400/50 hover:text-slate-500">admin</button></div></section>
  </div>;
}

// ================= New in Studymatch+: dashboard, focus timer, XP & badges, match score, command palette =================
Object.assign(P,{
  grid:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  play:'<path d="m6 3 14 9-14 9V3z"/>',
  pause:'<rect width="4" height="16" x="6" y="4" rx="1"/><rect width="4" height="16" x="14" y="4" rx="1"/>',
  reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  cmd:'<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
  moonS:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sunrise:'<path d="M12 2v8M4.9 10.9l1.4 1.4M2 18h2M20 18h2M17.7 12.3l1.4-1.4M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/>',
});

const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const UZM=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],UZW=['yakshanba','dushanba','seshanba','chorshanba','payshanba','juma','shanba'],UZWS=['Ya','Du','Se','Ch','Pa','Ju','Sh'];
const fd=(d,o)=>{if(LANG!=='uz')return new Intl.DateTimeFormat(LOC[LANG],o).format(d);const parts=[];if(o.weekday)parts.push(o.weekday==='short'?UZWS[d.getDay()]:UZW[d.getDay()]+',');if(o.day)parts.push(d.getDate()+(o.month?'-':''));if(o.month)parts.push(UZM[d.getMonth()]);if(o.year)parts.push(d.getFullYear());return parts.join(' ').replace('- ','-').replace(/^./,c=>c.toUpperCase())};
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};

// ---- match score: how well another student fits you (0–99) ----
const skillSet=s=>new Set((Array.isArray(s)?s:String(s||'').split(',')).map(x=>x.trim().toLowerCase()).filter(Boolean));
const words=w=>new Set(String(w||'').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>3));
function matchScore(me,p){
  if(!me||!p)return 0;let s=30;
  if((me.major||'').trim()&&me.major.trim()===p.major)s+=25;
  const a=skillSet(me.skills),b=skillSet(p.skills);let c=0;a.forEach(x=>b.has(x)&&c++);s+=Math.min(20,c*8);
  if(me.mode==='both'||p.mode==='both'||me.mode===p.mode)s+=8;
  s+=Math.max(0,8-Math.abs((+me.age||18)-(+p.age||18))*2);
  const g1=words(me.goal),g2=words(p.goal);let g=0;g1.forEach(x=>g2.has(x)&&g++);s+=Math.min(9,g*3);
  if(me.type&&me.type===p.type)s+=3;
  if((me.target||'').trim()&&(p.target||'').toLowerCase()===me.target.trim().toLowerCase())s+=5;
  return Math.min(99,Math.round(s));
}
const MatchPill=({v,c=''})=>{const col=v>=75?'text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15':v>=55?'text-violet-600 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/15':'text-slate-500 bg-slate-100 dark:bg-white/10';
  return <span title={tr('Match score')} className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold tabular-nums ${col} ${c}`}><I n="zap" c="w-3 h-3"/>{v}%</span>};

// ---- focus log (kept in this browser) ----
const focusSubs=new Set();
const getFocus=()=>{const a=lsGet('sm-focus',[]);return Array.isArray(a)?a:[]};
const addFocus=(min,label)=>{const a=getFocus();a.push({ts:Date.now(),min,label:label||''});lsSet('sm-focus',a.slice(-3000));focusSubs.forEach(f=>f())};
function useFocus(){const [v,setV]=useState(getFocus);useEffect(()=>{const f=()=>setV(getFocus());focusSubs.add(f);const st=e=>{if(e.key==='sm-focus')f()};addEventListener('storage',st);return()=>{focusSubs.delete(f);removeEventListener('storage',st)}},[]);return v}
const dayKey=ts=>iso(new Date(ts));
const minutesByDay=focus=>{const m={};focus.forEach(x=>{const k=dayKey(x.ts);m[k]=(m[k]||0)+x.min});return m};

// ---- XP, level, streak, badges ----
function useProgress({joined,friends,all,myId,sess,deadlines,focus}){
  const sentMsgs=all.filter(m=>m.from===myId);
  const focusMin=focus.reduce((a,x)=>a+(+x.min||0),0);
  const doneDl=deadlines.filter(d=>d.done).length;
  const accSess=sess.filter(s=>s.status==='accepted').length;
  const xp=(joined?100:0)+friends.size*50+sentMsgs.length*2+focusMin*2+doneDl*30+accSess*40;
  const level=Math.floor(Math.sqrt(xp/100))+1,lo=(level-1)**2*100,hi=level**2*100;
  const days=new Set([...focus.map(x=>dayKey(x.ts)),...sentMsgs.map(m=>dayKey(m.ts))]);
  let streak=0;const d=new Date();if(!days.has(iso(d)))d.setDate(d.getDate()-1);
  while(days.has(iso(d))){streak++;d.setDate(d.getDate()-1)}
  const hours=focus.map(x=>new Date(x.ts).getHours());
  const B=[
    ['first','user','First step','Create your profile',joined],
    ['friend','users','First connection','Connect with one student',friends.size>=1],
    ['net','users','Networker','Have 5 connections',friends.size>=5],
    ['focus','clock','In the zone','Finish one focus session',focus.length>=1],
    ['deep','target','Deep work','Focus for 300 minutes in total',focusMin>=300],
    ['s3','flame','On fire','Keep a 3-day streak',streak>=3],
    ['s7','flame','Unstoppable','Keep a 7-day streak',streak>=7],
    ['plan','check','Planner','Complete 3 deadlines',doneDl>=3],
    ['chat','msg','Conversation starter','Send 50 messages',sentMsgs.length>=50],
    ['owl','moonS','Night owl','Finish a focus session after 22:00',hours.some(h=>h>=22)],
    ['bird','sunrise','Early bird','Finish a focus session before 7:00',hours.some(h=>h<7)],
    ['team','calendar','Study buddy','Have a confirmed session with a friend',accSess>=1],
    ['mock','trophy','Test taker','Finish a mock test',getMocks().length>=1],
    ['words','book','Word master','Learn all 30 SAT words',(lsGet('sm-words',[])||[]).length>=30],
  ].map(([id,ic,t,dsc,ok])=>({id,ic,t,dsc,ok:!!ok}));
  return {xp,level,pct:Math.round((xp-lo)/(hi-lo)*100),toNext:hi-xp,streak,focusMin,badges:B,sentMsgs:sentMsgs.length,doneDl};
}

// ---- confetti (one purposeful celebration) ----
function confetti(){if(reduced())return;const c=document.createElement('canvas');c.className='fixed inset-0 pointer-events-none z-[70]';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d');
  const cols=['#2a43e8','#6182ff','#f59e0b','#10b981','#ef4444','#ec4899'];const ps=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*12-4,s:Math.random()*6+4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.random()*cols.length|0]}));
  let t=0;const f=()=>{t++;x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-t/110);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});t<110?requestAnimationFrame(f):c.remove()};f()}
function beep(){try{const A=new (window.AudioContext||window.webkitAudioContext)();[0,.18,.36].forEach((d,i)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=[660,880,990][i];o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.0001,A.currentTime+d);g.gain.exponentialRampToValueAtTime(.2,A.currentTime+d+.02);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+d+.25);o.start(A.currentTime+d);o.stop(A.currentTime+d+.3)})}catch(e){}}

// ---- focus timer: floating pomodoro that survives reloads ----
const PRESETS=[[25,5],[50,10],[15,3]];
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function FocusTimer({open,setOpen,flash,hide}){
  const [st,setSt]=useState(()=>lsGet('sm-timer',{work:25,brk:5,phase:'work',end:0,left:25*60,label:''}));
  const [now,setNow]=useState(Date.now());
  const save=v=>{setSt(v);lsSet('sm-timer',v)};
  const running=st.end>0;
  const left=running?Math.max(0,Math.round((st.end-now)/1000)):st.left;
  const total=(st.phase==='work'?st.work:st.brk)*60;
  useEffect(()=>{if(!running)return;const t=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t)},[running]);
  useEffect(()=>{if(running&&left<=0){beep();
      if(st.phase==='work'){addFocus(st.work,st.label);srvCall(x=>x.focus(st.work));confetti();const m=`${tr('Focus session done')} · +${st.work*2} XP`;flash(m);try{if(document.hidden&&Notification.permission==='granted')new Notification('Studymatch',{body:m})}catch(e){}
        save({...st,phase:'break',end:0,left:st.brk*60})}
      else{flash(tr('Break is over. Ready for the next round?'));save({...st,phase:'work',end:0,left:st.work*60})}}},[left,running]);
  useEffect(()=>{const base='Studymatch';document.title=running?`${fmt(left)} · ${st.phase==='work'?tr('Focus'):tr('Break')}`:base;return()=>{document.title=base}},[left,running,st.phase]);
  const start=()=>{if(st.phase==='work'&&left===st.work*60)srvCall(x=>x.start('focus',''));save({...st,end:Date.now()+left*1000})};
  const pause=()=>save({...st,end:0,left});
  const reset=()=>save({...st,end:0,phase:'work',left:st.work*60});
  const preset=(w,b)=>save({...st,work:w,brk:b,phase:'work',end:0,left:w*60});
  const R=26,C=2*Math.PI*R,prog=total?1-left/total:0;
  return <>
    <button onClick={()=>setOpen(!open)} aria-label={tr('Focus timer')} className={`${hide?'max-lg:hidden ':''}fixed right-4 bottom-24 lg:bottom-6 z-40 flex items-center gap-2 rounded-full shadow-xl border transition-all active:scale-95 ${running?'bg-violet-600 text-white border-violet-600 pl-2 pr-4 py-2':'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/15 p-3 hover:border-violet-400'}`}>
      {running?<><svg viewBox="0 0 60 60" className="w-8 h-8 -rotate-90"><circle cx="30" cy="30" r={R} fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="6"/><circle cx="30" cy="30" r={R} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-prog)}/></svg><b className="tabular-nums text-sm">{fmt(left)}</b></>:<I n="clock" c="w-5 h-5 text-violet-600"/>}
    </button>
    {open&&<div className="pop fixed right-4 bottom-40 lg:bottom-24 z-50 w-[19rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-2xl p-5">
      <div className="flex items-center justify-between"><b className="font-display">{tr('Focus timer')}</b><button onClick={()=>setOpen(false)} className="p-1 text-slate-400"><I n="x" c="w-4 h-4"/></button></div>
      <div className="relative w-44 h-44 mx-auto my-4"><svg viewBox="0 0 60 60" className="w-full h-full -rotate-90"><circle cx="30" cy="30" r={R} fill="none" className="stroke-slate-100 dark:stroke-white/10" strokeWidth="3.5"/><circle cx="30" cy="30" r={R} fill="none" className={st.phase==='work'?'stroke-violet-600':'stroke-emerald-500'} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-prog)} style={{transition:'stroke-dashoffset .5s linear'}}/></svg>
        <div className="absolute inset-0 grid place-items-center text-center"><div><div className="font-display text-4xl tabular-nums">{fmt(left)}</div><div className={`text-xs font-semibold mt-1 ${st.phase==='work'?'text-violet-600 dark:text-violet-300':'text-emerald-600 dark:text-emerald-300'}`}>{st.phase==='work'?tr('Focus'):tr('Break')}</div></div></div></div>
      <input className={inp+' mb-3'} placeholder={tr('What are you working on?')} value={st.label} onChange={e=>save({...st,label:e.target.value})}/>
      <div className="grid grid-cols-3 gap-1.5 mb-3">{PRESETS.map(([w,b])=><button key={w} onClick={()=>preset(w,b)} disabled={running} className={`rounded-lg py-1.5 text-xs font-semibold border transition disabled:opacity-40 ${st.work===w?'border-violet-600 text-violet-600 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/10':'border-slate-200 dark:border-white/10 text-slate-500'}`}>{w}/{b}</button>)}</div>
      <div className="flex gap-2">{running?<button className={prim+' flex-1'} onClick={pause}><I n="pause" c="w-4 h-4"/>{tr('Pause')}</button>:<button className={prim+' flex-1'} onClick={start}><I n="play" c="w-4 h-4"/>{left<total?tr('Resume'):tr('Start')}</button>}<button className={ghost} onClick={reset} aria-label={tr('Reset')}><I n="reset" c="w-4 h-4"/></button></div>
      <p className="text-[11px] text-slate-500 mt-3">{tr('Each focus minute gives 2 XP. Sessions are saved in this browser.')}</p>
    </div>}
  </>;
}

// ---- small pieces for the dashboard ----
const Kpi=({ic,label,v,sub,onClick,tone='violet'})=><button onClick={onClick} className={`${card} p-4 text-left up group`}><div className="flex items-center justify-between"><span className="text-xs font-medium text-slate-500">{tr(label)}</span><span className={`w-8 h-8 rounded-lg grid place-items-center ${tone==='orange'?'bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300':tone==='green'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300':'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300'}`}><I n={ic} c="w-4 h-4"/></span></div><div className="font-display text-3xl mt-2 tabular-nums">{v}</div><div className="text-xs text-slate-500 mt-0.5 truncate">{sub}</div></button>;

function Constellation({me,friends,onInvite}){
  const fl=PEOPLE.filter(p=>friends.has(p.id)).slice(0,8);
  const W=260,c=W/2;const pos=fl.map((p,i)=>{const ring=i<4?78:112,a=(i/(i<4?Math.min(4,fl.length):Math.max(1,fl.length-4)))*2*Math.PI+(i<4?-.6:.2);return {p,x:c+ring*Math.cos(a),y:c+ring*Math.sin(a)}});
  return <div className="relative w-full max-w-[260px] aspect-square mx-auto">
    <svg viewBox={`0 0 ${W} ${W}`} className="absolute inset-0 w-full h-full">
      <circle cx={c} cy={c} r="78" fill="none" className="stroke-violet-200 dark:stroke-violet-500/25" strokeDasharray="3 5"/><circle cx={c} cy={c} r="112" fill="none" className="stroke-violet-100 dark:stroke-violet-500/15" strokeDasharray="3 6"/>
      {pos.map(({p,x,y})=><line key={p.id} x1={c} y1={c} x2={x} y2={y} className="stroke-violet-300 dark:stroke-violet-400/40" strokeWidth="1.2"/>)}
    </svg>
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{left:'50%',top:'50%'}}><Av p={{name:me.name||'You',hue:265,photo:me.photo}} s="w-16 h-16 ring-4 ring-white dark:ring-slate-900 text-lg"/></div>
    {pos.map(({p,x,y},i)=><div key={p.id} title={p.name} className="absolute -translate-x-1/2 -translate-y-1/2 orbit" style={{left:`${x/W*100}%`,top:`${y/W*100}%`,animationDelay:`${i*.4}s`}}><Av p={p} s="w-10 h-10 ring-2 ring-white dark:ring-slate-900 text-xs"/></div>)}
    {!fl.length&&[0,1,2,3].map(i=>{const a=i*Math.PI/2-.6,x=c+78*Math.cos(a),y=c+78*Math.sin(a);return <button key={i} onClick={onInvite} className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-500/40 text-violet-500 grid place-items-center hover:bg-violet-50 dark:hover:bg-violet-500/10" style={{left:`${x/W*100}%`,top:`${y/W*100}%`}} aria-label={tr('Invite')}><I n="plus" c="w-4 h-4"/></button>})}
  </div>;
}

function Heatmap({byDay}){
  const weeks=17,today=new Date();const start=new Date(today);start.setDate(start.getDate()-((today.getDay()+6)%7)-(weeks-1)*7);
  const cols=Array.from({length:weeks},(_,w)=>Array.from({length:7},(_,d)=>{const x=new Date(start);x.setDate(start.getDate()+w*7+d);return x}));
  const lvl=m=>!m?'bg-slate-100 dark:bg-white/5':m<25?'bg-violet-200 dark:bg-violet-900':m<60?'bg-violet-400 dark:bg-violet-700':m<120?'bg-violet-600 dark:bg-violet-500':'bg-violet-800 dark:bg-violet-300';
  return <div className="overflow-x-auto"><div className="flex gap-[3px] w-max">{cols.map((c,i)=><div key={i} className="flex flex-col gap-[3px]">{c.map(d=>{const k=iso(d),m=byDay[k]||0,fut=d>today;return <span key={k} title={`${k}: ${m} ${tr('min')}`} className={`w-3 h-3 rounded-[3px] ${fut?'opacity-0':lvl(m)}`}/>})}</div>)}</div>
    <div className="flex items-center gap-1 mt-2 text-[11px] text-slate-500">{tr('Less')}{['bg-slate-100 dark:bg-white/5','bg-violet-200 dark:bg-violet-900','bg-violet-400 dark:bg-violet-700','bg-violet-600 dark:bg-violet-500','bg-violet-800 dark:bg-violet-300'].map(x=><span key={x} className={`w-3 h-3 rounded-[3px] ${x}`}/>)}{tr('More')}</div></div>;
}

const EXAMS=['IELTS','SAT','TOEFL','DTM','Duolingo English Test','GMAT','GRE','CEFR'];
function ExamCountdown(){
  const [ex,setEx]=useState(()=>lsGet('sm-exam',null)),[edit,setEdit]=useState(false),[f,setF]=useState(()=>ex||{name:'IELTS',date:''});
  const days=ex&&ex.date?Math.ceil((new Date(ex.date+'T09:00')-Date.now())/864e5):null;
  if(!ex||edit)return <div className={`${card} p-5 up`}><h3 className="font-semibold flex items-center gap-2"><I n="target" c="w-4 h-4 text-violet-600"/>{tr('Exam countdown')}</h3><p className="text-sm text-slate-500 mt-1 mb-3">{tr('Pick your next exam and see how many days are left.')}</p>
    <div className="space-y-2"><input list="sm-exams" className={inp} value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="IELTS"/><datalist id="sm-exams">{EXAMS.map(x=><option key={x} value={x}/>)}</datalist><input type="date" className={inp} value={f.date} onChange={e=>setF({...f,date:e.target.value})}/>
      <div className="flex gap-2"><button className={prim+' flex-1'} disabled={!f.name.trim()||!f.date} onClick={()=>{const v={name:f.name.trim(),date:f.date};lsSet('sm-exam',v);setEx(v);setEdit(false)}}>{tr('Save')}</button>{ex&&<button className={ghost} onClick={()=>setEdit(false)}>{tr('Cancel')}</button>}</div></div></div>;
  const weeks=Math.max(0,Math.floor(days/7));
  return <div className="rounded-2xl p-5 up bg-violet-600 text-white relative overflow-hidden"><svg className="absolute -right-8 -bottom-8 w-40 h-40 opacity-15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" dangerouslySetInnerHTML={{__html:P.target}}/>
    <div className="flex items-start justify-between relative"><div><p className="text-xs font-medium text-violet-100">{tr('Exam countdown')}</p><h3 className="font-display text-xl mt-0.5">{ex.name}</h3></div><button onClick={()=>{setF(ex);setEdit(true)}} className="text-xs underline text-violet-100">{tr('Change')}</button></div>
    <div className="relative mt-4 flex items-end gap-2"><span className="font-display text-6xl leading-none tabular-nums">{days<0?0:days}</span><span className="pb-1.5 text-violet-100">{tr('days left')}</span></div>
    <p className="relative text-xs text-violet-100 mt-2">{days<0?tr('This date has passed. Set your next exam.'):days===0?tr('It is today. You have got this!'):`≈ ${weeks} ${tr('weeks')} · ${fd(new Date(ex.date+'T12:00'),{day:'numeric',month:'long',year:'numeric'})}`}</p></div>;
}

const TIPS=[
  ['Study in 25-minute blocks with short breaks. Your brain remembers more when it gets rest.','Учитесь блоками по 25 минут с короткими перерывами. Мозг запоминает больше, когда отдыхает.','25 daqiqalik bloklarda, qisqa tanaffuslar bilan o‘qing. Dam olgan miya ko‘proq eslab qoladi.'],
  ['Explain a topic to a friend. If you can teach it, you know it.','Объясните тему другу. Если можете научить, значит, знаете.','Mavzuni do‘stingizga tushuntiring. O‘rgata olsangiz, demak bilasiz.'],
  ['Test yourself before you feel ready. Recall beats rereading.','Проверяйте себя раньше, чем почувствуете готовность. Вспоминание лучше перечитывания.','Tayyor bo‘lishingizni kutmay o‘zingizni sinang. Eslash qayta o‘qishdan samaraliroq.'],
  ['Write every deadline down today. Tomorrow you will thank yourself.','Запишите все дедлайны сегодня. Завтра скажете себе спасибо.','Barcha muddatlarni bugun yozib qo‘ying. Ertaga o‘zingizga rahmat aytasiz.'],
  ['Review new words after one day, three days and one week.','Повторяйте новые слова через день, три дня и неделю.','Yangi so‘zlarni bir kun, uch kun va bir haftadan keyin takrorlang.'],
  ['Put your phone in another room during a focus session.','Во время фокус-сессии оставьте телефон в другой комнате.','Fokus vaqtida telefoningizni boshqa xonada qoldiring.'],
  ['Sleep is part of studying. Memories settle while you rest.','Сон — часть учёбы. Память закрепляется, пока вы отдыхаете.','Uyqu ham o‘qishning bir qismi. Xotira dam olayotganda mustahkamlanadi.'],
  ['Start an essay with a messy draft. Editing is easier than a blank page.','Начинайте эссе с черновика. Редактировать проще, чем смотреть на пустой лист.','Esseni qoralamadan boshlang. Tahrirlash bo‘sh sahifadan osonroq.'],
];

function Dashboard({me,myId,joined,friends,all,sess,deadlines,received,connect,accept,openChat,setTab,invite,openTimer,seen}){
  const focus=useFocus();
  const pr=useProgress({joined,friends,all,myId,sess,deadlines,focus});
  const byDay=minutesByDay(focus);
  const today=iso(new Date());const h=new Date().getHours();
  const greet=h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return {k:iso(d),d,m:byDay[iso(d)]||0}});
  const weekMin=week.reduce((a,x)=>a+x.m,0),maxM=Math.max(30,...week.map(x=>x.m));
  const [goal,setGoal]=useState(()=>+lsGet('sm-goal',60)||60);
  const todayMin=byDay[today]||0,gp=Math.min(1,todayMin/goal);
  const unreadMsgs=all.filter(m=>m.to===myId&&m.ts>seen).length;
  const in7=iso(new Date(Date.now()+7*864e5));
  const up=[...sess.filter(s=>s.status!=='declined'&&s.date>=today).map(s=>({k:'s'+s.id,date:s.date,time:s.time,title:s.title,sub:`${tr('With')} ${pname(s.from===myId?s.to:s.from)}`,kind:'session',st:s.status})),
    ...deadlines.filter(d=>!d.done&&d.date>=today).map(d=>({k:'d'+d.id,date:d.date,time:'',title:d.title,sub:tr('Deadline'),kind:'deadline'}))].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const soon=up.filter(x=>x.date<=in7).length;
  const overdue=deadlines.filter(d=>!d.done&&d.date<today).length;
  const best=PEOPLE.filter(p=>p.id!==myId&&!friends.has(p.id)).map(p=>({p,s:matchScore(me,p)})).sort((a,b)=>b.s-a.s).slice(0,3);
  const tip=TIPS[Math.floor(Date.now()/864e5)%TIPS.length];
  const unlocked=pr.badges.filter(b=>b.ok).length;
  const prevLvl=useRef(null);useEffect(()=>{const k='sm-level';const old=+lsGet(k,0);if(old&&pr.level>old){confetti()}lsSet(k,pr.level);prevLvl.current=pr.level},[pr.level]);
  const rel=d=>{const n=Math.round((new Date(d+'T12:00')-new Date(today+'T12:00'))/864e5);return n===0?tr('Today'):n===1?tr('Tomorrow'):`${tr('in')} ${n} ${tr('days')}`};
  const R=34,C=2*Math.PI*R;
  return <div className="space-y-5">
    {/* hero */}
    <section className={`${card} hover:border-slate-200 dark:hover:border-white/10 p-6 sm:p-8 up grid md:grid-cols-[1fr_260px] gap-6 items-center overflow-hidden relative`}>
      <div aria-hidden className="absolute inset-0 dots opacity-60 pointer-events-none"/>
      <div className="relative">
        <p className="text-sm text-slate-500">{fd(new Date(),{weekday:'long',day:'numeric',month:'long'})}</p>
        <h1 className="text-3xl sm:text-4xl mt-1 leading-tight">{tr(greet)}{me.name?`, ${me.name.split(' ')[0]}`:''}</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-md">{overdue?`${overdue} ${tr('overdue deadlines need your attention.')}`:soon?`${soon} ${tr('things are coming up this week. You are on it.')}`:tr('A clear week ahead. A good time to start a focus session.')}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3"><span className="w-12 h-12 rounded-2xl bg-violet-600 text-white grid place-items-center font-display text-lg shadow-lg shadow-violet-600/30">{pr.level}</span><div className="w-44"><div className="flex justify-between text-xs"><b>{tr('Level')} {pr.level}</b><span className="text-slate-500 tabular-nums">{pr.xp} XP</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 mt-1.5 overflow-hidden"><div className="h-full rounded-full bg-violet-600 transition-all duration-700" style={{width:pr.pct+'%'}}/></div><p className="text-[11px] text-slate-500 mt-1">{pr.toNext} XP {tr('to next level')}</p></div></div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-300"><I n="flame" c={`w-5 h-5 ${pr.streak?'flicker':''}`}/><b className="tabular-nums">{pr.streak}</b><span className="text-xs">{tr('day streak')}</span></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2"><button className={prim} onClick={openTimer}><I n="play" c="w-4 h-4"/>{tr('Start focus')}</button><button className={ghost} onClick={()=>setTab('discover')}><I n="search" c="w-4 h-4"/>{tr('Find a partner')}</button><button className={ghost} onClick={()=>setTab('calendar')}><I n="calendar" c="w-4 h-4"/>{tr('Plan my week')}</button></div>
      </div>
      <div className="relative"><Constellation me={me} friends={friends} onInvite={invite}/><p className="text-center text-xs text-slate-500 mt-2">{friends.size?`${tr('Your study network')} · ${friends.size}`:tr('Your study network is waiting. Invite friends.')}</p></div>
    </section>

    {/* KPIs */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Kpi ic="users" label="Connections" v={friends.size} sub={received.size?`${received.size} ${tr('requests waiting')}`:`${PEOPLE.length} ${tr('students in the community')}`} onClick={()=>setTab('discover')}/>
      <Kpi ic="msg" label="New messages" v={unreadMsgs} sub={`${pr.sentMsgs} ${tr('sent in total')}`} onClick={()=>setTab('messages')}/>
      <Kpi ic="clock" label="Focus this week" v={<>{weekMin}<span className="text-base text-slate-400 font-sans font-medium"> {tr('min')}</span></>} sub={`${pr.focusMin} ${tr('min in total')}`} onClick={openTimer} tone="green"/>
      <Kpi ic="calendar" label="Next 7 days" v={soon} sub={overdue?`${overdue} ${tr('overdue')}`:tr('sessions and deadlines')} onClick={()=>setTab('calendar')} tone="orange"/>
    </div>

    <div className="grid lg:grid-cols-[1fr_340px] gap-5">
      {/* focus analytics */}
      <section className={`${card} p-5 up`}>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-semibold">{tr('Focus time')}</h3><p className="text-sm text-slate-500">{tr('Minutes of focus per day, last 7 days')}</p></div>
          <div className="flex items-center gap-3"><svg viewBox="0 0 80 80" className="w-16 h-16 -rotate-90"><circle cx="40" cy="40" r={R} fill="none" className="stroke-slate-100 dark:stroke-white/10" strokeWidth="8"/><circle cx="40" cy="40" r={R} fill="none" className="stroke-emerald-500" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-gp)} style={{transition:'stroke-dashoffset .7s ease'}}/></svg><div className="text-sm"><b className="tabular-nums">{todayMin}/{goal}</b> {tr('min')}<br/><span className="text-xs text-slate-500">{tr('Daily goal')}: </span><select value={goal} onChange={e=>{setGoal(+e.target.value);lsSet('sm-goal',+e.target.value)}} className="text-xs bg-transparent text-violet-600 font-semibold outline-none">{[30,60,90,120,180,240].map(x=><option key={x} value={x}>{x}</option>)}</select></div></div></div>
        <div className="mt-5 h-44 flex items-end gap-2 sm:gap-4">{week.map(x=><div key={x.k} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group"><span className="text-[11px] tabular-nums text-slate-500 opacity-0 group-hover:opacity-100 transition">{x.m}</span><div className={`w-full max-w-[44px] rounded-t-lg transition-all duration-700 ${x.k===today?'bg-violet-600':'bg-violet-200 dark:bg-violet-500/30'}`} style={{height:`${Math.max(4,x.m/maxM*100)}%`}}/><span className={`text-xs capitalize ${x.k===today?'font-bold text-violet-600 dark:text-violet-300':'text-slate-500'}`}>{fd(x.d,{weekday:'short'})}</span></div>)}</div>
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/5"><p className="text-sm font-medium mb-3">{tr('Activity, last 4 months')}</p><Heatmap byDay={byDay}/></div>
      </section>

      {/* next up */}
      <section className={`${card} p-5 up flex flex-col`}>
        <div className="flex items-center justify-between mb-3"><h3 className="font-semibold">{tr('Next up')}</h3><button className="text-xs text-violet-600 underline" onClick={()=>setTab('calendar')}>{tr('Calendar')}</button></div>
        {!up.length?<div className="flex-1 grid place-items-center text-center py-8"><div><span className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 dark:bg-white/5 grid place-items-center text-slate-400"><I n="calendar"/></span><p className="text-sm text-slate-500 mt-3 max-w-[14rem]">{tr('Nothing planned. Add a deadline or book a session with a friend.')}</p><button className={ghost+' mt-3 !py-2'} onClick={()=>setTab('calendar')}><I n="plus" c="w-4 h-4"/>{tr('Add deadline')}</button></div></div>
        :<ol className="relative border-l-2 border-slate-100 dark:border-white/10 ml-2 space-y-4">{up.slice(0,6).map(x=><li key={x.k} className="pl-4 relative"><span className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ring-4 ring-white dark:ring-slate-900 ${x.kind==='deadline'?'bg-orange-500':'bg-violet-600'}`}/><div className="flex justify-between gap-2 text-xs"><span className="font-semibold text-slate-500">{rel(x.date)}{x.time&&` · ${x.time}`}</span>{x.st==='pending'&&<span className="text-amber-600">{tr('Waiting for reply')}</span>}</div><p className="text-sm font-medium truncate">{x.title}</p><p className="text-xs text-slate-500 truncate">{x.sub}</p></li>)}</ol>}
      </section>
    </div>

    <div className="grid lg:grid-cols-[1fr_340px] gap-5">
      {/* best matches */}
      <section className={`${card} p-5 up`}>
        <div className="flex items-center justify-between mb-4"><div><h3 className="font-semibold">{tr('Best matches for you')}</h3><p className="text-sm text-slate-500">{tr('Based on your major, skills, goals and age.')}</p></div><button className="text-xs text-violet-600 underline shrink-0" onClick={()=>setTab('discover')}>{tr('See all')}</button></div>
        {!joined?<div className="rounded-xl bg-slate-50 dark:bg-white/5 p-5 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-3"><span>{tr('Create your profile to see who fits you best.')}</span><button className={prim+' !py-2'} onClick={()=>setTab('profile')}>{tr('Create profile')}</button></div>
        :!best.length?<div className="rounded-xl bg-slate-50 dark:bg-white/5 p-5 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-3"><span>{friends.size?tr('You are connected with everyone here. Invite more students.'):tr('No other students yet. Invite your classmates.')}</span><button className={prim+' !py-2'} onClick={invite}><I n="plus" c="w-4 h-4"/>{tr('Invite')}</button></div>
        :<div className="grid sm:grid-cols-3 gap-3">{best.map(({p,s})=><div key={p.id} className="rounded-xl border border-slate-200 dark:border-white/10 p-4 flex flex-col"><div className="flex items-center justify-between"><Av p={p} s="w-11 h-11"/><MatchPill v={s}/></div><b className="mt-3 truncate">{p.name}</b><span className="text-xs text-slate-500 truncate">{mj(p.major)}</span><div className="flex flex-wrap gap-1 mt-2 mb-3">{(p.skills||[]).slice(0,2).map(k=><Chip key={k}>{k}</Chip>)}</div>
          <div className="mt-auto">{received.has(p.id)?<button className={prim+' w-full !py-2'} onClick={()=>accept(received.get(p.id),'accepted')}>{tr('Accept')}</button>:<button className={prim+' w-full !py-2'} onClick={()=>connect(p.id)}><I n="plus" c="w-4 h-4"/>{tr('Connect')}</button>}</div></div>)}</div>}
      </section>
      <ExamCountdown/>
    </div>

    <div className="grid lg:grid-cols-[1fr_340px] gap-5">
      {/* badges */}
      <section className={`${card} p-5 up`}>
        <div className="flex items-center justify-between mb-4"><h3 className="font-semibold flex items-center gap-2"><I n="trophy" c="w-4 h-4 text-amber-500"/>{tr('Badges')}</h3><span className="text-xs text-slate-500 tabular-nums">{unlocked}/{pr.badges.length}</span></div>
        <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-7 gap-3">{pr.badges.map(b=><div key={b.id} title={tr(b.dsc)} className={`rounded-xl p-3 text-center border transition ${b.ok?'border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10':'border-slate-200 dark:border-white/10 opacity-50 grayscale'}`}><span className={`w-10 h-10 mx-auto rounded-full grid place-items-center ${b.ok?'bg-amber-400 text-white shadow-md shadow-amber-400/40':'bg-slate-200 dark:bg-white/10 text-slate-400'}`}><I n={b.ic} c="w-5 h-5"/></span><p className="text-[11px] font-semibold mt-2 leading-tight">{tr(b.t)}</p><p className="text-[10px] text-slate-500 mt-0.5 leading-tight hidden sm:block">{tr(b.dsc)}</p></div>)}</div>
      </section>
      <section className={`${card} p-5 up flex flex-col`}><h3 className="font-semibold flex items-center gap-2"><I n="bulb" c="w-4 h-4 text-amber-500"/>{tr('Tip of the day')}</h3><p className="mt-3 text-lg leading-snug font-display !font-semibold flex-1">{L3({en:tip[0],ru:tip[1],uz:tip[2]})}</p>
        <div className="mt-4 grid grid-cols-2 gap-2"><button className={ghost+' !py-2 text-xs'} onClick={()=>setTab('materials')}><I n="book" c="w-4 h-4"/>{tr('Materials')}</button><button className={ghost+' !py-2 text-xs'} onClick={()=>setTab('institutions')}><I n="building" c="w-4 h-4"/>{tr('Universities')}</button></div></section>
    </div>
  </div>;
}

// ---- command palette (Ctrl/⌘ + K) ----
function Palette({open,setOpen,items}){
  const [q,setQ]=useState(''),[i,setI]=useState(0),ref=useRef(null);
  useEffect(()=>{if(open){setQ('');setI(0);setTimeout(()=>ref.current&&ref.current.focus(),20)}},[open]);
  if(!open)return null;
  const list=items.filter(x=>(x.label+' '+(x.kw||'')).toLowerCase().includes(q.toLowerCase())).slice(0,9);
  const run=x=>{setOpen(false);x&&x.run()};
  return <div className="fixed inset-0 z-[65] bg-slate-950/50 backdrop-blur-sm grid items-start justify-items-center pt-[12vh] px-4" onClick={()=>setOpen(false)}>
    <div className="pop w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden" onClick={e=>e.stopPropagation()}>
      <div className="flex items-center gap-2 px-4 border-b border-slate-200 dark:border-white/10"><I n="search" c="w-4 h-4 text-slate-400"/><input ref={ref} value={q} onChange={e=>{setQ(e.target.value);setI(0)}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setI(Math.min(i+1,list.length-1))}else if(e.key==='ArrowUp'){e.preventDefault();setI(Math.max(i-1,0))}else if(e.key==='Enter')run(list[i]);else if(e.key==='Escape')setOpen(false)}} placeholder={tr('Type a command or a page…')} className="flex-1 py-4 bg-transparent outline-none text-base"/><kbd className="text-[10px] text-slate-400 border border-slate-200 dark:border-white/15 rounded px-1.5 py-0.5">Esc</kbd></div>
      <ul className="max-h-[50vh] overflow-y-auto p-2">{list.map((x,k)=><li key={x.id}><button onMouseEnter={()=>setI(k)} onClick={()=>run(x)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left ${k===i?'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200':''}`}><I n={x.ic} c="w-4 h-4 shrink-0"/><span className="flex-1 truncate">{x.label}</span>{x.hint&&<span className="text-xs text-slate-400">{x.hint}</span>}</button></li>)}
        {!list.length&&<li className="p-6 text-center text-sm text-slate-500">{tr('Nothing found.')}</li>}</ul>
    </div></div>;
}

function NotifPanel({items,onClose,go,answerReq,answerSess,askDesktop,pos='absolute right-0 top-12'}){
  const ic={app:'star',request:'users',accepted:'check',msg:'msg',session:'calendar',sessionReply:'calendar',upload:'file',deadline:'bell'};
  return <div className={`${pos} w-[22rem] max-w-[92vw] max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-xl pop z-50`} onClick={e=>e.stopPropagation()}>
    <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10"><b>{tr('Notifications')}</b><button onClick={onClose} className="text-slate-400"><I n="x" c="w-4 h-4"/></button></div>
    {!items.length&&<p className="p-6 text-sm text-slate-500 text-center">{tr('You are all caught up.')}</p>}
    {items.map(n=><div key={n.k} className="flex gap-3 p-4 border-b border-slate-100 dark:border-white/5 last:border-0 text-sm"><span className={`mt-0.5 ${n.unread?'text-violet-600':'text-slate-400'}`}><I n={ic[n.type]} c="w-4 h-4"/></span>
      <div className="min-w-0 flex-1"><p className={n.unread?'font-medium':''}>{n.text}</p>
        {n.type==='request'?<div className="flex gap-2 mt-2"><button className={prim+' !py-1.5 !px-3 text-xs'} onClick={()=>answerReq(n.req,'accepted')}>{tr('Accept')}</button><button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>answerReq(n.req,'declined')}>{tr('Decline')}</button></div>
        :n.type==='session'?<div className="flex gap-2 mt-2"><button className={prim+' !py-1.5 !px-3 text-xs'} onClick={()=>answerSess(n.sess,'accepted')}>{tr('Accept')}</button><button className={ghost+' !py-1.5 !px-3 text-xs'} onClick={()=>answerSess(n.sess,'declined')}>{tr('Decline')}</button></div>
        :<button className="text-xs text-violet-600 mt-1 underline" onClick={()=>go(n)}>{tr('Open')}</button>}</div></div>)}
    {typeof Notification!=='undefined'&&Notification.permission==='default'&&<button onClick={askDesktop} className="w-full p-3 text-xs text-violet-600 underline">{tr('Turn on desktop alerts')}</button>}
  </div>;
}

// Desktop navigation: a collapsible sidebar on the left (phones keep the bottom bar).
function Sidebar({nav,tab,setTab,c,setC,me,joined,tok,badges,dark,setDark,lang,setLang,onSearch,onInvite,onLogo,onTokens,unread,nOpen,togglePanel,panel}){
  const row=(on,extra='')=>`group relative w-full flex items-center gap-3 rounded-xl text-sm transition ${c?'justify-center h-11 [@media(max-height:820px)]:h-9':'px-3 h-10 [@media(max-height:820px)]:h-9'} ${on?'bg-violet-50 text-violet-700 font-semibold dark:bg-violet-500/15 dark:text-violet-200':'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'} ${extra}`;
  const Badge=({n,dot})=>n>0?(c?<span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-violet-600 ring-2 ring-white dark:ring-slate-900"/>:<span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full bg-violet-600 text-white text-[11px] font-bold grid place-items-center tabular-nums">{n>99?'99+':n}</span>):null;
  return <aside className={`hidden lg:flex fixed z-40 top-3 bottom-3 left-3 flex-col rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-sm transition-[width] duration-200 ${c?'w-[76px]':'w-64'}`}>
    <div className={`flex items-center h-16 shrink-0 ${c?'justify-center':'justify-between pl-5 pr-3'}`}>
      {c?<button onClick={onLogo} title={tr('About Studymatch')} className="w-10 h-10 rounded-xl bg-violet-600 text-white font-display text-lg grid place-items-center">S</button>:<button onClick={onLogo} title={tr('About Studymatch')}><Mark/></button>}
      {!c&&<button onClick={()=>setC(true)} className="w-8 h-8 rounded-lg grid place-items-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Collapse menu')} title={tr('Collapse menu')}><I n="chevL" c="w-4 h-4"/></button>}
    </div>
    {c&&<button onClick={()=>setC(false)} className="mx-auto mb-1 w-8 h-8 rounded-lg grid place-items-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Expand menu')} title={tr('Expand menu')}><I n="chevR" c="w-4 h-4"/></button>}
    <div className="px-3 space-y-1 shrink-0">
      <button onClick={onSearch} className={row(false)} title={tr('Search')}><I n="search" c="w-5 h-5 shrink-0"/>{!c&&<><span>{tr('Search')}</span><kbd className="ml-auto font-sans text-[10px] border border-slate-200 dark:border-white/15 rounded-md px-1.5 py-0.5 text-slate-500">Ctrl K</kbd></>}</button>
      <div className="relative" onClick={e=>e.stopPropagation()}><button onClick={togglePanel} className={row(nOpen)} title={tr('Notifications')} aria-label={tr('Notifications')}><I n="bell" c="w-5 h-5 shrink-0"/>{!c&&<span>{tr('Notifications')}</span>}<Badge n={unread}/></button>{nOpen&&panel}</div>
    </div>
    <div className="mx-5 my-3 border-t border-slate-200 dark:border-white/10 shrink-0"/>
    <nav className="flex-1 min-h-0 overflow-y-auto px-3 space-y-1 [@media(max-height:820px)]:space-y-0.5">{nav.map(([k,l,ic])=><button key={k} onClick={()=>setTab(k)} className={row(tab===k)} title={c?tr(l):undefined} aria-label={tr(l)} aria-current={tab===k?'page':undefined}><I n={ic} c="w-5 h-5 shrink-0"/>{!c&&<span className="truncate">{tr(l)}</span>}<Badge n={badges[k]||0}/></button>)}</nav>
    <div className="shrink-0 p-3 space-y-2 border-t border-slate-200 dark:border-white/10">
      {!c?<div className="flex items-center gap-2"><button onClick={onTokens} className="flex-1 flex items-center gap-2 h-10 px-3 rounded-xl bg-amber-50 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200 text-sm font-bold tabular-nums hover:bg-amber-100 dark:hover:bg-amber-400/20" title={tr('Tokens')}><Coin c="w-[18px] h-[18px]"/>{tok.bal}<span className="font-medium text-xs opacity-70">{tr('Tokens')}</span></button><select aria-label={tr('Language')} value={lang} onChange={e=>setLang(e.target.value)} className="h-10 rounded-xl border border-slate-200 dark:border-white/15 bg-transparent dark:bg-slate-900 px-2 text-xs font-semibold"><option value="en">EN</option><option value="ru">RU</option><option value="uz">UZ</option></select></div>
        :<button onClick={onTokens} className="w-full h-10 rounded-xl grid place-items-center bg-amber-50 dark:bg-amber-400/10" title={`${tr('Tokens')}: ${tok.bal}`}><Coin c="w-5 h-5"/></button>}
      <button onClick={onInvite} className={c?'w-full h-10 rounded-xl grid place-items-center bg-violet-600 text-white hover:bg-violet-700':prim+' w-full !py-2'} title={tr('Invite students')}><I n="plus" c="w-4 h-4"/>{!c&&tr('Invite')}</button>
      <div className={`flex items-center gap-2 rounded-2xl ${c?'flex-col':'p-1.5 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
        <button onClick={()=>setTab('profile')} className="flex items-center gap-3 min-w-0 flex-1 text-left" title={tr('View profile')}><Av p={{...me,name:me.name||'?',hue:265}} s="w-10 h-10 text-sm"/>{!c&&<div className="min-w-0"><p className="text-sm font-semibold truncate">{me.name||tr('Guest')}</p><p className="text-xs text-slate-500 truncate">{joined?tr('View profile'):tr('Create profile')}</p></div>}</button>
        <button onClick={()=>setDark(!dark)} className="w-9 h-9 rounded-lg grid place-items-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 shrink-0" aria-label={tr('Toggle theme')} title={tr('Toggle theme')}><I n={dark?'sun':'moon'} c="w-[18px] h-[18px]"/></button>
      </div>
    </div>
  </aside>;
}

function App(){
  const LINK=location.href.split('#')[0]+'#join';
  const [lang,setLangS]=useState(LANG),[dark,setDark0]=useState(()=>SETV.theme==='dark'||(SETV.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches)),[tab,setTab]=useState(()=>location.hash==='#join'?'profile':'dashboard');
  const [timerOpen,setTimerOpen]=useState(false),[palOpen,setPalOpen]=useState(false),[profTab,setProfTab]=useState('info'),[srvTok,setSrvTok]=useState(null),[side,setSide0]=useState(()=>lsGet('sm-side',false));
  const setSide=v=>{setSide0(v);lsSet('sm-side',v)};
  SRV.set=setSrvTok;
  const [me,setMe]=useState({name:'',age:'',major:'',inst:'',skills:'',goal:'',mode:'both',type:'University',target:''}),[joined,setJoined]=useState(false);
  const [db,setDb]=useState(null),[rt,setRt]=useState(null),[myId,setMyId]=useState('local'),[members,setPeople]=useState([]),[all,setAll]=useState([]),[priv,setPriv]=useState([]),[reqs,setReqs]=useState([]),[sess,setSess]=useState([]),[mats,setMats]=useState([]),[ess,setEss]=useState([]);
  const study=useStudy();
  const [duels,setDuels]=useState([]),[duelp,setDuelp]=useState([]),[menuOpen,setMenuOpen]=useState(false);
  const [authApi,setAuthApi]=useState(null),[auth,setAuth]=useState(undefined),[tests,setTests]=useState([]),[uinfoArr,setUinfoArr]=useState([]),[admin,setAdmin]=useState(()=>location.hash==='#admin'),[landing,setLanding]=useState(true),[active,setActive]=useState(null),[inv,setInv]=useState(false),[toast,setToast]=useState(''),[cmd,setCmd]=useState(null),[nOpen,setNOpen]=useState(false),[seen,setSeen]=useState(0),[mf,setMf]=useState('');
  const setLang=l=>{setLang0(l);setLangS(l)};
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark);document.documentElement.lang=lang},[dark,lang]);
  const setDark=v=>{setDark0(v);putSet({theme:v?'dark':'light'})};
  const sysDark=()=>matchMedia('(prefers-color-scheme: dark)').matches;
  const setTheme=t=>{putSet({theme:t});setDark0(t==='dark'||(t==='system'&&sysDark()))};
  const [cfg]=useSettings();
  useEffect(()=>{if(cfg.theme!=='system')return;const mq=matchMedia('(prefers-color-scheme: dark)'),f=()=>setDark0(mq.matches);try{mq.addEventListener('change',f)}catch(e){}return()=>{try{mq.removeEventListener('change',f)}catch(e){}}},[cfg.theme]);
  useEffect(()=>{const r=document.documentElement;r.style.fontSize=({sm:'15px',lg:'17.5px'})[cfg.size]||'';r.classList.toggle('reduce-motion',!!cfg.motion)},[cfg.size,cfg.motion]);
  useEffect(()=>{let off=[];(async()=>{try{if(!window.smApi)return;const u=await smApi.use('user'),d=await smApi.use('db');const id=u?await u.id():'local';setMyId(id);if(!d)return;setDb(d);try{setRt(await smApi.use('rt'))}catch(e){}
    try{const tk=await smApi.use('tokens');if(tk){setSrvTok(await tk.balance());SRV.api=tk}}catch(e){console.warn('Server tokens are off (sign in, and run supabase-tokens.sql if missing):',e&&e.message)}
    try{const a=await smApi.use('auth');if(a){setAuthApi(a);setAuth(await a.user());if(a.onChange)off.push(a.onChange((u,ev)=>{setAuth(u);if(ev==='SIGNED_IN'&&u&&u.id!==id)location.reload()}))}else setAuth(false)}catch(e){setAuth(false)}
    const sub=(p,f)=>off.push(d.collection(p).onSnapshot(s=>f(s.docs.map(x=>({id:x.id,...x.data()})))));
    sub('members',a=>{setPeople(a.filter(p=>p.id!==id));const mine=a.find(p=>p.id===id);if(mine){setMe(m=>({...m,...mine,skills:(mine.skills||[]).join(', ')}));setJoined(true)}});
    sub('msgs',setAll);initStudy(id);sub('data/users/'+id,a=>{setPriv(a);syncStudy(d,a)});sub('requests',setReqs);sub('sessions',setSess);sub('materials',setMats);sub('essays',setEss);sub('tests',setTests);sub('uni_info',setUinfoArr);sub('duels',setDuels);sub('duelp',setDuelp);}catch(e){}})();return()=>off.forEach(f=>typeof f==='function'&&f())},[]);
  useEffect(()=>{try{setSeen(+localStorage.getItem('sm-seen-'+myId)||0)}catch(e){}},[myId]);
  useEffect(()=>{if(auth&&!auth.anon&&auth.name)setMe(m=>m.name?m:{...m,name:auth.name})},[auth]);
  const flash=t=>{setToast(t);setTimeout(()=>setToast(''),3200)};
  const need=()=>{flash(tr('Open the shared link while signed in to join the community.'));return false};
  const clean=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v!==undefined));
  const saveMe=async f=>{setMe(f);if(!db)return need();
    try{await db.collection('members').doc(myId).set({name:f.name||'Student',age:+f.age||18,major:(f.major||'').trim()||'—',inst:f.type==='School'?'—':(f.inst||'—'),target:f.target||'',type:f.type||'University',skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean),goal:f.goal||'',mode:f.mode||'both',photo:f.photo||'',look:f.look?{...lookOf(f)}:undefined,hue:[...myId].reduce((a,c)=>a*31+c.charCodeAt(0),7)%360});setJoined(true);return true}catch(e){flash(tr('Could not save profile.'));return false}};
  const send=(to,t,extra={})=>{if(!db){need();return Promise.reject(new Error('not signed in'))}return db.collection('msgs').add(clean({from:myId,to,t,ts:Date.now(),...extra}))};
  const saved=priv.filter(x=>!x.deadline&&!['chatclear','apps','mistakes'].includes(x.id)),deadlines=priv.filter(x=>x.deadline);
  const hidden=(priv.find(x=>x.id==='chatclear')||{}).map||{};
  const clearChat=async(peer,alsoMine)=>{if(!db)return;await db.collection('data/users/'+myId).doc('chatclear').set({map:{...hidden,[peer]:Date.now()}});if(alsoMine)await Promise.all(all.filter(m=>m.from===myId&&m.to===peer).map(m=>db.collection('msgs').doc(m.id).delete().catch(()=>{})))};
  const unfriend=async peer=>{if(!db)return;await Promise.all(reqs.filter(r=>(r.from===myId&&r.to===peer)||(r.from===peer&&r.to===myId)).map(r=>db.collection('requests').doc(r.id).delete()))};
  const saveItem=(t,extra={})=>{if(!db){need();return Promise.reject(new Error('not signed in'))}return db.collection('data/users/'+myId).add(clean({t:t||'',ts:Date.now(),...extra}))};
  const delSaved=id=>db&&db.collection('data/users/'+myId).doc(id).delete().catch(()=>flash(tr('Could not delete.')));
  const addDeadline=(title,date)=>db?db.collection('data/users/'+myId).add({deadline:true,title,date,done:false,ts:Date.now()}).catch(()=>flash(tr('Could not save.'))):need();
  const toggleDeadline=d=>db.collection('data/users/'+myId).doc(d.id).set({deadline:true,title:d.title,date:d.date,done:!d.done,ts:d.ts}).catch(()=>{});
  const delDeadline=d=>db.collection('data/users/'+myId).doc(d.id).delete().catch(()=>{});
  // connections
  const friends=new Set(reqs.filter(r=>r.status==='accepted').map(r=>r.from===myId?r.to:r.from));
  // Safety: students under 18 and adults do not see each other (existing connections stay). Visitors without a profile see adults only.
  const people=useMemo(()=>members.filter(p=>friends.has(p.id)||(joined?(+p.age<18)===(+me.age<18):+p.age>=18)),[members,joined,me.age,reqs,myId]);
  PEOPLE=people;
  const focusA=useFocus(),prA=useProgress({joined,friends,all,myId,sess,deadlines,focus:focusA}),tok=useTokens({joined,friends,all,myId,focus:focusA,srv:srvTok});
  const reqsAcc=reqs.filter(r=>r.status==='accepted').length,myMsgs=all.filter(m=>m.from===myId).length;
  useEffect(()=>{if(!SRV.api)return;const t=setTimeout(()=>srvCall(x=>x.balance()),1200);return()=>clearTimeout(t)},[reqsAcc,myMsgs,joined]);
  const sent=new Set(reqs.filter(r=>r.status==='pending'&&r.from===myId).map(r=>r.to));
  const received=new Map(reqs.filter(r=>r.status==='pending'&&r.to===myId&&people.some(p=>p.id===r.from)).map(r=>[r.from,r]));
  const connect=id=>{if(!db)return need();if(sent.has(id)||friends.has(id))return;db.collection('requests').add({from:myId,to:id,status:'pending',ts:Date.now()}).then(()=>flash(tr('Request sent'))).catch(()=>flash(tr('Could not send request.')))};
  const answerReq=(r,st)=>db.collection('requests').doc(r.id).update({from:r.from,to:r.to,status:st,ts:r.ts,ats:Date.now()}).catch(()=>flash(tr('Could not update.')));
  const book=o=>db.collection('sessions').add({from:myId,to:o.to,title:o.title,date:o.date,time:o.time,status:'pending',ts:Date.now()}).then(()=>flash(tr('Invitation sent'))).catch(()=>flash(tr('Could not send.')));
  const answerSess=(s,st)=>db.collection('sessions').doc(s.id).update({from:s.from,to:s.to,title:s.title,date:s.date,time:s.time,status:st,ts:s.ts,ats:Date.now()}).catch(()=>flash(tr('Could not update.')));
  const cancelSess=s=>db.collection('sessions').doc(s.id).delete().catch(()=>flash(tr('Could not delete.')));
  const openChat=id=>{setActive(id);setTab('messages')};
  const startCall=(peer,video)=>setCmd({peer,video,n:Date.now()});
  // notifications
  const nm=id=>(people.find(p=>p.id===id)||{}).name||tr('Someone');
  const duelInv=duelInvites(duels,duelp,myId);
  const duelSeen=useRef(new Set());
  useEffect(()=>{duelInv.forEach(d=>{if(duelSeen.current.has(d.id))return;duelSeen.current.add(d.id);try{SND.ping()}catch(e){}notify(tr('Duel challenge'),`${nm(d.from)} ${tr('challenged you to a duel')}`,{tag:'duel'})})},[duelInv.map(d=>d.id).join()]);
  const N=[];const soon=iso(new Date(Date.now()+3*864e5));
  reqs.forEach(r=>{if(r.to===myId&&r.status==='pending'&&received.has(r.from))N.push({k:'q'+r.id,type:'request',ts:r.ts,req:r,text:`${nm(r.from)} ${tr('wants to connect')}`,unread:true});if(r.from===myId&&r.status==='accepted')N.push({k:'a'+r.id,type:'accepted',ts:r.ats||r.ts,from:r.to,text:`${nm(r.to)} ${tr('accepted your request')}`,unread:(r.ats||0)>seen})});
  const by={};all.filter(m=>m.to===myId&&m.ts>seen&&!(tab==='messages'&&active===m.from)).forEach(m=>{(by[m.from]=by[m.from]||[]).push(m)});
  Object.entries(by).forEach(([f,a])=>N.push({k:'m'+f+a.length,type:'msg',from:f,ts:Math.max(...a.map(x=>x.ts)),text:`${nm(f)}: ${a.length} ${tr('new messages')}`,unread:true}));
  sess.forEach(s=>{if(s.to===myId&&s.status==='pending')N.push({k:'s'+s.id,type:'session',ts:s.ts,sess:s,text:`${nm(s.from)} ${tr('invites you to a session')}: ${s.title}, ${s.date} ${s.time}`,unread:true});if(s.from===myId&&s.status!=='pending')N.push({k:'sr'+s.id+s.status,type:'sessionReply',ts:s.ats||s.ts,text:`${nm(s.to)} ${s.status==='accepted'?tr('accepted'):tr('declined')} ${tr('your session')}: ${s.title}`,unread:(s.ats||0)>seen})});
  [...mats.map(x=>['file',x]),...ess.map(x=>['essay',x])].forEach(([k,x])=>{if(x.by!==myId&&x.ts>seen)N.push({k:'u'+k+x.id,type:'upload',ts:x.ts,text:`${x.a} ${k==='file'?tr('shared a file'):tr('shared an essay')}: ${x.t}`,unread:true})});
  deadlines.forEach(d=>{if(!d.done&&d.date<=soon)N.push({k:'d'+d.id,type:'deadline',ts:new Date(d.date+'T12:00').getTime(),text:`${tr('Deadline')}: ${d.title}, ${d.date}`,unread:true})});
  study.apps.forEach(a=>{const n=daysLeft(a.myDue||a.info?.due);if(!a.sent&&n!=null&&n>=0&&n<=7)N.push({k:'a'+a.k+n,type:'app',ts:Date.now()-n*36e5,text:`${a.info?.name}: ${n===0?L3({uz:'bugun oxirgi kun',ru:'последний день',en:'last day today'}):L3({uz:`${n} kun qoldi`,ru:`осталось дней: ${n}`,en:`${n} days left`})}`,unread:true})});
  N.sort((a,b)=>b.ts-a.ts);
  const unread=N.filter(n=>n.unread).length;
  const known=useRef(null),ready=useRef(false),Nref=useRef(N);Nref.current=N;
  useEffect(()=>{if(!db)return;const t=setTimeout(()=>{ready.current=true;known.current=new Set(Nref.current.map(n=>n.k))},3000);return()=>clearTimeout(t)},[db]);
  const sig=N.map(n=>n.k).join('|');
  useEffect(()=>{if(!ready.current||!known.current)return;N.forEach(n=>{if(known.current.has(n.k))return;known.current.add(n.k);if(!n.unread)return;const cat=({msg:'nMsg',session:'nSess',sessionReply:'nSess',deadline:'nDue',upload:'nUp'})[n.type]||'nReq';if(!SETV[cat])return;
      const away=document.hidden||!document.hasFocus();if(n.type==='msg'&&!away&&tab==='messages'&&active===n.from)return;
      flash(n.text);if(quietNow())return;if(SETV.sndNote)SND.ping();vibe(n.type==='msg'?[60,50,60]:90);
      if(away){let title='Studymatch',body=n.text;if(n.type==='msg'){const lm=all.filter(x=>x.from===n.from&&x.to===myId).sort((a,b)=>b.ts-a.ts)[0];title=nm(n.from);body=lm?(lm.kind==='image'?'📷 '+tr('Photo'):lm.kind==='voice'?'🎤 '+tr('Voice message'):lm.kind==='file'?'📎 '+(lm.fn||tr('File')):lm.t||n.text):n.text}notify(title,body,{tag:n.type==='msg'?'msg:'+n.from:n.k})}})},[sig]);
  useEffect(()=>{document.title=cfg.badge&&unread>0?`(${unread>99?'99+':unread}) Studymatch`:'Studymatch'},[unread,cfg.badge]);
  const openRef=useRef();openRef.current=t=>{if(t.startsWith('msg:'))openChat(t.slice(4));else if(t&&!['call','test','missed'].includes(t))setNOpen(true)};
  useEffect(()=>{const f=e=>{const d=e.data;if(d&&d.sm==='open')openRef.current(d.tag||'')};try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',f)}catch(e){}
    const mh=location.hash.match(/^#n=(.+)/);if(mh){const t=decodeURIComponent(mh[1]);history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>openRef.current(t),1200)}
    return()=>{try{navigator.serviceWorker&&navigator.serviceWorker.removeEventListener('message',f)}catch(e){}}},[]);
  const markSeen=()=>{const t=Date.now();setSeen(t);try{localStorage.setItem('sm-seen-'+myId,String(t))}catch(e){}};
  const togglePanel=()=>{if(nOpen)markSeen();setNOpen(!nOpen)};
  const goN=n=>{setNOpen(false);markSeen();if(n.type==='msg'||n.type==='accepted')openChat(n.from);else if(n.type==='upload')setTab('materials');else if(n.type==='app'){try{localStorage.setItem('sm-sch-view','mine')}catch(e){}setTab('scholarships')}else setTab('calendar')};
  const askDesktop=()=>{try{Notification.requestPermission().then(()=>setNOpen(o=>o))}catch(e){}};
  const copy=()=>{try{navigator.clipboard.writeText(LINK).then(()=>flash(tr('Link copied')),()=>flash(tr('Select the link and copy it')))}catch(e){flash(tr('Select the link and copy it'))}};
  const uinfo=Object.fromEntries(uinfoArr.map(x=>[x.id,x]));
  const goAdmin=()=>{location.hash='admin';setAdmin(true)};
  const nav=[['dashboard','Dashboard','grid'],['discover','Discover','users'],['majors','Majors','cap'],['institutions','Institutions','building'],['materials','Materials','book'],['scholarships','Scholarships','star'],['calendar','Calendar','calendar'],['messages','Messages','msg'],['ai','AI assistant','sparkle'],['profile','Profile','user'],['settings','Settings','gear']];
  useEffect(()=>{const k=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setPalOpen(o=>!o)}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const palItems=[...nav.map(([k,l,ic])=>({id:'t'+k,ic,label:tr(l),hint:tr('Page'),run:()=>{setLanding(false);setTab(k)}})),
    {id:'focus',ic:'clock',label:tr('Start focus'),kw:'pomodoro timer',run:()=>{setLanding(false);setTimerOpen(true)}},
    {id:'theme',ic:dark?'sun':'moon',label:tr('Toggle theme'),kw:'dark light',run:()=>setDark(!dark)},
    {id:'inv',ic:'plus',label:tr('Invite students'),run:()=>setInv(true)},
    ...['en','ru','uz'].map(l=>({id:'l'+l,ic:'msg',label:{en:'English',ru:'Русский',uz:'O‘zbekcha'}[l],hint:tr('Language'),run:()=>setLang(l)})),
    ...people.filter(p=>friends.has(p.id)).map(p=>({id:'c'+p.id,ic:'msg',label:`${tr('Message')}: ${p.name}`,run:()=>{setLanding(false);openChat(p.id)}})),
    {id:'about',ic:'star',label:tr('About Studymatch'),run:()=>setLanding(true)}];
  if(admin)return <Admin db={db} people={members} mats={mats} ess={ess} tests={tests} uinfo={uinfo} onExit={()=>setAdmin(false)}/>;
  if(landing)return <><Landing signed={joined||!!(auth&&!auth.anon)} onAdmin={goAdmin} dark={dark} setDark={setDark} lang={lang} setLang={setLang} onEnter={t=>{setTab(t);setLanding(false)}}/><Palette open={palOpen} setOpen={setPalOpen} items={palItems}/></>;
  return <div className="min-h-screen" onClick={()=>nOpen&&togglePanel()}>
    {(()=>{const rd=lsGet('sm-read-'+myId,{});const um=all.filter(m=>m.to===myId&&m.ts>(rd[m.from]||0)&&!(tab==='messages'&&active===m.from)).length;return <Sidebar nav={nav} tab={tab} setTab={setTab} c={side} setC={setSide} me={me} joined={joined} tok={tok} badges={{messages:um,discover:received.size||0}} dark={dark} setDark={setDark} lang={lang} setLang={setLang} onSearch={()=>setPalOpen(true)} onInvite={()=>setInv(true)} onLogo={()=>setLanding(true)} onTokens={()=>{setProfTab('tokens');setTab('profile')}} unread={unread} nOpen={nOpen} togglePanel={togglePanel} panel={<NotifPanel pos="absolute left-full top-0 ml-3" items={N} onClose={togglePanel} go={goN} answerReq={answerReq} answerSess={answerSess} askDesktop={askDesktop}/>}/>})()}
    <div className={side?'lg:pl-[100px]':'lg:pl-[17.5rem]'}>
    <header style={{top:'env(safe-area-inset-top,0px)'}} className="lg:hidden sticky z-40 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur border-b border-slate-200 dark:border-white/10"><div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
      <div onClick={()=>setLanding(true)} className="cursor-pointer" title={tr('About Studymatch')}><Mark/></div>
      
      <div className="flex items-center gap-1.5 sm:gap-2"><button onClick={()=>setPalOpen(true)} className="hidden xl:flex items-center gap-2 pl-3 pr-2 py-2 rounded-lg whitespace-nowrap border border-slate-200 dark:border-white/15 text-xs text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Search')}><I n="search" c="w-3.5 h-3.5"/><kbd className="font-sans text-[10px] border border-slate-200 dark:border-white/15 rounded px-1">Ctrl K</kbd></button><div className="hidden sm:block"><LangSwitch lang={lang} set={setLang}/></div>
        <TokenPill bal={tok.bal} onClick={()=>{setProfTab('tokens');setTab('profile')}}/>
          <button onClick={()=>setTab('settings')} className={`hidden sm:inline-flex p-2.5 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 ${tab==='settings'?'text-violet-600':''}`} aria-label={tr('Settings')} title={tr('Settings')}><I n="gear" c="w-4 h-4"/></button>
        <div className="relative" onClick={e=>e.stopPropagation()}><button onClick={togglePanel} className="relative p-2.5 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Notifications')}><I n="bell" c="w-4 h-4"/>{unread>0&&<span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-violet-600 text-white text-[10px] font-semibold grid place-items-center">{unread}</span>}</button>
          {nOpen&&<div className="lg:hidden"><NotifPanel items={N} onClose={togglePanel} go={goN} answerReq={answerReq} answerSess={answerSess} askDesktop={askDesktop}/></div>}</div>
        <button onClick={()=>setInv(true)} className={ghost+' !py-2 hidden sm:inline-flex whitespace-nowrap'}><I n="plus" c="w-4 h-4"/>{tr('Invite')}</button>
        <button onClick={()=>setDark(!dark)} className="hidden sm:inline-flex p-2.5 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10" aria-label={tr('Toggle theme')}><I n={dark?'sun':'moon'} c="w-4 h-4"/></button></div></div></header>
    <main className="max-w-6xl mx-auto px-4 lg:px-8 py-8 pb-28 lg:pb-12" key={tab}>
      {window.__SM_DEMO&&tab==='dashboard'&&<div className="mb-4 text-xs text-slate-500 flex items-center gap-2"><span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 font-bold">DEMO</span>{tr('Sample students, and your data stays in this browser.')}</div>}
      {!joined&&tab!=='profile'&&<div className="mb-6 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 bg-violet-100 dark:bg-violet-500/15 text-violet-900 dark:text-violet-200 text-sm up"><span>{tr('Create your profile to appear in Discover and start chatting.')}</span><button className={prim+' !py-2'} onClick={()=>setTab('profile')}>{tr('Create profile')}</button></div>}
      {tab==='dashboard'&&<ScholarTeaser open={()=>setTab('scholarships')}/>}
      {tab==='dashboard'&&<Dashboard me={me} myId={myId} joined={joined} friends={friends} all={all} sess={sess} deadlines={deadlines} received={received} connect={connect} accept={answerReq} openChat={openChat} setTab={setTab} invite={()=>setInv(true)} openTimer={()=>setTimerOpen(true)} seen={seen}/>}
      {tab==='discover'&&<Discover otherAge={members.length-people.length} me={me} joined={joined} myId={myId} friends={friends} sent={sent} received={received} connect={connect} accept={answerReq} openChat={openChat} invite={()=>setInv(true)} initMajor={mf}/>}
      {tab==='majors'&&<Majors goMajor={m=>{setMf(m);setTab('discover')}}/>}
      {tab==='institutions'&&<Institutions uinfo={uinfo}/>}
      {tab==='materials'&&<Materials db={db} myId={myId} me={me} flash={flash} send={send} tests={tests} people={people} friends={friends} duels={duels} duelp={duelp}/>}
      {tab==='scholarships'&&<Scholarships age={joined?+me.age:0} askAi={()=>setTab('ai')}/>}
      {tab==='calendar'&&<Calendar myId={myId} friends={friends} deadlines={deadlines} sessions={sess} addDeadline={addDeadline} toggleDeadline={toggleDeadline} delDeadline={delDeadline} book={book} answer={answerSess} cancel={cancelSess} call={startCall}/>}
      {tab==='ai'&&<AiTutor me={me} myId={myId} flash={flash} goProfile={()=>setTab('profile')}/>}
      {tab==='settings'&&<Settings lang={lang} setLang={setLang} setTheme={setTheme} flash={flash} myId={myId}/>}
      {tab==='messages'&&<Messages conn={friends} active={active} setActive={setActive} msgs={all} send={send} myId={myId} saved={saved} saveItem={saveItem} delSaved={delSaved} flash={flash} startCall={startCall} hidden={hidden} clearChat={clearChat} unfriend={unfriend}/>}
      {tab==='profile'&&(authApi&&auth===undefined?<p className="text-slate-500 py-10 text-center">…</p>:authApi&&(!auth||auth.anon)?<AuthCard api={authApi}/>:<><Head t={joined?'Your profile':'Join Studymatch'} s="Keep it fresh so the right people find you."/>{authApi&&auth&&<div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-slate-500"><span>{tr('Signed in as')} {auth.email||auth.name}</span><button className="underline" onClick={async()=>{try{await authApi.signOut()}catch(e){}location.hash='';location.reload()}}>{tr('Sign out')}</button></div>}<Profile me={me} setMe={saveMe} pr={prA} tok={tok} flash={flash} tab={profTab} setTab={setProfTab} friends={friends.size}/></>)}
    </main>
    <footer className="max-w-6xl mx-auto px-4 pb-24 lg:pb-8 text-center"><button onClick={goAdmin} className="text-[10px] text-slate-400/50 hover:text-slate-500">admin</button></footer>
    </div>
    {inv&&<Modal onClose={()=>setInv(false)}><h3 className="font-display text-xl">{tr('Invite students')}</h3><p className="text-sm text-slate-500 mt-1 mb-4">{tr('Share this link. Whoever opens it can create a profile and join Studymatch.')}</p><input readOnly className={inp} value={LINK} onFocus={e=>e.target.select()}/><button className={prim+' w-full mt-3'} onClick={copy}>{tr('Copy link')}</button></Modal>}
    {duelInv.length>0&&!(tab==='materials'&&lsGet('sm-mat-tab','')==='duels')&&<div className="pop fixed left-1/2 -translate-x-1/2 top-4 z-[60] w-[min(30rem,calc(100vw-2rem))] rounded-2xl p-3.5 flex items-center gap-3 bg-white dark:bg-slate-900 border border-violet-200 dark:border-violet-500/30 shadow-2xl"><span className="w-10 h-10 rounded-xl grid place-items-center bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 shrink-0"><I n="zap" c="w-5 h-5"/></span><p className="flex-1 min-w-0 text-sm"><b>{nm(duelInv[0].from)}</b> {tr('challenged you to a duel')}</p><button className={prim+' !py-2 !px-3'} onClick={()=>{lsSet('sm-mat-tab','duels');lsSet('sm-duel-join',duelInv[0].id);setLanding(false);setTab('materials')}}>{tr('Play')}</button><button aria-label={tr('Decline')} title={tr('Decline')} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10" onClick={()=>db&&db.collection('duelp').doc(duelInv[0].id+'_'+myId).set({duel:duelInv[0].id,by:myId,declined:true,ts:Date.now()}).catch(()=>{})}><I n="x" c="w-4 h-4"/></button></div>}
    {toast&&<div className="pop fixed left-1/2 -translate-x-1/2 bottom-24 lg:bottom-8 z-[60] px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm max-w-[90vw]">{toast}</div>}
    <FocusTimer open={timerOpen} setOpen={setTimerOpen} flash={flash} hide={tab==='messages'||tab==='ai'}/>
    <Palette open={palOpen} setOpen={setPalOpen} items={palItems}/>
    <CallLayer rt={rt} myId={myId} meName={me.name||'Student'} cmd={cmd} flash={flash}/>
    {(()=>{const MAIN=['dashboard','discover','messages','ai'];const rd=lsGet('sm-read-'+myId,{});const um=all.filter(m=>m.to===myId&&m.ts>(rd[m.from]||0)&&!(tab==='messages'&&active===m.from)).length;const badge={messages:um,discover:received.size||0};const moreOn=!MAIN.includes(tab);
      const cell=(on,ic,label,onClick,n=0,k)=><button key={k||label} onClick={onClick} aria-current={on?'page':undefined} className={`relative flex flex-col items-center justify-center gap-0.5 h-14 min-w-0 text-[11px] font-medium transition ${on?'text-violet-600 dark:text-violet-300':'text-slate-500 dark:text-slate-400'}`}><span className={`relative grid place-items-center w-12 h-7 rounded-full transition ${on?'bg-violet-100 dark:bg-violet-500/15':''}`}><I n={ic} c="w-[21px] h-[21px]" sw={on?2.1:1.8}/>{n>0&&<span className="absolute -top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-violet-600 text-white text-[9px] font-bold grid place-items-center ring-2 ring-slate-50 dark:ring-slate-950">{n>99?'99+':n}</span>}</span><span className="truncate max-w-full px-1">{label}</span></button>;
      return <>
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur border-t border-slate-200 dark:border-white/10 grid grid-cols-5" style={{paddingBottom:'env(safe-area-inset-bottom,0px)'}}>
        {MAIN.map(k=>{const it=nav.find(x=>x[0]===k);return cell(tab===k&&!menuOpen,it[2],tr(({dashboard:'Home',messages:'Chats',ai:'AI'})[k]||it[1]),()=>{setMenuOpen(false);setTab(k)},badge[k]||0,k)})}
        {cell(moreOn||menuOpen,'menu',tr('Menu'),()=>setMenuOpen(o=>!o),0,'menu')}
      </nav>
      {menuOpen&&createPortal(<div className="lg:hidden fixed inset-0 z-[45]"><div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" onClick={()=>setMenuOpen(false)}/>
        <div className="sheet-up absolute inset-x-0 bottom-0 rounded-t-3xl bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-white/10 shadow-2xl max-h-[85dvh] overflow-y-auto" style={{paddingBottom:'calc(env(safe-area-inset-bottom,0px) + 4.5rem)'}} role="dialog" aria-label={tr('Menu')}>
          <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-white/20 mx-auto mt-2.5"/>
          <div className="p-4 pt-3">
            <div className="flex items-center gap-3"><button onClick={()=>{setMenuOpen(false);setTab('profile')}} className="flex items-center gap-3 min-w-0 flex-1 text-left"><Av p={{...me,name:me.name||'?',hue:265}} s="w-11 h-11 text-sm"/><div className="min-w-0"><p className="font-semibold truncate">{me.name||tr('Guest')}</p><p className="text-xs text-slate-500 truncate">{joined?tr('View profile'):tr('Create profile')}</p></div></button>
              <button onClick={()=>{setMenuOpen(false);setProfTab('tokens');setTab('profile')}} className="flex items-center gap-1.5 h-9 px-3 rounded-xl bg-amber-50 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200 text-sm font-bold tabular-nums"><Coin c="w-4 h-4"/>{tok.bal}</button></div>
            <button onClick={()=>{setMenuOpen(false);setPalOpen(true)}} className="mt-4 w-full flex items-center gap-2.5 h-11 px-3.5 rounded-xl bg-slate-100 dark:bg-white/5 text-sm text-slate-500"><I n="search" c="w-4 h-4"/>{tr('Search')}</button>
            <div className="grid grid-cols-3 gap-2 mt-4">{nav.map(([k,l,ic])=><button key={k} onClick={()=>{setMenuOpen(false);setTab(k)}} className={`relative flex flex-col items-center justify-center gap-1.5 h-[4.5rem] rounded-2xl border text-xs font-medium transition active:scale-95 ${tab===k?'border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-500/40 dark:bg-violet-500/10 dark:text-violet-200':'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'}`}><I n={ic} c="w-5 h-5"/><span className="truncate max-w-full px-1">{tr(l)}</span>{(badge[k]||0)>0&&<span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-violet-600"/>}</button>)}</div>
            <div className="flex items-center gap-2 mt-4"><select aria-label={tr('Language')} value={lang} onChange={e=>setLang(e.target.value)} className="h-11 rounded-xl border border-slate-200 dark:border-white/15 bg-transparent dark:bg-slate-900 px-3 text-sm font-semibold"><option value="en">English</option><option value="ru">Русский</option><option value="uz">O‘zbekcha</option></select>
              <button onClick={()=>setDark(!dark)} className="h-11 w-11 rounded-xl grid place-items-center border border-slate-200 dark:border-white/15" aria-label={tr('Toggle theme')}><I n={dark?'sun':'moon'} c="w-5 h-5"/></button>
              <button onClick={()=>{setMenuOpen(false);setInv(true)}} className={prim+' flex-1 !h-11'}><I n="plus" c="w-4 h-4"/>{tr('Invite')}</button></div>
          </div></div></div>,document.body)}
      </>})()}
  </div>;
}

class EB extends React.Component{constructor(p){super(p);this.state={e:null}}static getDerivedStateFromError(e){return{e}}render(){return this.state.e?<div className="min-h-screen grid place-items-center p-6 text-center"><div><h2 className="text-2xl font-extrabold">Something went wrong</h2><p className="text-slate-500 mt-2">Please reload the page.</p><button className={prim+' mt-4'} onClick={()=>location.reload()}>Reload</button></div></div>:this.props.children}}
ReactDOM.createRoot(document.getElementById('root')).render(<EB><App/></EB>);
