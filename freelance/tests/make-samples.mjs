// Makes tests/samples.json: 20 sample tutors, 20 sample clients and 100 sample posts. All ids start with "sample-".
// To remove them, delete rows of app.docs whose id starts with "sample-", and any bid, chat or contract linked to them.
import fs from 'fs'; import { createStore } from '../js/store.js';
const m = new Map(); let t = Date.now(); const mem = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) };
const st = createStore({ storage: mem, key: 's', clock: () => t }); st.load(); const T0 = 1798140000000, H = 3600000;
// name|district|title|cat|skills|langs|rate|unit|modes|area|years|qualification|place|year|bio
const TUTORS = `Ishara Bandara|Kandy|Grade 5 scholarship teacher|school|Scholarship exam,Mathematics,Sinhala|Sinhala|3500|month|online,tutor|Peradeniya|9|National Diploma in Teaching|College of Education, Kandy|2016|I prepare Grade 4 and 5 students for the scholarship exam with short daily papers. Parents get a note each week on what improved and what needs practice.
Nirosha Kandasamy|Batticaloa|Primary Maths and Tamil teacher|school|Mathematics,Tamil,Environmental studies|Tamil|3000|month|home,tutor|Kallady|6|BEd in Primary Education|Eastern University|2019|I teach young children with games, drawing and small group work. Lessons stay slow and friendly until the basics are strong.
Chathura Senanayake|Kurunegala|O/L Science and ICT teacher|ol|Science,ICT|Sinhala,English|4500|month|online,tutor|Kurunegala town|7|BSc in Physical Science|University of Kelaniya|2018|I teach O/L Science and ICT with simple experiments and past papers. Every unit ends with a short test, so we both know what to repeat.
Yalini Thavarajah|Vavuniya|O/L Maths tutor, Tamil medium|ol|Mathematics,Commerce|Tamil,English|4000|month|online,home|Vavuniya town|5|BSc in Statistics|University of Jaffna|2020|I help students who are afraid of Maths. We start two grades lower if needed, then build up to full O/L papers.
Roshan Abeysekara|Colombo|A/L Biology teacher|al|Biology|Sinhala,English|8000|month|online,tutor|Nugegoda|8|BSc in Zoology|University of Colombo|2017|I teach A/L Biology with clear diagrams and structured essay practice. Students send one essay each week and get it back marked.
Farhan Mansoor|Gampaha|A/L Accounting and Economics tutor|al|Accounting,Economics,Business Studies|English,Tamil|6500|month|online|-|6|BCom degree|University of Peradeniya|2019|I teach Commerce subjects in English and Tamil. We finish theory early and keep the last months for timed papers.
Shalini Weerakoon|Colombo|Cambridge and Edexcel Chemistry tutor|intl|Chemistry,Biology|English|12000|month|online,home|Colombo 5 and Rajagiriya|10|MSc in Chemistry|University of Colombo|2015|I prepare students for IGCSE and A Level Chemistry. Lessons use the official syllabus list, so nothing is missed before the exam.
Arjun Selvanayagam|Jaffna|Engineering Maths tutor for university students|uni|Engineering,Mathematics and statistics|Tamil,English|2000|hour|online|-|4|BSc in Civil Engineering|University of Moratuwa|2021|I help first and second year students with calculus, statics and statistics. Bring your lecture notes and we work through them step by step.
Hasini Gunawardena|Galle|Japanese teacher, N5 to N3|lang|Japanese|Sinhala,English|6000|month|online,tutor|Karapitiya|5|JLPT N2|Japan Foundation test, Colombo|2020|I teach Japanese for work and study visas. You speak from the first lesson and learn kanji a few at a time.
Meera Pathmanathan|Trincomalee|Spoken English teacher for adults|lang|Spoken English,Tamil|Tamil,English|1200|hour|online|-|7|Diploma in English|Open University of Sri Lanka|2018|I teach adults who understand English but feel shy to speak. Lessons are practice talks about work, travel and daily life.
Lahiru Dissanayake|Colombo|German teacher, A1 to B1|lang|German|Sinhala,English|9000|month|online|-|4|Goethe B2 certificate|Goethe-Institut, Colombo|2021|I prepare nurses and students for German exams up to B1. Each week has two lessons, a listening task and a short writing task.
Zainab Rauf|Kandy|Networking and cybersecurity teacher|itclass|Networking,Cybersecurity|English,Tamil|10000|month|online|-|6|CCNA certificate|Cisco|2019|I teach networking from the first cable to a small office setup, all in a free practice lab. Security lessons cover safe and legal defence only.
Tharindu Peiris|Gampaha|Excel and computer basics teacher|itclass|Excel,Computer basics,Graphic design|Sinhala|3500|month|online,home|Negombo and Katunayake|8|Diploma in Information Technology|NIBM|2017|I teach office workers and older learners at an easy pace. By the end of the first month you can make your own sheets and reports.
Dulani Ratnayake|Colombo|CA and AAT accounting lecturer|prof|CA,AAT|Sinhala,English|7500|month|online,tutor|Maharagama|9|Associate member|CA Sri Lanka|2016|I teach financial accounting for AAT and CA students. Classes are built around past questions and common mistakes.
Sanjeev Ramanathan|Jaffna|Violin and singing teacher|arts|Music,Singing|Tamil,English|4000|month|online,tutor|Nallur|12|BFA in Music|University of Jaffna|2013|I teach Carnatic violin and singing to children and adults. You can borrow a practice track for every lesson.
Oshadi Wickramasinghe|Matara|Art and drawing teacher|arts|Art,Photography|Sinhala|2500|month|online,home|Matara town|5|Bachelor of Visual Arts|University of the Visual and Performing Arts|2020|I teach pencil, watercolour and O/L Art. Students keep a sketchbook, and we look through it together each month.
Nuwan Karunaratne|Colombo|Beginner fitness and walking coach|fitness|Personal training,Weight loss,Healthy eating|Sinhala,English|7000|month|online,home|Battaramulla|6|Certificate in Fitness Training|Private institute, Colombo|2019|I coach busy people who are new to exercise. We begin with walking and simple strength moves, and progress slowly and safely.
Kavitha Nadarajah|Badulla|Yoga teacher|fitness|Yoga|Tamil,Sinhala,English|1000|hour|online,tutor|Bandarawela|8|Yoga teacher training, 200 hours|Private school, India|2017|I teach gentle yoga for beginners and older people. Tell me about any injury first, so we can choose suitable movements.
Ruwan Jayalath|Kalutara|Cricket and swimming coach|sports|Cricket,Swimming|Sinhala,English|5000|month|tutor|Panadura|11|Level 1 coaching certificate|Sports training course, Colombo|2014|I coach children and teenagers in small groups. Swimming beginners always stay in the shallow end with me in the water.
Amaya Fonseka|Kandy|Public speaking and interview coach|life|Public speaking,Interview practice,Career advice|English,Sinhala|1500|hour|online|-|5|BA in Communication|University of Kelaniya|2020|I help school leavers and graduates speak clearly in interviews. We record short practice talks and improve one thing at a time.`.split('\n');
// Learning posts: cat|skill|title|details|min|max|medium|mode|area|per week|months
const LEARN = `school|Scholarship exam|Grade 5 scholarship help for my daughter|She is good at Sinhala but slow in Maths questions.|2500|4000|Sinhala|home|Kadawatha|2|6
school|English|English reading lessons for a Grade 3 child|He knows the letters but cannot read full sentences yet.|2000|3500|English|online||2|3
school|Mathematics|Tamil medium Maths for Grade 4|Tables and division need the most practice.|2000|3000|Tamil|home|Kalmunai|2|4
ol|Mathematics|O/L Maths tutor for Grade 11|Algebra and geometry are weak, and we want weekly past papers.|4000|6000|Sinhala|home|Kiribathgoda|2|5
ol|Science|Science lessons for Grade 9 in Tamil|She wants clear notes and short tests.|3000|4500|Tamil|online||1|3
ol|English|O/L English essay and grammar practice|He loses marks in essays and letters.|2500|4000|English|online||2|3
ol|History|History revision before O/L|We need short notes and map practice for all grades.|2000|3500|Sinhala|online||1|2
ol|ICT|Grade 10 ICT with practical work|He has a computer at home and wants to learn by doing.|3000|4500|Sinhala|home|Gampaha town|1|4
ol|Commerce|Commerce tutor for two sisters|Both are in Grade 10 and can study together.|3500|5500|Tamil|home|Wattala|2|4
al|Physics|A/L Physics paper class, one student|Theory is finished and only papers are left.|6000|9000|Sinhala|online||2|6
al|Chemistry|Organic Chemistry help in Tamil medium|Reactions and mechanisms are difficult for me.|5000|8000|Tamil|online||2|3
al|Biology|A/L Biology essay marking and feedback|I can write two essays each week for marking.|4000|7000|English|online||1|4
al|Combined Maths|Combined Maths from the beginning|First year A/L student who missed the first term.|6000|10000|Sinhala|home|Maharagama|3|10
al|Accounting|Accounting tutor for A/L Commerce|Final accounts and partnerships need work.|4500|7000|English|online||2|4
al|Economics|Economics lessons in Sinhala medium|I need help with graphs and structured questions.|4000|6000|Sinhala|tutor|Kandy town|1|5
al|ICT|A/L ICT programming part only|Python questions are the hard part for me.|4000|6500|English|online||1|3
intl|Mathematics|IGCSE Maths tutor, Year 10|The exam is next summer and he now gets around 60 marks.|8000|14000|English|home|Rajagiriya|2|6
intl|Physics|Edexcel A Level Physics, unit 4 and 5|She needs topic questions and timed papers.|10000|16000|English|online||2|4
intl|Computer Science|Cambridge Computer Science paper 2|Pseudocode and tracing tables are confusing.|7000|12000|English|online||1|3
intl|English|IGCSE English as a second language|Listening is fine but writing needs help.|6000|10000|English|online||1|3
uni|Engineering|First year engineering mechanics|I need help to understand statics before the exam.|4000|8000|English|online||1|2
uni|Mathematics and statistics|Statistics for a business degree|Please explain tests and tables with simple examples.|4000|7000|English|online||1|3
uni|Computing|Data structures lessons for a degree student|I want to understand lists and trees, not get my coursework done.|5000|9000|English|online||2|2
uni|Medicine and health|Anatomy study partner for a nursing student|I want guided revision with diagrams each weekend.|4000|7000|English|online||1|4
lang|Spoken English|Spoken English for office staff, group of five|We want practice for calls and meetings.|8000|15000|English|tutor|Colombo 3|2|3
lang|IELTS|IELTS preparation, target band 7|My last writing score was 6.|8000|14000|English|online||3|2
lang|Japanese|Japanese N5 for a complete beginner|I plan to apply for work in Japan next year.|5000|8000|Sinhala|online||3|6
lang|Korean|Korean lessons for the EPS exam|I can study every evening after 7.|5000|9000|Sinhala|online||3|5
lang|German|German A1 for a nurse|I work shifts, so lesson times must be flexible.|7000|12000|English|online||2|4
lang|Tamil|Learn spoken Tamil for work in Jaffna|I speak Sinhala and need daily phrases first.|3000|6000|Tamil|online||2|3
lang|Sinhala|Sinhala reading and writing for an adult|I can speak it but never learned to write.|3000|5000|Sinhala|online||1|3
itclass|Programming|Learn Python from zero|I finished A/L and want to try programming.|5000|9000|English|online||2|3
itclass|Web development|Web development mentor for a student|I know HTML and CSS and want to build real pages.|6000|10000|English|online||1|4
itclass|Excel|Excel lessons for shop accounts|I want to track sales and stock by myself.|3000|5000|Sinhala|home|Kurunegala|1|2
itclass|Computer basics|Teach my father to use a computer|He is 62 and wants email and video calls.|2000|4000|Sinhala|home|Moratuwa|1|2
itclass|Networking|Networking lessons for my first job|I start as a support trainee in two months.|6000|10000|English|online||2|2
prof|CA|CA corporate level accounting help|I work full time, so weekends only.|6000|10000|English|online||1|5
prof|AAT|AAT foundation tutor in Sinhala|I have no Commerce background.|4000|7000|Sinhala|tutor|Nugegoda|2|4
prof|Government exams|IQ and general knowledge practice|I am preparing for a government service exam.|3000|5000|Sinhala|online||2|3
arts|Music|Guitar lessons for a 14 year old|He has his own guitar and knows a few chords.|3000|5000|Sinhala|home|Panadura|1|4
arts|Singing|Singing teacher for a child, Tamil songs|She is 9 and enjoys school events.|3000|5000|Tamil|home|Wellawatte|1|4
arts|Dance|Kandyan dance basics for two children|A small class near our home would be best.|3000|5000|Sinhala|tutor|Katugastota|1|6
arts|Art|O/L Art practical lessons|Watercolour and design need practice.|2500|4000|Sinhala|online||1|3
fitness|Weight loss|Weight loss coach for a working mother|I have 30 minutes each morning and want a slow, safe plan.|5000|9000|Sinhala|online||3|3
fitness|Yoga|Morning yoga for my parents|They are beginners in their sixties, and their doctor agreed to light exercise.|4000|8000|Tamil|home|Dehiwala|2|3
fitness|Personal training|Home training for a beginner|I have two small dumbbells and a mat.|6000|10000|English|home|Battaramulla|3|2
sports|Swimming|Swimming lessons for an adult beginner|I am nervous in water and want patient teaching.|5000|9000|English|tutor|Colombo 7|2|2
sports|Badminton|Badminton coach for two teenagers|They play at school and want better footwork.|4000|7000|English|tutor|Kandy town|2|3
life|Public speaking|Help with a wedding speech and stage fear|I have two months to prepare.|3000|6000|English|online||1|2
life|Interview practice|Interview practice for a bank job|I want mock interviews with honest feedback.|2000|5000|English|online||2|1`.split('\n');
// Work posts: cat|skill|title|details|min|max|days
const WORK = `web|WordPress|Website for a small guest house in Ella|Five pages with room photos, prices and a contact form.|35000|70000|21
web|Online shop|Online shop for handmade batik|Around 60 products, with cash on delivery at first.|70000|140000|35
web|Website repair|Fix a slow WordPress site|Pages take about ten seconds to open on a phone.|10000|25000|7
web|React|React page for a fee calculator|We have the design and the formula ready.|25000|50000|14
mobile|Flutter|Simple booking app for a salon|Customers choose a service, a day and a time.|120000|220000|60
mobile|Android|Android app for a school notice board|Teachers post notices and parents read them.|90000|160000|45
mobile|App store upload|Upload our finished app to the Play Store|The app is ready and we need help with the listing.|8000|18000|7
software|POS system|Billing system for a small pharmacy|We need stock, expiry dates and daily sales.|80000|160000|40
software|Zapier|Send form answers to a sheet and email|Every new answer should alert two people.|8000|20000|5
software|Excel automation|Excel sheet that makes monthly invoices|About 40 customers with different prices.|10000|25000|7
software|AI tools|AI assistant for common customer questions|It should answer from our own price list only.|40000|90000|21
it|Networks|Wi-Fi for a three floor office|The top floor has no signal at all.|30000|60000|10
it|Backups|Daily backup for an accounting office|Six computers and one shared folder.|15000|35000|7
it|Email setup|Company email for twelve staff|We own the domain and use free email now.|8000|20000|5
design|Logo|Logo for a new tea brand|Simple, modern and easy to print on small packs.|10000|25000|10
design|Social media posts|Twenty posts for a restaurant page|We send the photos and you design the posts.|10000|22000|14
design|Packaging|Label design for coconut oil bottles|Two sizes, with Sinhala, Tamil and English text.|12000|28000|12
design|UI design|Screens for a delivery app|Around twelve screens, for phones only.|40000|80000|20
design|Presentation design|Make our company profile look better|Eighteen slides with the text already written.|8000|18000|5
video|Video editing|Edit ten short videos for a cookery page|Each one is under a minute, with captions.|15000|30000|14
video|Photo editing|Clean up 100 product photos|White background and the same size for all.|8000|16000|6
video|Animation|Short animation about saving water|One minute, for primary school children.|30000|60000|25
video|Voice-over|Tamil and Sinhala voice for an advert|Thirty seconds in each language.|6000|15000|4
marketing|Facebook ads|Facebook ads for a tuition centre|We want new Grade 6 students for January.|15000|30000|30
marketing|SEO|Help our hotel site show up on Google|The site is new and gets very few visits.|25000|55000|45
marketing|Page management|Manage a clothing shop page|Three posts a week and replies to simple questions.|18000|35000|30
marketing|Email marketing|Monthly newsletter for 900 customers|All of them agreed to get news from us.|8000|18000|10
writing|Website text|Write the text for a travel website|Seven pages in simple English.|12000|28000|10
writing|Articles|Eight articles about home gardening|Around 700 words each, for Sri Lankan weather.|16000|32000|21
writing|Proofreading|Proofread a 60 page company report|Grammar and spelling only, no rewriting.|8000|18000|7
writing|CV and cover letter|Improve my CV for hotel jobs|I have six years of experience and an old CV.|2500|6000|3
translation|English to Sinhala|Translate a product guide to Sinhala|About 20 pages with simple sentences.|10000|22000|8
translation|English to Tamil|Translate a clinic leaflet to Tamil|Four pages, checked by a second reader.|4000|9000|4
translation|Subtitles|Sinhala subtitles for a short film|The film is 25 minutes long.|8000|18000|7
office|Data entry|Type 500 paper forms into Excel|Clear handwriting, mostly names and dates.|10000|20000|10
office|Typing|Type a handwritten Sinhala book|Around 120 pages in Unicode.|12000|25000|20
office|Online assistant|Part-time online assistant for a shop|Two hours a day for orders and messages.|15000|28000|30
office|Web research|List of 200 hardware shops by district|Name, town and public shop number.|6000|14000|7
finance|Bookkeeping|Monthly bookkeeping for a bakery|We keep bills in a file and need clean accounts.|12000|25000|30
finance|Tax files|Prepare last year's tax file for a small shop|All bills and bank papers are ready.|15000|30000|14
finance|Business plan|Business plan for a loan application|A small dairy farm with ten cows.|15000|35000|12
engineering|House plans|House plan for a 10 perch land|Two floors, three bedrooms and parking for one car.|40000|90000|25
engineering|3D drawings|3D pictures of a shop front|We have the measurements and a rough sketch.|12000|28000|8
engineering|Quantity surveying|Cost estimate for a small house|Based on finished drawings.|18000|40000|12
data|Data analysis|Find patterns in two years of sales|One Excel file with about 9,000 rows.|15000|35000|10
data|Survey design|Customer survey for a gym|Ten short questions and a simple report.|8000|18000|9
business|Event planning|Plan a small product launch|Eighty guests in Colombo, on a weekday evening.|30000|60000|30
business|Market research|Find out what students pay for hostels|Three towns, with a short comparison.|12000|28000|14
business|Company registration help|Guide me to register a small company|I need the steps, forms and costs explained.|8000|20000|10
otherwork|One-time task|Label and sort 800 family photos|Scanned photos, sorted by year and event.|6000|14000|10`.split('\n');
const CL = [['Dilani Perera', 'Colombo'], ['Mohan Rajendran', 'Jaffna'], ['Shehan Mendis', 'Kandy'], ['Fathima Rizwan', 'Gampaha'], ['Anusha Kumari', 'Galle'], ['Priyantha Silva', 'Matara'], ['Thushara Bandara', 'Kurunegala'], ['Selvi Arumugam', 'Batticaloa'], ['Nazeem Hussain', 'Ampara'], ['Gayani Rathnayake', 'Badulla'], ['Suresh Kanagaratnam', 'Vavuniya'], ['Manori Jayawardena', 'Kalutara'], ['Kasun Edirisinghe', 'Anuradhapura'], ['Rehana Saleem', 'Colombo'], ['Vimal Shanmugam', 'Trincomalee'], ['Sachini Liyanage', 'Ratnapura'], ['Dinesh Gamage', 'Hambantota'], ['Lakmini Alwis', 'Kegalle'], ['Bharathi Murugan', 'Nuwara Eliya'], ['Upul Samaraweera', 'Polonnaruwa']];
if (TUTORS.length !== 20 || LEARN.length !== 50 || WORK.length !== 50) throw Error([TUTORS.length, LEARN.length, WORK.length].join());
const map = {}; const login = k => ({ id: 'x-' + k, email: '' });
t = T0 - 30 * 24 * H;
CL.forEach(([name, district], i) => { const u = st.signup({ role: 'client', name, district, login: login('c' + i) }); st.saveProfile(u, { name, district, about: 'Sample account for testing.' }); map[u] = 'sample-c' + (i + 1); });
const cs = Object.keys(map);
TUTORS.forEach((l, i) => { const [name, district, title, category, sk, la, rate, unit, mo, area, years, qtitle, qplace, qyear, bio] = l.split('|'); t += 5 * H; const u = st.signup({ role: 'expert', name, district, login: login('t' + i) });
  st.saveProfile(u, { name, district, title, category, skills: sk.split(','), languages: la.split(','), rate, unit, modes: mo.split(','), area: area === '-' ? '' : area, years, qtitle, qplace, qyear, bio, available: true, trial: i % 3 !== 1 }); map[u] = 'sample-t' + (i + 1); });
const jobs = []; for (let i = 0; i < 50; i++) jobs.push(['L', LEARN[(i * 7) % 50]], ['W', WORK[(i * 7) % 50]]);
jobs.forEach(([k, l], i) => { t = T0 - (100 - i) * 2.7 * H; const a = l.split('|'), who = cs[i % 20]; const base = { category: a[0], skills: [a[1]], title: a[2], min: a[4], max: a[5] };
  const p = st.saveProject(who, k === 'L' ? { ...base, about: `${a[3]} Please say how you teach, your experience and the days you are free.`, medium: a[6], mode: a[7], area: a[8], perWeek: a[9], months: a[10] } : { ...base, about: `${a[3]} Please show similar work you have done and tell us your steps.`, days: a[6] }); map[p] = 'sample-p' + (i + 1); });
const s = st.state, out = [], uses = {};
for (const x of s.users) if (map[x.id]) { const { auth, email, phone, ...u } = x; u.id = map[x.id]; if (u.role === 'expert') { u.status = 'approved'; u.quals.forEach((q, i) => { q.id = u.id + '-q'; q.state = q.state; }); } out.push({ kind: 'users', id: u.id, data: u }); }
for (const p of s.projects) if (map[p.id]) out.push({ kind: 'projects', id: map[p.id], data: { ...p, id: map[p.id], clientId: map[p.clientId], status: 'open' } });
const cats = await import('../js/config.js'); for (const p of [...LEARN, ...WORK, ...TUTORS.map(x => x.split('|').slice(3, 5).join('|'))]) { const [c, k] = p.split('|'); for (const x of k.split(',')) if (!cats.CATEGORIES.find(z => z.id === c)?.skills.includes(x)) throw Error('skill ' + c + ' ' + x); uses[c] = 1; }
const txt = JSON.stringify(out); if (/contact hidden/.test(txt)) throw Error('hidden contact');
fs.writeFileSync(new URL('samples.json', import.meta.url), txt); console.log(out.length, 'rows', txt.length, 'chars', Object.keys(uses).length, 'categories', JSON.stringify(out[5]).slice(0, 900), JSON.stringify(out.at(-1)));
