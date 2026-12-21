// Partner and family mode: text written for the husband (or her mother/guardian), and the link code.
// NOTE: DRAFT text. The week-by-week partner advice must be checked by the reviewing consultant,
// and the Sinhala and Tamil by a native speaker, before public release.
//
// Link code: the mother's phone makes a short code (e.g. K7QM-2XA) from her due date (or baby's
// birth date) and her admission date. Nothing is sent to a server: the code itself carries the dates,
// so it works offline. If her dates change, she sends a new code.
// Later, when accounts are switched on, the same screen can link the two accounts so they stay in sync.

(function () {
  "use strict";
  var A = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O or 1/I, so it is easy to read out on the phone
  var DAY = 86400000, BASE = Date.UTC(2020, 0, 1);
  function dayNum(s) { var p = String(s || "").split("-"); if (p.length !== 3) return null; return Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - BASE) / DAY); }
  function fromDay(n) { var d = new Date(BASE + n * DAY); return d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + d.getUTCDate()).slice(-2); }
  function enc(n, len) { var s = ""; for (var i = 0; i < len; i++) { s = A[n % 32] + s; n = Math.floor(n / 32); } return s; }
  function dec(s) { var n = 0; for (var i = 0; i < s.length; i++) { var v = A.indexOf(s[i]); if (v < 0) return -1; n = n * 32 + v; } return n; }
  // odd weights: any single mistyped letter changes the last letter, so the code is refused
  function check(s) { var c = 7; for (var i = 0; i < s.length; i++) c = (c + A.indexOf(s[i]) * (2 * i + 1)) % 32; return A[c]; }

  // info: { stage: "pregnant"|"postpartum", edd: "YYYY-MM-DD", admit: "YYYY-MM-DD"|"" , babyDob: "YYYY-MM-DD" }
  function makeCode(info) {
    var born = info.stage === "postpartum", d = dayNum(born ? info.babyDob : info.edd);
    if (d == null || d < 0 || d >= 32768) return "";
    var a = 0;
    if (!born && info.admit) { var ad = dayNum(info.admit) - d + 200; if (ad > 0 && ad < 1024) a = ad; }
    var body = (born ? "B" : "P") + enc(d, 3) + enc(a, 2);
    body += check(body);
    return body.slice(0, 4) + "-" + body.slice(4);
  }
  function readCode(raw) {
    var s = String(raw || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
    if (s.length !== 7 || (s[0] !== "P" && s[0] !== "B") || check(s.slice(0, 6)) !== s[6]) return null;
    var d = dec(s.slice(1, 4)), a = dec(s.slice(4, 6)); if (d < 0 || a < 0) return null;
    if (s[0] === "B") return { stage: "postpartum", babyDob: fromDay(d), code: s.slice(0, 4) + "-" + s.slice(4) };
    return { stage: "pregnant", edd: fromDay(d), admit: a ? fromDay(d + a - 200) : "", code: s.slice(0, 4) + "-" + s.slice(4) };
  }

  var T = {
    en: {
      whoQ: "Who will use this app?",
      whoMom: "I'm the mother", whoMomSub: "Pregnant, planning, or I have had my baby",
      whoPartner: "I'm her husband or partner", whoPartnerSub: "Follow her pregnancy and learn how to help",
      whoFamily: "I'm family", whoFamilySub: "Her mother, father or guardian",
      roleLbl: "Who uses this app",
      linkT: "Link to her app",
      linkSub: "Ask her to open MaCare, go to Care › Link husband or family, and send you her code.",
      codeLbl: "Her code", codePh: "e.g. K7QM-2XA", herName: "Her name (optional)", linkBtn: "Link",
      noCode: "She doesn't have the app. I'll enter her dates",
      badCode: "This code is not right. Check it with her and try again.",
      linked: "Linked to {n}", linkedNoName: "Linked to her app", linkDone: "Linked. You are now following week {w}.", linkDoneBaby: "Linked. Her baby's age is now on your Home.",
      relink: "Enter a new code", partnerChanged: "If her due date or admission date changes, ask her for the new code.",
      forYou: "This week for you", herBody: "What she's going through", howHelp: "How you can help", atClinic: "At the clinic",
      qaLink: "Link family", careLinkMom: "Link husband or family", careLinkMomSub: "Share your week with them",
      shareT: "Share with your husband or family",
      shareSub: "They see your week, the danger signs, clinic visits and the hospital bag, with advice written for them. Only your due date and admission date are shared. Nothing else leaves your phone.",
      yourCode: "Your code", shareWa: "Send on WhatsApp", copy: "Copy code", copied: "Copied",
      codeChange: "If your due date or admission date changes, send the new code again.",
      needDates: "Add your due date first (Care › Profile), then your code will show here.",
      waMsg: "I'm using MaCare for my pregnancy. Open this link to follow my week, or type my code in the app: {c}\n{u}",
      ppT: "After birth: how you can help", ppSub: "The first weeks at home",
      dPartner: "Ask her, and tap every sign she has now. If any red sign, take her to hospital now.",
      dueFor: "{n}'s due date",
      pvLine: "The link code holds only the due date and admission date (or the baby's birth date). It is shared only when you send it.",
      draft: "Draft advice for husbands and family. To be checked by our consultant before launch."
    },
    si: {
      whoQ: "මෙම යෙදුම භාවිතා කරන්නේ කවුද?",
      whoMom: "මම මව", whoMomSub: "ගැබිනි, සැලසුම් කරමින්, හෝ මගේ දරුවා ඉපදී ඇත",
      whoPartner: "මම ඇගේ සැමියා / සහකරු", whoPartnerSub: "ඇගේ ගැබ් කාලය අනුගමනය කර, උදව් කරන හැටි ඉගෙන ගන්න",
      whoFamily: "මම පවුලේ කෙනෙක්", whoFamilySub: "ඇගේ මව, පියා හෝ භාරකරු",
      roleLbl: "මෙම යෙදුම භාවිතා කරන්නේ",
      linkT: "ඇගේ යෙදුමට සම්බන්ධ වන්න",
      linkSub: "MaCare විවෘත කර, රැකවරණය › සැමියා හෝ පවුල සම්බන්ධ කරන්න වෙත ගොස්, ඇගේ කේතය ඔබට එවන්න කියා ඇයට කියන්න.",
      codeLbl: "ඇගේ කේතය", codePh: "උදා: K7QM-2XA", herName: "ඇගේ නම (අවශ්‍ය නම්)", linkBtn: "සම්බන්ධ කරන්න",
      noCode: "ඇය ළඟ යෙදුම නැත. මම ඇගේ දින ඇතුළත් කරමි",
      badCode: "මෙම කේතය නිවැරදි නැත. ඇය සමඟ පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
      linked: "{n} සමඟ සම්බන්ධයි", linkedNoName: "ඇගේ යෙදුමට සම්බන්ධයි", linkDone: "සම්බන්ධ විය. ඔබ දැන් සතිය {w} අනුගමනය කරයි.", linkDoneBaby: "සම්බන්ධ විය. ඇගේ දරුවාගේ වයස දැන් ඔබේ මුල් පිටුවේ ඇත.",
      relink: "නව කේතයක් ඇතුළත් කරන්න", partnerChanged: "ඇගේ ප්‍රසව දිනය හෝ රෝහලට ඇතුළත් වන දිනය වෙනස් වුවහොත්, නව කේතය ඉල්ලන්න.",
      forYou: "මෙම සතියේ ඔබට", herBody: "ඇය අත්විඳින දේ", howHelp: "ඔබට උදව් කළ හැකි ආකාරය", atClinic: "සායනයේදී",
      qaLink: "පවුල සම්බන්ධ කරන්න", careLinkMom: "සැමියා හෝ පවුල සම්බන්ධ කරන්න", careLinkMomSub: "ඔබේ සතිය ඔවුන් සමඟ බෙදාගන්න",
      shareT: "ඔබේ සැමියා හෝ පවුල සමඟ බෙදාගන්න",
      shareSub: "ඔවුන්ට ඔබේ සතිය, අනතුරු ලක්ෂණ, සායන දින සහ රෝහල් බෑගය, ඔවුන් සඳහාම ලියූ උපදෙස් සමඟ පෙනේ. බෙදාගන්නේ ඔබේ ප්‍රසව දිනය සහ රෝහලට ඇතුළත් වන දිනය පමණි. වෙනත් කිසිවක් ඔබේ දුරකථනයෙන් පිටතට නොයයි.",
      yourCode: "ඔබේ කේතය", shareWa: "WhatsApp හරහා යවන්න", copy: "කේතය පිටපත් කරන්න", copied: "පිටපත් කළා",
      codeChange: "ඔබේ ප්‍රසව දිනය හෝ ඇතුළත් වන දිනය වෙනස් වුවහොත්, නව කේතය නැවත යවන්න.",
      needDates: "පළමුව ඔබේ ප්‍රසව දිනය එක් කරන්න (රැකවරණය › පැතිකඩ). එවිට ඔබේ කේතය මෙහි පෙනේ.",
      waMsg: "මම මගේ ගැබ් කාලය සඳහා MaCare භාවිතා කරනවා. මගේ සතිය අනුගමනය කිරීමට මෙම සබැඳිය විවෘත කරන්න, නැතහොත් යෙදුමේ මගේ කේතය ඇතුළත් කරන්න: {c}\n{u}",
      ppT: "දරු ප්‍රසූතියෙන් පසු: ඔබට උදව් කළ හැකි ආකාරය", ppSub: "නිවසේ පළමු සති",
      dPartner: "ඇගෙන් අසා, ඇයට දැන් ඇති සෑම ලක්ෂණයක්ම ඔබන්න. රතු ලක්ෂණයක් තිබේ නම්, දැන්ම ඇය රෝහලට රැගෙන යන්න.",
      dueFor: "{n}ගේ ප්‍රසව දිනය",
      pvLine: "සම්බන්ධ කිරීමේ කේතයේ ඇත්තේ ප්‍රසව දිනය සහ ඇතුළත් වන දිනය (හෝ දරුවාගේ උපන් දිනය) පමණි. එය බෙදාගන්නේ ඔබ එය යවන විට පමණි.",
      draft: "සැමියන් සහ පවුල සඳහා කෙටුම්පත් උපදෙස්. නිකුත් කිරීමට පෙර අපගේ විශේෂඥ වෛද්‍යවරයා විසින් පරීක්ෂා කළ යුතුය."
    },
    ta: {
      whoQ: "இந்த ஆப்பை யார் பயன்படுத்துவார்கள்?",
      whoMom: "நான் தாய்", whoMomSub: "கர்ப்பமாக உள்ளேன், திட்டமிடுகிறேன், அல்லது குழந்தை பிறந்துவிட்டது",
      whoPartner: "நான் அவரது கணவர் / துணைவர்", whoPartnerSub: "அவரது கர்ப்ப காலத்தைப் பின்தொடர்ந்து, எப்படி உதவுவது என்று அறியுங்கள்",
      whoFamily: "நான் குடும்ப உறுப்பினர்", whoFamilySub: "அவரது தாய், தந்தை அல்லது பாதுகாவலர்",
      roleLbl: "இந்த ஆப்பைப் பயன்படுத்துபவர்",
      linkT: "அவரது ஆப்புடன் இணையுங்கள்",
      linkSub: "MaCare-ஐத் திறந்து, பராமரிப்பு › கணவர் அல்லது குடும்பத்தை இணைக்கவும் என்பதற்குச் சென்று, அவரது குறியீட்டை உங்களுக்கு அனுப்பச் சொல்லுங்கள்.",
      codeLbl: "அவரது குறியீடு", codePh: "எ.கா. K7QM-2XA", herName: "அவரது பெயர் (விரும்பினால்)", linkBtn: "இணைக்கவும்",
      noCode: "அவரிடம் ஆப் இல்லை. நான் அவரது தேதிகளை உள்ளிடுகிறேன்",
      badCode: "இந்தக் குறியீடு சரியில்லை. அவரிடம் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
      linked: "{n} உடன் இணைக்கப்பட்டுள்ளது", linkedNoName: "அவரது ஆப்புடன் இணைக்கப்பட்டுள்ளது", linkDone: "இணைக்கப்பட்டது. நீங்கள் இப்போது வாரம் {w}-ஐப் பின்தொடர்கிறீர்கள்.", linkDoneBaby: "இணைக்கப்பட்டது. அவரது குழந்தையின் வயது இப்போது உங்கள் முகப்பில் உள்ளது.",
      relink: "புதிய குறியீட்டை உள்ளிடவும்", partnerChanged: "அவரது பிரசவ தேதி அல்லது மருத்துவமனை அனுமதி தேதி மாறினால், புதிய குறியீட்டைக் கேளுங்கள்.",
      forYou: "இந்த வாரம் உங்களுக்கு", herBody: "அவர் அனுபவிப்பவை", howHelp: "நீங்கள் எப்படி உதவலாம்", atClinic: "கிளினிக்கில்",
      qaLink: "குடும்பத்தை இணைக்க", careLinkMom: "கணவர் அல்லது குடும்பத்தை இணைக்கவும்", careLinkMomSub: "உங்கள் வாரத்தை அவர்களுடன் பகிருங்கள்",
      shareT: "உங்கள் கணவர் அல்லது குடும்பத்துடன் பகிருங்கள்",
      shareSub: "அவர்கள் உங்கள் வாரம், ஆபத்து அறிகுறிகள், கிளினிக் வருகைகள், மருத்துவமனைப் பை ஆகியவற்றை அவர்களுக்காக எழுதப்பட்ட ஆலோசனைகளுடன் காண்பார்கள். உங்கள் பிரசவ தேதியும் மருத்துவமனை அனுமதி தேதியும் மட்டுமே பகிரப்படும். வேறு எதுவும் உங்கள் தொலைபேசியை விட்டு வெளியேறாது.",
      yourCode: "உங்கள் குறியீடு", shareWa: "WhatsApp-இல் அனுப்பவும்", copy: "குறியீட்டை நகலெடுக்கவும்", copied: "நகலெடுக்கப்பட்டது",
      codeChange: "உங்கள் பிரசவ தேதி அல்லது அனுமதி தேதி மாறினால், புதிய குறியீட்டை மீண்டும் அனுப்பவும்.",
      needDates: "முதலில் உங்கள் பிரசவ தேதியைச் சேர்க்கவும் (பராமரிப்பு › சுயவிவரம்). பிறகு உங்கள் குறியீடு இங்கே தெரியும்.",
      waMsg: "நான் என் கர்ப்ப காலத்திற்கு MaCare பயன்படுத்துகிறேன். என் வாரத்தைப் பின்தொடர இந்த இணைப்பைத் திறக்கவும், அல்லது ஆப்பில் என் குறியீட்டை உள்ளிடவும்: {c}\n{u}",
      ppT: "பிரசவத்திற்குப் பின்: நீங்கள் எப்படி உதவலாம்", ppSub: "வீட்டில் முதல் வாரங்கள்",
      dPartner: "அவரிடம் கேட்டு, இப்போது அவருக்கு உள்ள ஒவ்வொரு அறிகுறியையும் அழுத்துங்கள். சிவப்பு அறிகுறி இருந்தால், உடனே அவரை மருத்துவமனைக்கு அழைத்துச் செல்லுங்கள்.",
      dueFor: "{n} அவர்களின் பிரசவ தேதி",
      pvLine: "இணைப்புக் குறியீட்டில் பிரசவ தேதியும் அனுமதி தேதியும் (அல்லது குழந்தையின் பிறந்த தேதி) மட்டுமே உள்ளன. நீங்கள் அனுப்பும்போது மட்டுமே அது பகிரப்படும்.",
      draft: "கணவர்களுக்கும் குடும்பத்தினருக்குமான வரைவு ஆலோசனை. வெளியிடுவதற்கு முன் எங்கள் மகப்பேறு நிபுணர் சரிபார்க்க வேண்டும்."
    }
  };

  // Week by week, written for him: what she is going through, and how he can help. Same week ranges as content.js.
  var WEEKS = {
    en: [
      { from: 4, to: 8, her: "Her hormones are rising fast. She may feel very tired and sick (often in the morning), and need to pass urine often. Strong smells can make her vomit.",
        help: "Let her rest and take over some cooking and housework. Keep small snacks like biscuits near her, and remind her to take folic acid every day. Go with her to register with the PHM midwife." },
      { from: 9, to: 13, her: "Nausea is often at its worst now and usually eases by week 12 to 14. She may feel worried until the first scan.",
        help: "Go with her for the dating scan and booking blood tests. Bring water and snacks to the clinic. If she vomits many times a day and cannot keep fluids down, take her to a doctor." },
      { from: 14, to: 17, her: "Many mothers feel more energy now. Her belly starts to show, and skin changes such as a dark line on the belly are normal.",
        help: "Make sure she gets iron and calcium tablets from the clinic, and help her take them at different times of day. Plan good meals together: leafy greens, parippu, fish, eggs and fruit. Remind her about the tetanus (aTd) vaccine." },
      { from: 18, to: 22, her: "She may feel the baby move for the first time. Backache and pulling pains at the sides of the belly are common.",
        help: "Go with her for the anomaly scan if you can. Do the heavy lifting, such as water buckets and gas cylinders. Put your hand on her belly; in a few weeks you may feel the kicks too." },
      { from: 23, to: 27, her: "The womb is growing fast. She may have heartburn, leg cramps and trouble sleeping.",
        help: "Give her an extra pillow so she can sleep on her side. Small, frequent meals help heartburn. The sugar test (OGTT) is often done now: help her get there without eating, and bring food for afterwards." },
      { from: 28, to: 31, her: "The third trimester begins. She tires easily, gets short of breath, and her feet may swell a little.",
        help: "Learn the danger signs in this app. Sudden swelling of the face or hands, a bad headache or blurred vision need the hospital the same day. Ask her every day if the baby is moving as usual. Clinic visits are more often now; go with her when you can." },
      { from: 32, to: 35, her: "She feels heavy and uncomfortable, and sleep is hard. She may be worried about the birth.",
        help: "Pack the hospital bag together using the list in this app. Plan how you will reach the hospital by day or night, and save a three-wheeler or taxi number. Keep money and her pregnancy record book ready." },
      { from: 36, to: 40, her: "Labour can start any day now. She may feel tightenings, pressure low in the pelvis, and be very tired.",
        help: "Keep your phone charged and stay reachable. Learn the contraction timer in this app. Go to hospital at once if her waters break, she bleeds, or the baby moves less. Do not leave her alone for long." },
      { from: 41, to: 42, her: "She is past her due date and may be tired of waiting and anxious.",
        help: "Make sure she goes to every clinic check; the doctors may plan to start labour. Keep the bag in the vehicle. If the baby moves less, go to hospital now." }
    ],
    si: [
      { from: 4, to: 8, her: "ඇගේ හෝමෝන වේගයෙන් ඉහළ යයි. ඇයට දැඩි වෙහෙස, ඔක්කාරය (බොහෝවිට උදෑසන) සහ නිතර මුත්‍රා කිරීමට යාමට සිදු විය හැක. තද සුවඳ නිසා ඇයට වමනය යා හැක.",
        help: "ඇයට විවේක ගැනීමට ඉඩ දී, ඉවීම සහ ගෙදර වැඩ කොටසක් ඔබ භාර ගන්න. බිස්කට් වැනි කුඩා කෑම ඇය ළඟින් තබන්න, සහ දිනපතා ෆෝලික් අම්ලය (folic acid) ගැනීමට මතක් කරන්න. පවුල් සෞඛ්‍ය සේවා නිලධාරිනිය (PHM) වෙත ලියාපදිංචි වීමට ඇය සමඟ යන්න." },
      { from: 9, to: 13, her: "ඔක්කාරය බොහෝවිට දැන් වැඩිම වන අතර, සාමාන්‍යයෙන් සති 12 සිට 14 වන විට අඩු වේ. පළමු ස්කෑන් පරීක්ෂණය තෙක් ඇය කනස්සල්ලෙන් සිටිය හැක.",
        help: "දින නිර්ණය ස්කෑන් පරීක්ෂණයට (dating scan) සහ ලියාපදිංචි රුධිර පරීක්ෂණවලට ඇය සමඟ යන්න. සායනයට වතුර සහ කෑම රැගෙන යන්න. ඇය දිනකට බොහෝ වාර වමනය කරමින් දියර පවා රඳවා ගත නොහැකි නම්, වෛද්‍යවරයෙකු වෙත රැගෙන යන්න." },
      { from: 14, to: 17, her: "බොහෝ මව්වරුන්ට දැන් වැඩි ශක්තියක් දැනේ. ඇගේ බඩ පෙනෙන්නට පටන් ගනී; බඩේ අඳුරු ඉරක් වැනි සමේ වෙනස්කම් සාමාන්‍යයි.",
        help: "සායනයෙන් යකඩ (iron) සහ කැල්සියම් පෙති ලැබෙන බවට වග බලාගෙන, ඒවා දවසේ වෙනස් වේලාවල ගැනීමට උදව් කරන්න. කොළ වර්ග, පරිප්පු, මාළු, බිත්තර සහ පලතුරු සහිත හොඳ ආහාර එකට සැලසුම් කරන්න. පිටගැස්ම (aTd) එන්නත ගැන මතක් කරන්න." },
      { from: 18, to: 22, her: "ඇයට පළමු වතාවට දරුවාගේ චලනයන් දැනිය හැක. කොන්දේ වේදනාව සහ බඩේ දෙපැත්තේ ඇදෙන වේදනා සාමාන්‍යයි.",
        help: "හැකි නම් විෂමතා ස්කෑන් පරීක්ෂණයට (anomaly scan) ඇය සමඟ යන්න. වතුර බාල්දි, ගෑස් සිලින්ඩර වැනි බර දේ ඔබ ඔසවන්න. ඇගේ බඩ මත ඔබේ අත තබන්න; සති කිහිපයකින් ඔබටත් දරුවාගේ පහරවල් දැනෙනු ඇත." },
      { from: 23, to: 27, her: "ගර්භාෂය වේගයෙන් වැඩෙයි. ඇයට පපුවේ දැවිල්ල, කකුල් පෙරළීම් සහ නින්ද යාමේ අපහසුතා ඇති විය හැක.",
        help: "ඇලයට නිදා ගැනීමට අමතර කොට්ටයක් දෙන්න. කුඩා, නිතර ආහාර වේල් පපුවේ දැවිල්ලට උදව් වේ. සීනි පරීක්ෂණය (OGTT) බොහෝවිට දැන් කරයි: කෑමක් නොගෙන එහි යාමට උදව් කර, පසුව කෑමට ආහාර රැගෙන යන්න." },
      { from: 28, to: 31, her: "තුන්වන ත්‍රෛමාසිකය ආරම්භ වේ. ඇය ඉක්මනින් වෙහෙසට පත් වේ, හුස්ම හිර වේ, සහ පාද මඳක් ඉදිමිය හැක.",
        help: "මෙම යෙදුමේ ඇති අනතුරු ලක්ෂණ ඉගෙන ගන්න. මුහුණ හෝ අත් හදිසියේ ඉදිමීම, දරුණු හිසරදය හෝ පෙනීම බොඳ වීම සඳහා එදිනම රෝහලට යා යුතුය. දරුවා සුපුරුදු පරිදි සෙලවෙනවාදැයි දිනපතා ඇගෙන් අසන්න. සායන වාර දැන් වැඩියි; හැකි සෑම විටම ඇය සමඟ යන්න." },
      { from: 32, to: 35, her: "ඇයට බර සහ අපහසුතාවක් දැනේ, නින්ද යාම අමාරුයි. දරු ප්‍රසූතිය ගැන ඇය කනස්සල්ලෙන් සිටිය හැක.",
        help: "මෙම යෙදුමේ ලැයිස්තුව භාවිතා කර රෝහල් බෑගය එකට අසුරන්න. දිවා රෑ දෙකේම රෝහලට යන ආකාරය සැලසුම් කර, ත්‍රීරෝද රථයක හෝ කුලී රථයක අංකයක් සුරකින්න. මුදල් සහ ඇගේ ගර්භණී වාර්තා පොත සූදානම්ව තබන්න." },
      { from: 36, to: 40, her: "ඕනෑම දිනෙක ප්‍රසව වේදනා ආරම්භ විය හැක. ඇයට බඩ තද වීම්, ශ්‍රෝණියේ පහළ පීඩනය සහ දැඩි වෙහෙස දැනිය හැක.",
        help: "ඔබේ දුරකථනය ආරෝපණය කර, සැමවිටම සම්බන්ධ කර ගත හැකිව සිටින්න. මෙම යෙදුමේ ප්‍රසව වේදනා කාල ගණකය ඉගෙන ගන්න. ඇගේ ජලය බිඳුනොත්, ලේ ගියොත්, හෝ දරුවාගේ චලනය අඩු වුවොත් වහාම රෝහලට යන්න. ඇය දිගු වේලාවක් තනිව තබන්න එපා." },
      { from: 41, to: 42, her: "ඇය ප්‍රසව දිනය පසු කර ඇති අතර, බලා සිටීමෙන් වෙහෙසට පත්ව කනස්සල්ලෙන් සිටිය හැක.",
        help: "සෑම සායන පරීක්ෂණයකටම ඇය යන බවට වග බලා ගන්න; වෛද්‍යවරු ප්‍රසව වේදනා ආරම්භ කිරීමට සැලසුම් කළ හැක. බෑගය වාහනයේ තබන්න. දරුවාගේ චලනය අඩු නම්, දැන්ම රෝහලට යන්න." }
    ],
    ta: [
      { from: 4, to: 8, her: "அவரது ஹார்மோன்கள் வேகமாக அதிகரிக்கின்றன. அவருக்குக் கடுமையான களைப்பு, குமட்டல் (பெரும்பாலும் காலையில்), அடிக்கடி சிறுநீர் கழித்தல் இருக்கலாம். கடுமையான வாசனைகள் வாந்தியை ஏற்படுத்தலாம்.",
        help: "அவரை ஓய்வெடுக்க விடுங்கள்; சமையல் மற்றும் வீட்டு வேலைகளில் சிலவற்றை நீங்கள் ஏற்றுக்கொள்ளுங்கள். பிஸ்கட் போன்ற சிறு உணவுகளை அவர் அருகில் வையுங்கள், தினமும் ஃபோலிக் அமிலம் (folic acid) எடுக்க நினைவூட்டுங்கள். குடும்ப நல உத்தியோகத்தரிடம் (PHM) பதிவு செய்ய அவருடன் செல்லுங்கள்." },
      { from: 9, to: 13, her: "குமட்டல் பெரும்பாலும் இப்போது அதிகமாக இருக்கும், பொதுவாக 12 முதல் 14 வாரங்களில் குறையும். முதல் ஸ்கேன் வரை அவர் கவலையாக இருக்கலாம்.",
        help: "தேதி நிர்ணய ஸ்கேன் (dating scan) மற்றும் பதிவு இரத்தப் பரிசோதனைகளுக்கு அவருடன் செல்லுங்கள். கிளினிக்கிற்குத் தண்ணீரும் உணவும் எடுத்துச் செல்லுங்கள். அவர் நாளுக்குப் பல முறை வாந்தி எடுத்து, திரவங்களைக் கூட உட்கொள்ள முடியாவிட்டால், மருத்துவரிடம் அழைத்துச் செல்லுங்கள்." },
      { from: 14, to: 17, her: "பல தாய்மார்கள் இப்போது அதிக சக்தியை உணர்கிறார்கள். அவரது வயிறு தெரியத் தொடங்கும்; வயிற்றில் கருமையான கோடு போன்ற தோல் மாற்றங்கள் சாதாரணமானவை.",
        help: "கிளினிக்கில் இரும்புச்சத்து (iron) மற்றும் கல்சியம் மாத்திரைகள் கிடைப்பதை உறுதிசெய்து, அவற்றை நாளின் வெவ்வேறு நேரங்களில் எடுக்க உதவுங்கள். கீரை, பருப்பு, மீன், முட்டை, பழங்கள் கொண்ட நல்ல உணவுகளை ஒன்றாகத் திட்டமிடுங்கள். ஏற்புவலி (aTd) தடுப்பூசி பற்றி நினைவூட்டுங்கள்." },
      { from: 18, to: 22, her: "அவர் முதல் முறையாகக் குழந்தையின் அசைவை உணரலாம். முதுகுவலியும் வயிற்றின் பக்கங்களில் இழுக்கும் வலியும் பொதுவானவை.",
        help: "முடிந்தால் குறைபாடு கண்டறியும் ஸ்கேனுக்கு (anomaly scan) அவருடன் செல்லுங்கள். தண்ணீர் வாளி, எரிவாயு சிலிண்டர் போன்ற கனமான பொருட்களை நீங்களே தூக்குங்கள். அவரது வயிற்றில் கை வையுங்கள்; சில வாரங்களில் நீங்களும் குழந்தையின் உதைகளை உணரலாம்." },
      { from: 23, to: 27, her: "கருப்பை வேகமாக வளர்கிறது. அவருக்கு நெஞ்செரிச்சல், கால் பிடிப்பு, தூக்கமின்மை இருக்கலாம்.",
        help: "பக்கவாட்டில் தூங்க அவருக்குக் கூடுதல் தலையணை கொடுங்கள். சிறிய, அடிக்கடி உணவுகள் நெஞ்செரிச்சலுக்கு உதவும். சர்க்கரைப் பரிசோதனை (OGTT) பெரும்பாலும் இப்போது செய்யப்படும்: சாப்பிடாமல் அங்கு செல்ல உதவி, பிறகு சாப்பிட உணவு எடுத்துச் செல்லுங்கள்." },
      { from: 28, to: 31, her: "மூன்றாம் மும்மாதம் தொடங்குகிறது. அவர் எளிதில் களைப்படைவார், மூச்சு வாங்கலாம், பாதங்கள் சற்று வீங்கலாம்.",
        help: "இந்த ஆப்பில் உள்ள ஆபத்து அறிகுறிகளைக் கற்றுக்கொள்ளுங்கள். முகம் அல்லது கைகள் திடீரென வீங்குதல், கடுமையான தலைவலி அல்லது பார்வை மங்குதல் ஏற்பட்டால் அதே நாளில் மருத்துவமனைக்குச் செல்ல வேண்டும். குழந்தை வழக்கம் போல் அசைகிறதா என்று தினமும் அவரிடம் கேளுங்கள். கிளினிக் வருகைகள் இப்போது அடிக்கடி இருக்கும்; முடிந்தவரை அவருடன் செல்லுங்கள்." },
      { from: 32, to: 35, her: "அவர் கனமாகவும் அசௌகரியமாகவும் உணர்வார், தூங்குவது கடினம். பிரசவம் பற்றி அவர் கவலைப்படலாம்.",
        help: "இந்த ஆப்பில் உள்ள பட்டியலைப் பயன்படுத்தி மருத்துவமனைப் பையை ஒன்றாகத் தயார் செய்யுங்கள். இரவோ பகலோ மருத்துவமனைக்கு எப்படிச் செல்வது என்று திட்டமிட்டு, ஒரு முச்சக்கர வண்டி அல்லது டாக்ஸி எண்ணைச் சேமியுங்கள். பணத்தையும் அவரது கர்ப்ப பதிவேட்டையும் தயாராக வையுங்கள்." },
      { from: 36, to: 40, her: "எந்த நாளிலும் பிரசவ வலி தொடங்கலாம். அவருக்கு வயிறு இறுகுதல், இடுப்பின் கீழ் அழுத்தம், அதிக களைப்பு இருக்கலாம்.",
        help: "உங்கள் தொலைபேசியை சார்ஜ் செய்து, எப்போதும் தொடர்பில் இருங்கள். இந்த ஆப்பில் உள்ள பிரசவ வலி நேரக் கணிப்பானைக் கற்றுக்கொள்ளுங்கள். பனிக்குடம் உடைந்தால், இரத்தப்போக்கு ஏற்பட்டால், அல்லது குழந்தையின் அசைவு குறைந்தால் உடனே மருத்துவமனைக்குச் செல்லுங்கள். அவரை நீண்ட நேரம் தனியாக விடாதீர்கள்." },
      { from: 41, to: 42, her: "அவர் பிரசவ தேதியைக் கடந்துவிட்டார்; காத்திருந்து களைப்பாகவும் கவலையாகவும் இருக்கலாம்.",
        help: "ஒவ்வொரு கிளினிக் பரிசோதனைக்கும் அவர் செல்வதை உறுதிசெய்யுங்கள்; மருத்துவர்கள் பிரசவ வலியைத் தூண்டத் திட்டமிடலாம். பையை வாகனத்தில் வையுங்கள். குழந்தையின் அசைவு குறைந்தால், உடனே மருத்துவமனைக்குச் செல்லுங்கள்." }
    ]
  };

  // After birth: how he can help in the first weeks at home.
  var AFTER = {
    en: [
      "Let her rest. Take over housework, cooking and visitors for the first few weeks.",
      "Bring her water and food while she breastfeeds. Feeding every 2 to 3 hours is normal.",
      "Hold the baby skin to skin, change nappies, and help the baby burp after feeds.",
      "Watch her mood. Crying for a few days is common, but sadness for more than 2 weeks needs her doctor or PHM midwife. Call 1926 for mental health support.",
      "Take her to hospital at once for heavy bleeding, fever, a bad headache, trouble breathing or chest pain.",
      "Keep the PHM visits, the 6-week check and the baby's vaccines on time (see Reminders).",
      "Talk together about family planning before 6 weeks."
    ],
    si: [
      "ඇයට විවේක ගැනීමට ඉඩ දෙන්න. පළමු සති කිහිපයේ ගෙදර වැඩ, ඉවීම සහ අමුත්තන් ඔබ භාර ගන්න.",
      "ඇය කිරි දෙන අතරතුර වතුර සහ කෑම ගෙනැවිත් දෙන්න. පැය 2 සිට 3කට වරක් කිරි දීම සාමාන්‍යයි.",
      "දරුවා සමට සම ගැටෙන සේ වඩාගන්න, නැපි මාරු කරන්න, සහ කිරි දීමෙන් පසු දරුවාට ගෑස් පිට කිරීමට උදව් කරන්න.",
      "ඇගේ මනෝභාවය ගැන සැලකිලිමත් වන්න. දින කිහිපයක් අඬන එක සාමාන්‍යයි, නමුත් සති 2කට වඩා දුකින් සිටී නම් ඇගේ වෛද්‍යවරයා හෝ PHM හමුවිය යුතුය. මානසික සෞඛ්‍ය සහාය සඳහා 1926 අමතන්න.",
      "අධික රුධිර වහනය, උණ, දරුණු හිසරදය, හුස්ම ගැනීමේ අපහසුව හෝ පපුවේ වේදනාව සඳහා වහාම ඇය රෝහලට රැගෙන යන්න.",
      "PHM නිවාස සංචාර, සති 6 පරීක්ෂණය සහ දරුවාගේ එන්නත් නියමිත වේලාවට කරවන්න (සිහිකැඳවීම් බලන්න).",
      "සති 6ට පෙර පවුල් සැලසුම් ගැන එකට කතා කරන්න."
    ],
    ta: [
      "அவரை ஓய்வெடுக்க விடுங்கள். முதல் சில வாரங்களுக்கு வீட்டு வேலை, சமையல், விருந்தினர்களை நீங்கள் கவனியுங்கள்.",
      "அவர் பாலூட்டும்போது தண்ணீரும் உணவும் கொண்டு வந்து கொடுங்கள். 2 முதல் 3 மணி நேரத்திற்கு ஒரு முறை பாலூட்டுவது சாதாரணமானது.",
      "குழந்தையைத் தோலோடு தோல் அணைத்துப் பிடியுங்கள், நாப்கின் மாற்றுங்கள், பாலூட்டிய பின் குழந்தை ஏப்பம் விட உதவுங்கள்.",
      "அவரது மனநிலையைக் கவனியுங்கள். சில நாட்கள் அழுவது பொதுவானது, ஆனால் 2 வாரங்களுக்கு மேல் சோகமாக இருந்தால் மருத்துவர் அல்லது PHM-ஐச் சந்திக்க வேண்டும். மனநல உதவிக்கு 1926 அழையுங்கள்.",
      "அதிக இரத்தப்போக்கு, காய்ச்சல், கடுமையான தலைவலி, மூச்சுத் திணறல் அல்லது நெஞ்சுவலி ஏற்பட்டால் உடனே அவரை மருத்துவமனைக்கு அழைத்துச் செல்லுங்கள்.",
      "PHM வீட்டு வருகைகள், 6 வாரப் பரிசோதனை, குழந்தையின் தடுப்பூசிகளை உரிய நேரத்தில் செய்யுங்கள் (நினைவூட்டல்களைப் பாருங்கள்).",
      "6 வாரங்களுக்கு முன் குடும்பத் திட்டமிடல் பற்றி ஒன்றாகப் பேசுங்கள்."
    ]
  };

  window.MACARE_PARTNER = {
    makeCode: makeCode, readCode: readCode,
    t: function (lang, k, o) { var v = (T[lang] || T.en)[k]; if (v == null) v = T.en[k]; for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; },
    week: function (lang, w) { var L = WEEKS[lang] || WEEKS.en; for (var i = 0; i < L.length; i++) if (w >= L[i].from && w <= L[i].to) return L[i]; return w < 4 ? L[0] : null; },
    after: function (lang) { return AFTER[lang] || AFTER.en; }
  };
})();
