// Sample people and jobs, made by running the real rules, so the sample money always adds up.
import { createStore, DAY } from './store.js';

const mem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }; };

const EXPERTS = [
  ['Kavindu Perera', 'Colombo', 'WordPress and online shop developer', 'web', ['WordPress', 'Online shop', 'Website repair'], ['Sinhala', 'English'], 25000, 'I build websites and small online shops for local businesses. You get a site you can update yourself, a short training video and one month of fixes after launch.', [['Bakery ordering site', 'Menu, cake orders and pickup times for a bakery in Nugegoda.'], ['Hardware shop catalogue', '600 products with search and a WhatsApp order button.']]],
  ['Tharshini Rajan', 'Jaffna', 'React and Laravel web developer', 'web', ['React', 'Laravel', 'Business site'], ['Tamil', 'English'], 45000, 'I make fast web systems with React and Laravel, mostly booking, stock and member systems. I send a working preview every week so you always see progress.', [['Clinic booking system', 'Online bookings and SMS reminders for a two-doctor clinic.']]],
  ['Ashan Wickrama', 'Kandy', 'Flutter app developer', 'mobile', ['Flutter', 'Android', 'iPhone'], ['Sinhala', 'English'], 90000, 'I build Android and iPhone apps from one Flutter codebase and handle the store upload. My work includes delivery, class booking and loyalty apps.', [['Tuition class app', 'Timetable, payments record and notices for 400 students.']]],
  ['Fathima Nazeer', 'Batticaloa', 'Android developer', 'mobile', ['Android', 'App store upload'], ['Tamil', 'English'], 60000, 'Android developer with a focus on apps that work well on low-cost phones and weak connections. I write clean code and hand over everything at the end.', []],
  ['Dilshan Fonseka', 'Gampaha', 'Automation and Zapier specialist', 'software', ['Zapier', 'Excel automation', 'AI tools'], ['Sinhala', 'English'], 15000, 'I remove repeated office work: orders from forms to sheets, invoices, reminders and daily reports. Most jobs are finished within a week.', [['Order to invoice flow', 'Facebook orders go to a sheet, an invoice and an SMS without typing.']]],
  ['Sivakumar Pillai', 'Trincomalee', 'POS and stock system developer', 'software', ['POS system', 'Custom system', 'Python'], ['Tamil', 'Sinhala', 'English'], 80000, 'I build billing and stock systems for shops, pharmacies and restaurants, with Sinhala and Tamil bills. Support by phone is included for three months.', []],
  ['Nethmi Jayasuriya', 'Galle', 'Logo and brand designer', 'design', ['Logo', 'Social media posts', 'Packaging'], ['Sinhala', 'English'], 12000, 'I design logos, packaging and post templates for small brands. You get three first ideas, two rounds of changes and all print and web files.', [['Cinnamon export brand', 'Logo, box and label set for a family exporter in Galle.'], ['Surf school posts', 'Thirty Instagram templates the team edits themselves.']]],
  ['Imran Hameed', 'Colombo', 'UI designer for apps and websites', 'design', ['UI design', 'Social media posts'], ['English', 'Tamil', 'Sinhala'], 35000, 'I turn rough ideas into clear app and website screens in Figma. I test each design with real users before I hand it to your developer.', []],
  ['Sanduni Herath', 'Kurunegala', 'Facebook ads and page manager', 'marketing', ['Facebook ads', 'Page management', 'Content writing'], ['Sinhala', 'English'], 20000, 'I run Facebook and Instagram ads for salons, shops and classes. You get a weekly report in simple language that shows cost for each message and order.', [['Bridal salon campaign', 'Six weeks of ads in Sinhala with weekly reports.']]],
  ['Pradeep Selvam', 'Vavuniya', 'Network and cloud engineer', 'it', ['Networks', 'AWS', 'Security check', 'Backups'], ['Tamil', 'English'], 30000, 'I set up office networks, email, backups and AWS servers, and check them for security gaps with your written permission. Remote work island-wide.', []],
  ['Malini Fernando', 'Gampaha', 'O/L Maths and Science teacher', 'ol', ['Mathematics', 'Science'], ['Sinhala', 'English'], 5000, 'I have taught O/L Maths and Science for eleven years. I find the weak topics in the first lesson, then work through past papers week by week.', [['Past paper plan', 'A 12 week past paper plan for Grade 11 students.']], { cat2: 'school', unit: 'month', modes: ['online', 'home', 'tutor'], area: 'Gampaha and Ja-Ela' }],
  ['Kajan Sivapalan', 'Jaffna', 'A/L Physics and Combined Maths tutor', 'al', ['Physics', 'Combined Maths'], ['Tamil', 'English'], 7000, 'Engineering graduate teaching A/L Physics and Combined Maths in Tamil and English medium. Two lessons a week, with homework checked before the next lesson.', [], { unit: 'month', modes: ['online', 'tutor'], area: 'Nallur, Jaffna' }],
  ['Rizna Farook', 'Kandy', 'Spoken English and IELTS trainer', 'lang', ['Spoken English', 'IELTS'], ['English', 'Tamil', 'Sinhala'], 1500, 'I help adults and school leavers speak English with confidence. Lessons are mostly talking, with short notes after each class.', [], { unit: 'hour', modes: ['online'] }],
  ['Dinuka Ranasinghe', 'Colombo', 'Fitness and weight loss coach', 'fitness', ['Weight loss', 'Personal training', 'Healthy eating'], ['Sinhala', 'English'], 8000, 'I coach beginners who want to lose weight slowly and keep it off. You get two live sessions a week, a simple walking plan and help with everyday rice and curry meals.', [], { cat2: 'sports', unit: 'month', modes: ['online', 'home'], area: 'Nugegoda and Maharagama' }],
  ['Supun Madushanka', 'Colombo', 'Programming teacher and Python developer', 'itclass', ['Programming', 'Web development', 'Python'], ['Sinhala', 'English'], 6000, 'I teach programming to beginners and build small Python tools for offices. Students finish one real project in the first two months.', [], { cat2: 'software', unit: 'month', modes: ['online'] }],
];

// years, qualification, place, year, certificate checked
const QUALS = {
  'Kavindu Perera': [6, 'HND in Information Technology', 'SLIIT', 2019], 'Tharshini Rajan': [4, 'BSc in Computer Science', 'University of Jaffna', 2021], 'Ashan Wickrama': [5, 'BSc in Software Engineering', 'University of Kelaniya', 2020],
  'Nethmi Jayasuriya': [7, 'Diploma in Graphic Design', 'AOD, Colombo', 2018], 'Malini Fernando': [11, 'BSc in Mathematics and Teaching Diploma', 'University of Colombo', 2014, true], 'Kajan Sivapalan': [4, 'BSc in Engineering', 'University of Moratuwa', 2022, true],
  'Rizna Farook': [3, 'BA in English', 'University of Peradeniya', 2022], 'Dinuka Ranasinghe': [5, 'Certificate in Personal Training', 'Private institute, Colombo', 2020], 'Supun Madushanka': [2, 'BSc in Computing (final year)', 'University of Sri Jayewardenepura', 2026],
};

export function makeSeed(realNow = Date.now()) {
  let t = realNow - 64 * DAY;
  const st = createStore({ storage: mem(), key: 'x', clock: () => t });
  const at = (daysAgo, hours = 0) => { t = Math.max(t + 1000, realNow - daysAgo * DAY + hours * 3600000); };
  const ph = n => '070000' + String(n).padStart(4, '0');

  st.raw.change((s, id) => { s.users.push({ id: id('u'), role: 'admin', name: 'Admin', phone: '0700000000', district: 'Colombo', at: t, idCheck: 'verified' }); });
  const admin = st.state.users[0].id;
  const ex = EXPERTS.map(([name, district, title, category, skills, languages, rate, bio, work, more = {}], i) => {
    t += 3600000;
    const u = st.signup({ role: 'expert', name, phone: ph(i + 11), district });
    st.saveProfile(u, { name, district, title, category, skills, languages, rate, bio, available: true, trial: i % 3 !== 1, ...more, ...(([years, qtitle, qplace, qyear] = [1]) => ({ years, qtitle, qplace, qyear }))(QUALS[name]) });
    if (QUALS[name]?.[4]) st.raw.change(s => { s.users.find(x => x.id === u).quals[0].state = 'checked'; });
    work.forEach(([title, about]) => st.addPortfolio(u, { title, about }));
    st.admin.expert(admin, u, true);
    return u;
  });
  const [kavindu, tharshini, ashan, , dilshan, siva, nethmi, imran, sanduni, pradeep, malini, kajan] = ex;
  for (const u of [kavindu, nethmi, dilshan, malini, kajan]) { st.requestIdCheck(u); st.admin.idCheck(admin, u, true); }
  const client = (name, n, district, about) => { t += 3600000; const u = st.signup({ role: 'client', name, phone: ph(n), district }); st.saveProfile(u, { name, district, about }); st.raw.change(s => { s.users.find(x => x.id === u).trusted = true; }); return u; };
  const nimali = client('Nimali Gunasekara', 1, 'Colombo', 'Owner of a home bakery and two small shops.');
  const ravi = client('Ravi Chandran', 2, 'Jaffna', 'Runs a dental clinic and a guest house.');
  const zahra = client('Zahra Ismail', 3, 'Kandy', 'Manages a tuition centre with 300 students.');
  const chamila = client('Chamila Wijesinghe', 4, 'Gampaha', 'Parent of two school children.');

  const job = (who, title, category, about, skills, min, max, days) => st.saveProject(who, { title, category, about, skills, min, max, days });
  const bid = (who, p, cover, ms) => st.placeBid(who, p, { cover, milestones: ms.map(([title, amount, days]) => ({ title, amount, days })) });
  const hire = (who, b, scope) => { const x = st.state.bids.find(y => y.id === b), p = st.state.projects.find(y => y.id === x.projectId); const c = st.sendOffer(who, { bidId: b, title: p.title, scope, milestones: x.milestones }); t += 7200000; st.answerOffer(x.expertId, c, true); return c; };
  const ms = (c, i) => st.state.contracts.find(x => x.id === c).milestones[i].id;
  const pay = (who, e, c, i, note) => { st.fund(who, c, ms(c, i)); t += 2 * DAY; st.submitWork(e, c, ms(c, i), note, []); t += 20 * 3600000; st.approve(who, c, ms(c, i)); };

  // Earlier finished work with ratings
  const past = (who, expert, title, amount, mode, stars, text) => { const c = st.sendOffer(who, { expertId: expert, title, scope: 'Agreed in chat before the start.', milestones: [{ title: mode ? 'Month 1' : 'Finished work', amount, days: mode ? 30 : 7 }], mode }); t += 600000; st.answerOffer(expert, c, true); st.fund(who, c, ms(c, 0)); t += 7200000; st.submitWork(expert, c, ms(c, 0), 'All finished as agreed.', []); t += 600000; st.approve(who, c, ms(c, 0)); st.closeContract(who, c); st.review(who, c, { stars, text }); st.review(expert, c, { stars: 5, text: '' }); };
  at(62); past(zahra, malini, 'O/L Science revision month', 5000, 'online', 5, 'She explains slowly and checks homework every week.'); at(60.8); past(nimali, malini, 'Maths lessons for my son', 5500, 'home', 5, 'His test marks went up in the first month.'); at(59.6); past(ravi, malini, 'Grade 9 Maths', 5000, 'online', 5, 'Always on time.');
  past(ravi, kajan, 'Physics paper class', 7000, 'online', 5, 'Clear notes in Tamil and good past paper practice.'); past(ravi, kavindu, 'One-page site for a guest house', 28000, null, 4, 'Good site. The photos took a little longer than planned.'); past(zahra, kavindu, 'Move our old website', 22000, null, 5, 'Nothing was lost and it loads much faster.');

  // Finished: logo
  at(56); let p = job(nimali, 'Logo and cake box design for a home bakery', 'design', 'We sell birthday cakes from home and now supply two shops. We need a logo, a cake box sticker and a small label. Colours should print well on brown card.', ['Logo', 'Packaging'], 15000, 30000, 14);
  at(55); let b = bid(nethmi, p, 'I design packaging for food brands in Galle. I would start with three logo ideas on brown card so you can judge the print colour.', [['Three logo ideas', 9000, 4], ['Final logo and box files', 13000, 6]]);
  at(54); let c = hire(nimali, b, 'Three logo ideas, two rounds of changes, then final logo, sticker and label files for print and web.');
  pay(nimali, nethmi, c, 0, 'Three logo ideas on brown card.'); pay(nimali, nethmi, c, 1, 'Final files for print and web.');
  st.closeContract(nimali, c); st.review(nimali, c, { stars: 5, text: 'Clear ideas and quick changes. The stickers printed exactly as shown.' }); st.review(nethmi, c, { stars: 5, text: 'Knew what she wanted and approved on time.' });

  // Finished: automation
  at(40); p = job(zahra, 'Send class fee reminders automatically each month', 'software', 'We keep student names and fees in Google Sheets. Every month a teacher sends about 300 reminders by hand. We want this to run by itself and mark who has paid.', ['Zapier', 'Excel automation'], 15000, 40000, 10);
  at(39); b = bid(dilshan, p, 'This fits a sheet plus a monthly flow. I will test it with ten parents first, then switch on the full list.', [['Working flow with 10 test students', 12000, 3], ['Full list and training call', 16000, 4]]);
  at(38); c = hire(zahra, b, 'Monthly reminder flow from the fee sheet, a paid or unpaid column, and a 30 minute training call.');
  pay(zahra, dilshan, c, 0, 'Flow is running for ten test students.'); pay(zahra, dilshan, c, 1, 'Full list is live and the call is done.');
  st.closeContract(zahra, c); st.review(zahra, c, { stars: 4, text: 'Works well. The first test took one extra day.' });

  // Tutoring paid month by month
  at(35); p = st.saveProject(chamila, { title: 'O/L Maths tutor for a Grade 11 student', category: 'ol', about: 'Grade 11 student, Sinhala medium. Algebra and geometry are difficult. The exam is in a few months, so past papers matter most. Weekday evenings after 5 are best.', skills: ['Mathematics'], min: 4000, max: 6000, medium: 'Sinhala', mode: 'home', area: 'Ja-Ela', perWeek: 2, months: 3 });
  at(34.5); b = bid(malini, p, 'I teach near Ja-Ela and have Tuesday and Thursday evenings free. I would start with a short test to find the weak topics.', [['Month 1', 5000, 30], ['Month 2', 5000, 30], ['Month 3', 5000, 30]]);
  at(34); const lessons = hire(chamila, b, 'O/L Maths, two lessons a week on Tuesday and Thursday at 5.30 pm, with one past paper checked every week.'); st.fund(chamila, lessons, ms(lessons, 0));

  // Dispute waiting for admin
  at(22); p = job(ravi, 'Set up office network and backups for a dental clinic', 'it', 'Two floors, six computers and an X-ray machine that stores files on one PC. We need stable Wi-Fi, a shared folder and a daily backup that we can check.', ['Networks', 'Backups'], 40000, 80000, 14);
  at(21); b = bid(pradeep, p, 'I have done this for two clinics. I will plan it by video call and guide your cabling person on site.', [['Network plan and setup', 35000, 6], ['Backup and handover', 20000, 4]]);
  at(20); c = hire(ravi, b, 'Network for two floors, one shared folder with passwords, daily backup and a short handover guide.');
  st.fund(ravi, c, ms(c, 0)); at(12); st.submitWork(pradeep, c, ms(c, 0), 'Network is set up on both floors. Test results are in the notes.', []);
  at(9); st.openDispute(ravi, c, ms(c, 0), 'The upper floor Wi-Fi drops every hour. I asked for a visit or a fix and we do not agree on who pays for the extra access point.');

  // Main live contract: one paid, one delivered, one waiting
  at(15); p = job(nimali, 'Website with online cake orders for a bakery', 'web', 'Customers now order by phone and we lose some orders. We need a website with our cake list, an order form with pickup date, and a page where staff see the orders for each day. Sinhala and English pages.', ['WordPress', 'Online shop'], 60000, 120000, 30);
  at(14); b = bid(kavindu, p, 'I built the same kind of ordering site for a bakery in Nugegoda. I would keep the order form to one page so customers finish it on a phone.', [['Design and page list', 20000, 5], ['Website and order form', 45000, 12], ['Launch and staff training', 20000, 5]]);
  at(13.8); bid(tharshini, p, 'I can build this as a small custom system so staff get a daily order list that updates by itself. A preview link comes at the end of week one.', [['Design', 25000, 6], ['Build', 60000, 14], ['Launch', 20000, 4]]);
  at(13); c = hire(nimali, b, 'Website in Sinhala and English, cake list, one-page order form with pickup date, staff page with orders for each day, and one training call.');
  st.fund(nimali, c, ms(c, 0)); at(9); st.submitWork(kavindu, c, ms(c, 0), 'Design for home, cake list and order pages. The form fits on one phone screen.', []); at(8.5); st.approve(nimali, c, ms(c, 0));
  at(8); st.fund(nimali, c, ms(c, 1)); const live = c; 

  // Open projects
  at(5); p = job(zahra, 'Android app for a tuition centre with 300 students', 'mobile', 'Parents ask the same questions every day. We want an app with the timetable, exam marks, notices and fee status. Teachers should be able to post a notice from their phone. Tamil and Sinhala are both needed.', ['Android', 'Flutter'], 150000, 280000, 60);
  at(4.5); b = bid(ashan, p, 'My tuition class app covers most of this already, so the first version can be ready sooner. Marks and fee status would be new work.', [['Screens and test app', 60000, 14], ['Marks and fees', 90000, 20], ['Play Store upload', 30000, 7]]);
  at(4); bid(ex[3], p, 'I build for low-cost phones, which matters for parents. The app will open without data and update when there is a connection.', [['First working app', 80000, 18], ['Full app and upload', 95000, 25]]);
  at(3.9); st.submitWork(malini, lessons, ms(lessons, 0), 'Eight lessons given. Covered algebra, graphs and two past papers.', []); at(3.7); st.approve(chamila, lessons, ms(lessons, 0)); st.fund(chamila, lessons, ms(lessons, 1));
  at(3.5); p = job(ravi, 'Facebook ads for a guest house in Jaffna', 'marketing', 'We have eight rooms and want more local families on weekends. We need photos picked, ads in Tamil and Sinhala, and a weekly report. The ad budget is separate from your fee.', ['Facebook ads', 'Content writing'], 20000, 45000, 30);
  at(3.2); bid(sanduni, p, 'I would run two small ads first, one in each language, and move the budget to the one that brings more messages after five days.', [['Two test ads', 12000, 7], ['Three weeks of ads and reports', 24000, 21]]);
  at(3); const ch = st.openChatForBid(zahra, b); st.sendMessage(zahra, ch, 'Can the app show notices in Tamil and Sinhala side by side?', []); at(2.8); st.sendMessage(ashan, ch, 'Yes. Each parent picks a language once and sees notices in that language.', []);
  
  
  at(2); job(nimali, 'Billing system for two small grocery shops', 'software', 'We need billing with a barcode scanner, stock count for both shops and a daily sales summary on my phone. Bills should print in Sinhala. Staff are not used to computers, so it must be simple.', ['POS system', 'Custom system'], 80000, 160000, 40);
  st.requestPayout(nethmi, { amount: 15000, bank: 'Sampath Bank', last4: '0000' }); // waiting for admin
  at(1.8); p = st.saveProject(ravi, { title: 'A/L Physics tutor, Tamil medium, online', category: 'al', about: 'First year A/L student in Jaffna. Needs help with mechanics and electricity, and wants to understand the theory before past papers. Weekend mornings are best.', skills: ['Physics'], min: 6000, max: 9000, medium: 'Tamil', mode: 'online', perWeek: 2, months: 6 }); at(1.6); bid(kajan, p, 'I teach Physics in Tamil medium online every weekend. I would spend the first two weeks on mechanics, then move to electricity.', Array.from({ length: 6 }, (_, i) => [`Month ${i + 1}`, 7000, 30]));
  at(1.55); st.saveProject(nimali, { title: 'Weight loss coach, online, evenings', category: 'fitness', about: 'I sit most of the day and want to get fitter and lose weight in a healthy way. I am a beginner and need short home workouts without equipment. Evenings after 7 are best.', skills: ['Weight loss'], min: 5000, max: 9000, medium: 'Sinhala', mode: 'online', perWeek: 3, months: 3 });
  at(1.5); job(ravi, 'Redesign the booking screens of our clinic app', 'design', 'Patients stop at the second booking screen. We want new Figma screens for booking, reminders and doctor profile, and advice on what to remove.', ['UI design'], 30000, 60000, 14);
  // The live contract: work delivered, waiting for the client
  at(1.2); st.submitWork(kavindu, live, ms(live, 1), 'The website is ready to test. Place a test order from the order page, then open the staff page to see it.', []);
  const th = st.state.contracts.find(x => x.id === live).threadId; at(1); st.sendMessage(kavindu, th, 'Good morning. The site is ready for you to test. Please try one order with tomorrow as the pickup date.', []); at(.9); st.sendMessage(nimali, th, 'Thank you. I will check it with my staff this evening.', []);
  at(.8); st.saveProject(chamila, { title: 'Grade 5 scholarship tutor at home', category: 'school', about: 'Looking for a patient tutor for the Grade 5 scholarship exam, Sinhala medium. Paper practice and Tamil as a second language would help. Saturday mornings are best.', skills: ['Scholarship exam'], min: 4000, max: 7000, medium: 'Sinhala', mode: 'home', area: 'Ja-Ela', perWeek: 1, months: 4 });
  at(.6); job(zahra, 'Fix a slow WordPress site for a tuition centre', 'web', 'Our site takes more than ten seconds to open on a phone and sometimes shows an error. Please find the cause, fix it and tell us how to keep it fast.', ['WordPress', 'Website repair'], 10000, 25000, 5);

  // A finished free trial by a new client: the review waits for the team
  at(.5); const saman = st.signup({ role: 'client', name: 'Saman Kumara', phone: ph(5), district: 'Colombo' }), tr = st.askTrial(saman, ex.at(-1), { topic: 'I am new to programming and want to try Python.', when: 'Evenings after 7', mode: 'online' });
  st.answerOffer(ex.at(-1), tr, true); t += 3600000; st.submitWork(ex.at(-1), tr, ms(tr, 0), 'One hour on Python basics. He wrote his first small program.', []); st.approve(saman, tr, ms(tr, 0)); st.review(saman, tr, { stars: 5, text: 'Very patient. I understood loops on the first day.' });

  // Waiting for admin approval
  at(.4); const w = st.signup({ role: 'expert', name: 'Yasith Bandara', phone: ph(30), district: 'Matara' });
  st.saveProfile(w, { name: 'Yasith Bandara', district: 'Matara', title: 'Video editor for social media', category: 'video', skills: ['Video editing'], languages: ['Sinhala'], rate: 8000, trial: true, bio: 'I edit short videos with captions in Sinhala for shops, classes and events. Most clips are ready in two days.', available: true });

  const s = st.state; s.notes.forEach(n => { if (n.at < realNow - 3 * DAY) n.read = true; });
  s.threads.forEach(x => { x.seen[x.clientId] = x.seen[x.clientId] || realNow - 3 * DAY; x.seen[x.expertId] = x.seen[x.expertId] || realNow - 3 * DAY; });
  s.demo = { client: nimali, expert: kavindu, admin }; s.offset = 0;
  return s;
}

// Prototype helper: lets one person test hiring without waiting for real experts.
export function addSampleBids(st, pid) {
  const p = st.state.projects.find(x => x.id === pid);
  const free = st.state.users.filter(u => u.role === 'expert' && u.status === 'approved' && !u.suspended && !st.state.bids.some(b => b.projectId === pid && b.expertId === u.id && b.status !== 'withdrawn') && st.bidsLeft(u.id) > 0);
  const fits = u => (u.cats || [u.category]).includes(p.category);
  const pick = [...free.filter(u => fits(u)), ...free.filter(u => !fits(u))].slice(0, 3);
  const round = n => Math.max(500, Math.round(n / 500) * 500);
  pick.forEach((u, i) => {
    const sum = p.min + (p.max - p.min) * [.35, .7, .95][i], d = n => Math.max(1, Math.round(p.days * n));
    st.placeBid(u.id, pid, { cover: `Sample bid. I would like to work on "${p.title}". I would start with a short plan for you to check, then follow the steps below.`,
      milestones: p.teach ? Array.from({ length: p.teach.months }, (_, k) => ({ title: `Month ${k + 1}`, amount: round(sum), days: 30 })) : [{ title: 'Plan and first version', amount: round(sum * .4), days: d(.35) }, { title: 'Finished work', amount: round(sum * .6), days: d(.5) }] });
  });
  return pick.length;
}
