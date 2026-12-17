// Text for the week-by-week tools: quickening, kick counter, contraction timer,
// danger sign checker and reminders. English, Sinhala, Tamil.
// Medical rules here follow the Sri Lanka Family Health Bureau maternal care package;
// the reviewing doctor should check all of it before launch.
window.TOOLS_TEXT = {
  en: {
    // quickening
    qTitle: "Feel for your baby's first movements", qFirst: "Is this your first baby?", yes: "Yes", no: "No",
    qBody1: "Most mothers first feel their baby move between 18 and 20 weeks with a first baby, and from about 16 weeks with later babies.",
    qBody2: "It feels like gentle flutters, bubbles or a light tap low in your belly. When you feel it, mark the date. Your midwife will ask for it.",
    qFelt: "I felt my baby move today", qOther: "It was on another day", qSave: "Save date",
    qDone: "First movements felt on {d}", qLate: "Not felt your baby move yet? Please tell your midwife or doctor at your next visit, or sooner if you are worried.",
    // kick counter
    kTitle: "Kick counter", kWhy: "Count your baby's movements once a day, at a time your baby is usually active. Lie on your left side and count every kick, roll or flutter.",
    kStart: "Start counting", kMoved: "Baby moved", kOf: "of 10 movements", kTime: "Time", kStop: "Stop",
    kGood: "{n} movements in {m} min. Your baby is moving well.",
    kLow: "You felt fewer than 10 movements in 2 hours. Please call your midwife or go to hospital today. Do not wait until tomorrow.",
    kAlways: "Whatever the count, if your baby moves less than usual or the pattern changes, go to hospital the same day.",
    kHistory: "Your past counts (show these to your doctor)", kMins: "{m} min", kLowTag: "fewer than 10",
    kHome: "Count your baby's movements today", kHomeSub: "Takes a few minutes · Kick counter", kChart: "From 36 weeks your clinic will also give you a kick count chart.",
    // contractions
    cTitle: "Contraction timer", cHome: "Labour pains? Time them here", cHomeSub: "Tells you when to go to hospital",
    cStep1: "When a pain starts, tap START.", cStep2: "When the pain ends, tap STOP.", cStep3: "Do this for every pain. If you miss one, just carry on with the next.",
    cStart: "START: pain started", cStopBtn: "STOP: pain ended", cNow: "Pain lasting", cForgot: "Did you forget to tap STOP? Tap it now.",
    cLast: "Last pains", cLasts: "lasted {s}", cApart: "{m} apart", cUndo: "Delete last", cClear: "Clear all",
    cGo: "Your pains are coming every 5 minutes or less, each lasting about a minute, for an hour. Go to hospital now.",
    cSoon: "Your pains are becoming regular. Get ready to go to hospital. If this is not your first baby, or the hospital is far, go now.",
    cEarly: "You are having regular pains before 37 weeks. Go to hospital now.",
    cAlways: "Go to hospital straight away, whatever the timer says, if your water breaks, you bleed, or your baby moves less.",
    // danger signs
    dTitle: "Danger sign checker", dHow: "Tap every sign you have now.", dRed: "Go to hospital now", dRedSub: "Do not wait. Call 1990 for a free ambulance, or ask someone to take you.",
    dAmber: "Call your midwife or doctor today", dAmberSub: "This needs to be checked today, but is not an emergency.", dNone: "Tap the signs you have to see what to do.",
    d1990: "Call 1990 Suwa Seriya ambulance", dFamily: "Call family", dMidwife: "Call midwife", dAddNums: "Add family and midwife numbers in Profile for one-tap calls.",
    dNote: "This is not a diagnosis. It only tells you how quickly to get help.", dNormal: "Usually normal (mention at your next visit)",
    // reminders
    rTitle: "Reminders", rHome: "Today", rTablets: "Today's tablets", rFolic: "Folic acid", rIron: "Iron and vitamin C (at night)", rCalcium: "Calcium (in the morning)",
    rApart: "Take iron and calcium at different times: calcium in the morning, iron at night.",
    rNext: "Coming up", rAll: "All reminders", rClinic: "Clinic visit", rBooking: "First clinic visit (booking)", rPhm: "PHM home visit", rPhmPost: "PHM home visit after birth",
    rTT1: "Tetanus vaccine (TT/aTd), 1st dose", rTT2: "Tetanus vaccine, 2nd dose (first pregnancy)", rTTnote: "Your record book shows which doses you need.",
    rKick: "Get your kick count chart at the clinic", rWeeks: "weeks {a}–{b}", rWeek: "week {a}", rDone: "Done", rMark: "Mark done",
    rCal: "Add to my phone calendar", rCalSub: "Your phone will remind you, even with no internet.", rCalTabs: "Daily tablet reminders", rCalVisits: "Clinic, PHM and vaccine dates", rIcs: "iPhone or other calendar (.ics file)",
    rUseClinic: "Your own clinic date in Profile is always more accurate than these.", rAfter: "Keep taking iron, calcium and folic acid for 6 months after birth.",
    // profile
    pFamily: "Family phone (husband or relative)", pMidwife: "Midwife (PHM) phone", pQuick: "Date of first movements"
  },
  si: {
    qTitle: "දරුවාගේ පළමු චලනයන් ගැන අවධානයෙන් සිටින්න", qFirst: "මෙය ඔබේ පළමු දරුවාද?", yes: "ඔව්", no: "නැත",
    qBody1: "පළමු දරුවා නම් බොහෝ මව්වරුන්ට දරුවාගේ චලනය මුලින්ම දැනෙන්නේ සති 18–20 අතරදීය. දෙවන හෝ ඊට පසු දරුවෙකු නම් සති 16 පමණ සිට දැනිය හැක.",
    qBody2: "එය බඩේ පහළින් මෘදු ලෙස සැලෙන, බුබුළු වැනි හෝ සැහැල්ලු තට්ටුවක් ලෙස දැනේ. දැනුණු විට දිනය සටහන් කරන්න. ඔබේ PHM මහත්මිය එය අසනු ඇත.",
    qFelt: "අද මට දරුවාගේ චලනය දැනුණා", qOther: "එය වෙනත් දිනයක", qSave: "දිනය සුරකින්න",
    qDone: "පළමු චලනයන් දැනුණේ {d}", qLate: "තවමත් දරුවාගේ චලනය දැනී නැද්ද? ඊළඟ සායනයේදී ඔබේ PHM මහත්මියට හෝ වෛද්‍යවරයාට කියන්න. කනස්සල්ලක් ඇත්නම් ඉක්මනින් කියන්න.",
    kTitle: "චලන ගණකය", kWhy: "දරුවා සාමාන්‍යයෙන් ක්‍රියාශීලී වන වේලාවක දිනකට වරක් චලනයන් ගණන් කරන්න. වම් පැත්තට හැරී වැතිර, සෑම පයින් ගැසීමක්ම, පෙරළීමක්ම, සැලීමක්ම ගණන් කරන්න.",
    kStart: "ගණන් කිරීම අරඹන්න", kMoved: "දරුවා චලනය වුණා", kOf: "චලනයන් 10න්", kTime: "කාලය", kStop: "නවත්වන්න",
    kGood: "මිනිත්තු {m}කින් චලනයන් {n}ක්. ඔබේ දරුවා හොඳින් චලනය වේ.",
    kLow: "පැය 2කදී චලනයන් 10කට වඩා අඩුවෙන් දැනුණි. කරුණාකර අදම ඔබේ PHM මහත්මියට කතා කරන්න, නැතහොත් රෝහලට යන්න. හෙට වන තුරු රැඳී නොසිටින්න.",
    kAlways: "ගණන කුමක් වුවත්, දරුවා සාමාන්‍යයට වඩා අඩුවෙන් චලනය වේ නම් හෝ රටාව වෙනස් වේ නම්, එදිනම රෝහලට යන්න.",
    kHistory: "ඔබේ පෙර ගණන් කිරීම් (වෛද්‍යවරයාට පෙන්වන්න)", kMins: "මිනිත්තු {m}", kLowTag: "10ට අඩුයි",
    kHome: "අද දරුවාගේ චලනයන් ගණන් කරන්න", kHomeSub: "මිනිත්තු කිහිපයක් · චලන ගණකය", kChart: "සති 36 සිට ඔබේ සායනයෙන් චලන ගණන් කිරීමේ සටහනක් (kick chart) ද ලැබේ.",
    cTitle: "ප්‍රසව වේදනා කාල ගණකය", cHome: "ප්‍රසව වේදනාද? මෙහි කාලය මනින්න", cHomeSub: "රෝහලට යා යුතු වේලාව කියයි",
    cStep1: "වේදනාවක් ආරම්භ වූ විට START ඔබන්න.", cStep2: "වේදනාව අවසන් වූ විට STOP ඔබන්න.", cStep3: "සෑම වේදනාවකටම මෙසේ කරන්න. එකක් මඟ හැරුණොත්, ඊළඟ එකෙන් දිගටම කරන්න.",
    cStart: "START: වේදනාව ආරම්භ විය", cStopBtn: "STOP: වේදනාව අවසන් විය", cNow: "වේදනාව පවතින කාලය", cForgot: "STOP ඔබන්න අමතක වුණාද? දැන් ඔබන්න.",
    cLast: "අවසන් වේදනා", cLasts: "{s} පැවතුණි", cApart: "පරතරය {m}", cUndo: "අවසන් එක මකන්න", cClear: "සියල්ල මකන්න",
    cGo: "පැයක් පුරා විනාඩි 5කට හෝ ඊට අඩු කාලයකට වරක්, එක් එක් වේදනාව විනාඩියක් පමණ පවතී. දැන්ම රෝහලට යන්න.",
    cSoon: "ඔබේ වේදනා නිතිපතා වෙමින් පවතී. රෝහලට යාමට සූදානම් වන්න. මෙය පළමු දරුවා නොවේ නම් හෝ රෝහල දුර නම්, දැන්ම යන්න.",
    cEarly: "සති 37ට පෙර ඔබට නිතිපතා වේදනා ඇත. දැන්ම රෝහලට යන්න.",
    cAlways: "කාල ගණකය කුමක් පෙන්වුවත්, දිය පිටවුවහොත්, රුධිරය පැමිණියහොත් හෝ දරුවා අඩුවෙන් චලනය වේ නම් වහාම රෝහලට යන්න.",
    dTitle: "අනතුරු ලක්ෂණ පරීක්ෂාව", dHow: "ඔබට දැන් ඇති සෑම ලක්ෂණයක්ම ඔබන්න.", dRed: "දැන්ම රෝහලට යන්න", dRedSub: "රැඳී නොසිටින්න. නොමිලේ ගිලන් රථයක් සඳහා 1990 අමතන්න, නැතහොත් කෙනෙකුට ඔබව රැගෙන යාමට කියන්න.",
    dAmber: "අදම ඔබේ PHM මහත්මියට හෝ වෛද්‍යවරයාට කතා කරන්න", dAmberSub: "මෙය අදම පරීක්ෂා කළ යුතුය, නමුත් හදිසි අවස්ථාවක් නොවේ.", dNone: "කළ යුත්තේ කුමක්දැයි බැලීමට ඔබට ඇති ලක්ෂණ ඔබන්න.",
    d1990: "1990 සුව සැරිය ගිලන් රථය අමතන්න", dFamily: "පවුලේ අයට කතා කරන්න", dMidwife: "PHM මහත්මියට කතා කරන්න", dAddNums: "එක් ස්පර්ශයකින් ඇමතීමට පවුලේ සහ PHM දුරකථන අංක Profile හි එක් කරන්න.",
    dNote: "මෙය රෝග විනිශ්චයක් නොවේ. උදව් ලබාගත යුතු ඉක්මන පමණක් කියයි.", dNormal: "සාමාන්‍යයෙන් සාමාන්‍ය දේ (ඊළඟ සායනයේදී කියන්න)",
    rTitle: "සිහිකැඳවීම්", rHome: "අද", rTablets: "අද ගත යුතු පෙති", rFolic: "ෆෝලික් අම්ලය (Folic acid)", rIron: "යකඩ සහ විටමින් C (රාත්‍රියේ)", rCalcium: "කැල්සියම් (උදෑසන)",
    rApart: "යකඩ සහ කැල්සියම් වෙනස් වේලාවන්හි ගන්න: කැල්සියම් උදෑසන, යකඩ රාත්‍රියේ.",
    rNext: "ඉදිරියට", rAll: "සියලු සිහිකැඳවීම්", rClinic: "සායන හමුව", rBooking: "පළමු සායන හමුව (ලියාපදිංචිය)", rPhm: "PHM නිවසට පැමිණීම", rPhmPost: "ප්‍රසූතියෙන් පසු PHM නිවසට පැමිණීම",
    rTT1: "පිටගැස්ම එන්නත (TT/aTd), පළමු මාත්‍රාව", rTT2: "පිටගැස්ම එන්නත, දෙවන මාත්‍රාව (පළමු ගැබ)", rTTnote: "ඔබට අවශ්‍ය මාත්‍රා ඔබේ වාර්තා පොතේ ඇත.",
    rKick: "සායනයෙන් චලන ගණන් සටහන (kick chart) ලබාගන්න", rWeeks: "සති {a}–{b}", rWeek: "සතිය {a}", rDone: "කළා", rMark: "කළා ලෙස සලකුණු කරන්න",
    rCal: "මගේ දුරකථන දින දර්ශනයට එක් කරන්න", rCalSub: "අන්තර්ජාලය නැතත් ඔබේ දුරකථනය ඔබට මතක් කරයි.", rCalTabs: "දිනපතා පෙති සිහිකැඳවීම්", rCalVisits: "සායන, PHM සහ එන්නත් දින", rIcs: "iPhone හෝ වෙනත් දින දර්ශනය (.ics ගොනුව)",
    rUseClinic: "Profile හි ඔබේම සායන දිනය මේවාට වඩා නිවැරදියි.", rAfter: "ප්‍රසූතියෙන් පසු මාස 6ක් යකඩ, කැල්සියම් සහ ෆෝලික් අම්ලය දිගටම ගන්න.",
    pFamily: "පවුලේ දුරකථන අංකය (සැමියා හෝ ඥාතියෙක්)", pMidwife: "PHM මහත්මියගේ දුරකථන අංකය", pQuick: "පළමු චලනයන් දැනුණු දිනය"
  },
  ta: {
    qTitle: "குழந்தையின் முதல் அசைவுகளைக் கவனியுங்கள்", qFirst: "இது உங்கள் முதல் குழந்தையா?", yes: "ஆம்", no: "இல்லை",
    qBody1: "முதல் குழந்தை என்றால் பெரும்பாலான தாய்மார்கள் 18–20 வாரங்களில் முதல் அசைவை உணர்வார்கள். அடுத்த குழந்தைகளில் சுமார் 16 வாரங்களிலிருந்தே உணரலாம்.",
    qBody2: "அடிவயிற்றில் மென்மையான படபடப்பு, குமிழ்கள் அல்லது லேசான தட்டல் போல உணரும். உணர்ந்தவுடன் தேதியைக் குறியுங்கள். உங்கள் PHM மருத்துவமாது அதைக் கேட்பார்.",
    qFelt: "இன்று குழந்தையின் அசைவை உணர்ந்தேன்", qOther: "வேறொரு நாளில் உணர்ந்தேன்", qSave: "தேதியைச் சேமி",
    qDone: "முதல் அசைவுகள் உணர்ந்த நாள்: {d}", qLate: "இன்னும் குழந்தையின் அசைவை உணரவில்லையா? அடுத்த வருகையில் PHM மருத்துவமாது அல்லது மருத்துவரிடம் சொல்லுங்கள், கவலையாக இருந்தால் முன்பே சொல்லுங்கள்.",
    kTitle: "அசைவு எண்ணி", kWhy: "குழந்தை வழக்கமாகச் சுறுசுறுப்பாக இருக்கும் நேரத்தில் தினமும் ஒருமுறை அசைவுகளை எண்ணுங்கள். இடது பக்கமாகப் படுத்து, ஒவ்வொரு உதை, புரளல், படபடப்பையும் எண்ணுங்கள்.",
    kStart: "எண்ணத் தொடங்கு", kMoved: "குழந்தை அசைந்தது", kOf: "/ 10 அசைவுகள்", kTime: "நேரம்", kStop: "நிறுத்து",
    kGood: "{m} நிமிடங்களில் {n} அசைவுகள். உங்கள் குழந்தை நன்றாக அசைகிறது.",
    kLow: "2 மணி நேரத்தில் 10-க்கும் குறைவான அசைவுகளே உணர்ந்தீர்கள். இன்றே உங்கள் PHM மருத்துவமாதுவை அழையுங்கள் அல்லது மருத்துவமனைக்குச் செல்லுங்கள். நாளை வரை காத்திருக்க வேண்டாம்.",
    kAlways: "எண்ணிக்கை எதுவாக இருந்தாலும், குழந்தை வழக்கத்தை விடக் குறைவாக அசைந்தால் அல்லது முறை மாறினால், அதே நாளில் மருத்துவமனைக்குச் செல்லுங்கள்.",
    kHistory: "உங்கள் முந்தைய எண்ணிக்கைகள் (மருத்துவரிடம் காட்டுங்கள்)", kMins: "{m} நிமி", kLowTag: "10-க்குக் குறைவு",
    kHome: "இன்று குழந்தையின் அசைவுகளை எண்ணுங்கள்", kHomeSub: "சில நிமிடங்கள் · அசைவு எண்ணி", kChart: "36 வாரங்களிலிருந்து உங்கள் கிளினிக் அசைவு எண்ணும் அட்டையையும் (kick chart) தரும்.",
    cTitle: "பிரசவ வலி நேரக் கணிப்பான்", cHome: "பிரசவ வலியா? இங்கே நேரம் கணியுங்கள்", cHomeSub: "எப்போது மருத்துவமனைக்குச் செல்ல வேண்டும் எனச் சொல்லும்",
    cStep1: "வலி தொடங்கும்போது START அழுத்துங்கள்.", cStep2: "வலி முடிந்ததும் STOP அழுத்துங்கள்.", cStep3: "ஒவ்வொரு வலிக்கும் இப்படிச் செய்யுங்கள். ஒன்றைத் தவறவிட்டால், அடுத்ததிலிருந்து தொடருங்கள்.",
    cStart: "START: வலி தொடங்கியது", cStopBtn: "STOP: வலி முடிந்தது", cNow: "வலி நீடிக்கும் நேரம்", cForgot: "STOP அழுத்த மறந்துவிட்டீர்களா? இப்போது அழுத்துங்கள்.",
    cLast: "கடைசி வலிகள்", cLasts: "{s} நீடித்தது", cApart: "இடைவெளி {m}", cUndo: "கடைசியை நீக்கு", cClear: "அனைத்தையும் அழி",
    cGo: "ஒரு மணி நேரமாக 5 நிமிடங்களுக்கு ஒருமுறை அல்லது அதற்குக் குறைவாக, ஒவ்வொன்றும் சுமார் ஒரு நிமிடம் வலி வருகிறது. இப்போதே மருத்துவமனைக்குச் செல்லுங்கள்.",
    cSoon: "உங்கள் வலிகள் சீராகி வருகின்றன. மருத்துவமனைக்குச் செல்லத் தயாராகுங்கள். இது முதல் குழந்தை இல்லையென்றால் அல்லது மருத்துவமனை தொலைவில் இருந்தால், இப்போதே செல்லுங்கள்.",
    cEarly: "37 வாரங்களுக்கு முன்பே சீரான வலிகள் வருகின்றன. இப்போதே மருத்துவமனைக்குச் செல்லுங்கள்.",
    cAlways: "கணிப்பான் என்ன காட்டினாலும், பனிக்குடம் உடைந்தால், இரத்தப்போக்கு ஏற்பட்டால் அல்லது குழந்தை குறைவாக அசைந்தால் உடனே மருத்துவமனைக்குச் செல்லுங்கள்.",
    dTitle: "அபாய அறிகுறி சோதனை", dHow: "இப்போது உள்ள ஒவ்வொரு அறிகுறியையும் அழுத்துங்கள்.", dRed: "இப்போதே மருத்துவமனைக்குச் செல்லுங்கள்", dRedSub: "காத்திருக்க வேண்டாம். இலவச அம்புலன்ஸுக்கு 1990 அழையுங்கள், அல்லது யாரையாவது அழைத்துச் செல்லச் சொல்லுங்கள்.",
    dAmber: "இன்றே PHM மருத்துவமாது அல்லது மருத்துவரை அழையுங்கள்", dAmberSub: "இதை இன்றே பரிசோதிக்க வேண்டும், ஆனால் அவசரநிலை அல்ல.", dNone: "என்ன செய்ய வேண்டும் என்று பார்க்க உங்கள் அறிகுறிகளை அழுத்துங்கள்.",
    d1990: "1990 சுவ செரிய அம்புலன்ஸை அழை", dFamily: "குடும்பத்தினரை அழை", dMidwife: "PHM மருத்துவமாதுவை அழை", dAddNums: "ஒரே தொடுதலில் அழைக்க, குடும்பம் மற்றும் PHM எண்களை Profile-இல் சேர்க்கவும்.",
    dNote: "இது நோய் கண்டறிதல் அல்ல. எவ்வளவு விரைவாக உதவி பெற வேண்டும் என்று மட்டுமே சொல்லும்.", dNormal: "பொதுவாக இயல்பானவை (அடுத்த வருகையில் சொல்லுங்கள்)",
    rTitle: "நினைவூட்டல்கள்", rHome: "இன்று", rTablets: "இன்றைய மாத்திரைகள்", rFolic: "ஃபோலிக் அமிலம் (Folic acid)", rIron: "இரும்புச்சத்து மற்றும் விட்டமின் C (இரவில்)", rCalcium: "கல்சியம் (காலையில்)",
    rApart: "இரும்புச்சத்தையும் கல்சியத்தையும் வெவ்வேறு நேரங்களில் எடுங்கள்: கல்சியம் காலையில், இரும்புச்சத்து இரவில்.",
    rNext: "வரவிருப்பவை", rAll: "அனைத்து நினைவூட்டல்களும்", rClinic: "கிளினிக் வருகை", rBooking: "முதல் கிளினிக் வருகை (பதிவு)", rPhm: "PHM வீட்டு வருகை", rPhmPost: "பிரசவத்திற்குப் பின் PHM வீட்டு வருகை",
    rTT1: "ஏற்புவலி தடுப்பூசி (TT/aTd), முதல் டோஸ்", rTT2: "ஏற்புவலி தடுப்பூசி, இரண்டாம் டோஸ் (முதல் கர்ப்பம்)", rTTnote: "உங்களுக்குத் தேவையான டோஸ்கள் பதிவுப் புத்தகத்தில் உள்ளன.",
    rKick: "கிளினிக்கில் அசைவு எண்ணும் அட்டையை (kick chart) பெறுங்கள்", rWeeks: "வாரங்கள் {a}–{b}", rWeek: "வாரம் {a}", rDone: "முடிந்தது", rMark: "முடிந்ததாகக் குறி",
    rCal: "என் தொலைபேசி நாட்காட்டியில் சேர்", rCalSub: "இணையம் இல்லாவிட்டாலும் உங்கள் தொலைபேசி நினைவூட்டும்.", rCalTabs: "தினசரி மாத்திரை நினைவூட்டல்கள்", rCalVisits: "கிளினிக், PHM, தடுப்பூசி தேதிகள்", rIcs: "iPhone அல்லது வேறு நாட்காட்டி (.ics கோப்பு)",
    rUseClinic: "Profile-இல் உள்ள உங்கள் சொந்த கிளினிக் தேதி இவற்றை விடச் சரியானது.", rAfter: "பிரசவத்திற்குப் பின் 6 மாதங்களுக்கு இரும்புச்சத்து, கல்சியம், ஃபோலிக் அமிலத்தைத் தொடர்ந்து எடுங்கள்.",
    pFamily: "குடும்ப தொலைபேசி எண் (கணவர் அல்லது உறவினர்)", pMidwife: "PHM மருத்துவமாது தொலைபேசி எண்", pQuick: "முதல் அசைவுகள் உணர்ந்த தேதி"
  }
};

// Short labels for the compact home screen
(function (T) {
  Object.assign(T.en, { qaDanger: "Danger signs", qaRem: "Reminders", qaKicks: "Kicks", qaCtr: "Labour pains", qaFeed: "Feeding", qaFP: "Family planning", qaScans: "Scans", qaTabs: "Tablets", qaEx: "Exercise", qaWeek: "My week", qaBorn: "Baby born?", qaBaby: "Baby care", qaPrep: "Get ready", qaQuick: "First moves",
    sF: "Folic", sC: "Calcium", sI: "Iron", nextL: "Next", qShort: "Felt your baby move yet?", qShortSub: "Tap when you first feel it", tools: "Shortcuts" });
  Object.assign(T.si, { qaDanger: "අනතුරු ලක්ෂණ", qaRem: "සිහිකැඳවීම්", qaKicks: "චලන", qaCtr: "ප්‍රසව වේදනා", qaFeed: "කිරි දීම", qaFP: "පවුල් සැලසුම්", qaScans: "ස්කෑන්", qaTabs: "පෙති", qaEx: "ව්‍යායාම", qaWeek: "මගේ සතිය", qaBorn: "දරුවා උපන්නාද?", qaBaby: "දරු රැකවරණය", qaPrep: "සූදානම", qaQuick: "පළමු චලන",
    sF: "ෆෝලික්", sC: "කැල්සියම්", sI: "යකඩ", nextL: "ඊළඟට", qShort: "දරුවාගේ චලනය දැනුණාද?", qShortSub: "පළමු වරට දැනුණු විට ඔබන්න", tools: "කෙටිමං" });
  Object.assign(T.ta, { qaDanger: "அபாய அறிகுறி", qaRem: "நினைவூட்டல்", qaKicks: "அசைவுகள்", qaCtr: "பிரசவ வலி", qaFeed: "பாலூட்டல்", qaFP: "குடும்பத் திட்டம்", qaScans: "ஸ்கேன்", qaTabs: "மாத்திரைகள்", qaEx: "உடற்பயிற்சி", qaWeek: "என் வாரம்", qaBorn: "குழந்தை பிறந்ததா?", qaBaby: "குழந்தை பராமரிப்பு", qaPrep: "தயாராகுதல்", qaQuick: "முதல் அசைவு",
    sF: "ஃபோலிக்", sC: "கல்சியம்", sI: "இரும்பு", nextL: "அடுத்து", qShort: "குழந்தையின் அசைவை உணர்ந்தீர்களா?", qShortSub: "முதன்முறை உணர்ந்ததும் அழுத்துங்கள்", tools: "குறுக்குவழிகள்" });
  // new tab layout (Home, Track, Guide, Care)
  Object.assign(T.en, { navTrack: "Track", navGuide: "Guide", navCare: "Care", trackSub: "Tools for your weeks now. More open as your pregnancy goes on.", trackNone: "Nothing to track yet. Kick counting and other tools open in their own weeks.",
    careSub: "Your safety, reminders and settings", weeksT: "Week by week", weeksSub: "What is happening to you and your baby each week", daysLeft: "{n} days left", weeksLeft: "{n} weeks to go", dayOf: "Day {d} of 280", tablets: "Today's tablets", setLbl: "Settings" });
  Object.assign(T.si, { navTrack: "සටහන්", navGuide: "මඟපෙන්වීම", navCare: "රැකවරණය", trackSub: "ඔබේ දැන් සතිවලට අදාළ මෙවලම්. ගැබ් කාලය ගෙවෙන විට තවත් විවෘත වේ.", trackNone: "තවම සටහන් කිරීමට දෙයක් නැත. චලන ගණනය වැනි මෙවලම් ඒවාට අදාළ සතිවල විවෘත වේ.",
    careSub: "ඔබේ ආරක්ෂාව, සිහිකැඳවීම් සහ සැකසුම්", weeksT: "සතියෙන් සතියට", weeksSub: "සෑම සතියකම ඔබටත් දරුවාටත් සිදුවන දේ", daysLeft: "තව දින {n}", weeksLeft: "සති {n} ඉතිරියි", dayOf: "දින 280 න් {d}", tablets: "අද පෙති", setLbl: "සැකසුම්" });
  Object.assign(T.ta, { navTrack: "பதிவுகள்", navGuide: "வழிகாட்டி", navCare: "பராமரிப்பு", trackSub: "இப்போதைய வாரங்களுக்கான கருவிகள். கர்ப்பம் தொடரத் தொடர மேலும் திறக்கும்.", trackNone: "இன்னும் பதிவு செய்ய எதுவும் இல்லை. அசைவு எண்ணுதல் போன்ற கருவிகள் அவற்றுக்கான வாரங்களில் திறக்கும்.",
    careSub: "உங்கள் பாதுகாப்பு, நினைவூட்டல்கள், அமைப்புகள்", weeksT: "வாரம் வாரமாக", weeksSub: "ஒவ்வொரு வாரமும் உங்களுக்கும் குழந்தைக்கும் நடப்பவை", daysLeft: "இன்னும் {n} நாட்கள்", weeksLeft: "இன்னும் {n} வாரங்கள்", dayOf: "280 இல் {d}வது நாள்", tablets: "இன்றைய மாத்திரைகள்", setLbl: "அமைப்புகள்" });
})(window.TOOLS_TEXT);
