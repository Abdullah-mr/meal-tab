// After-birth text: mother and baby. English, Sinhala, Tamil.
// Danger signs follow WHO / Sri Lanka FHB postnatal and newborn care guidance.
// The reviewing doctor (consultant) should check every list and threshold before launch.
window.BABY_TEXT = {
  en: {
    sexQ: "Your baby is", girl: "A girl", boy: "A boy", sexNone: "Not sure yet", sexNote: "The app colours change to pink for a girl and blue for a boy.",
    bornQ: "Has your baby arrived?", bornSub: "Tell us and the app will switch to care for you and your newborn.", bornBtn: "Yes, my baby is born", bornDate: "Baby's date of birth", bornSave: "Save",
    fTitle: "Feeding log", fHome: "Breastfeeding", fLeft: "Left breast", fRight: "Right breast", fLeftW: "left", fRightW: "right",
    fLast: "Last feed {t} ago, {side} breast", fNext: "Next time, start with the {side} breast.", fToday: "{n} feeds today", fNone: "Tap a side each time you start a feed.",
    fNote: "Newborns usually feed 8–12 times in 24 hours, including at night. Feed whenever your baby shows hunger.", fLong: "It has been more than 3 hours. Young babies need feeding at least every 3 hours; wake your baby gently.",
    fUndo: "Delete last", fH: "{h} h {m} min", fM: "{m} min",
    fpTitle: "Family planning and spacing", fpHome: "Plan your next pregnancy", fpHomeSub: "Talk about it before your 6-week check",
    fp: [
      "Wait at least 2 years before your next pregnancy. It is safer for you and your next baby.",
      "You can get pregnant again before your periods return, even 3–4 weeks after birth.",
      "Ask your PHM or the MOH clinic. Family planning advice and methods are free.",
      "Safe while breastfeeding: condoms, the mini pill (progestogen-only pill), the injection (every 3 months), the implant (Jadelle, 5 years), the copper loop (IUD) and, if your family is complete, sterilisation (LRT).",
      "If you breastfeed, avoid the combined pill for the first 6 months, as it can reduce your milk.",
      "Breastfeeding alone protects you only if your baby is under 6 months, gets only breast milk day and night, and your period has not returned."
    ],
    msTitle: "This week with your baby", msAge: "Baby is {n} weeks old",
    ms: [
      [0, 1, "Feed whenever your baby wants, 8–12 times a day. Keep the cord clean and dry. Skin-to-skin keeps your baby warm."],
      [2, 3, "Most babies are back to birth weight by 2 weeks. Talk and sing to your baby; they already know your voice."],
      [4, 5, "Your baby may follow your face with their eyes. A few minutes of tummy time while awake helps the neck grow strong."],
      [6, 7, "Watch for the first real smile, often around 6 weeks. Smile and talk back!"],
      [8, 11, "Your baby coos and gurgles. Answer back; this is the start of talking. The 2-month vaccines are due."],
      [12, 15, "Your baby holds the head steadier, laughs and opens the hands. Give only breast milk, no water or other food yet."],
      [16, 19, "Your baby reaches for toys and may roll over. Never leave your baby alone on a bed."],
      [20, 23, "Your baby may sit with support and puts things in the mouth. Keep small objects away."],
      [24, 27, "From 6 months, start soft home foods along with breast milk. Ask your PHM how to begin."]
    ],
    dMe: "Me", dBaby: "My baby",
    momSigns: {
      red: ["Heavy bleeding: soaking a pad in an hour, or large clots", "Fits, fainting, or a bad headache with blurred vision", "High fever or shivering", "Chest pain or difficulty breathing", "Painful, swollen calf", "Thoughts of harming yourself or your baby"],
      amber: ["Smelly discharge from the vagina", "Stitches or caesarean wound red, painful or leaking", "A painful, red, hot area on the breast", "Pain or burning when passing urine, or leaking urine or stool", "Feeling very sad, worried or unable to cope for more than 2 weeks", "Cracked or bleeding nipples"],
      green: ["Bleeding like a period that gets lighter over 4–6 weeks", "Cramps while breastfeeding in the first days", "Tearful and tired in the first 2 weeks (baby blues)", "Sore stitches that feel better day by day"]
    },
    babySigns: {
      red: ["Not feeding well, or not waking for feeds", "Fits (convulsions)", "Fast breathing (60 or more breaths a minute), or the chest pulling in", "Feels hot (fever) or very cold", "Floppy, or moves only when touched", "Yellow skin on the first day, or yellow palms and soles", "Blue lips or tongue", "Green vomit"],
      amber: ["Yellow eyes or skin after the first day", "Red skin or pus around the cord", "Vomiting after every feed", "Fewer than 6 wet nappies a day after day 5", "Many pus spots on the skin", "Pus or sticky discharge from the eyes"],
      green: ["Sneezing and hiccups", "Small white spots on the nose", "Breathing that is a little irregular during sleep", "Peeling skin in the first weeks", "Feeding 8–12 times a day"]
    },
    babyRedSub: "Take your baby to hospital now. Call 1990 for a free ambulance.",
    r6wk: "Your 6-week postnatal check (you and your baby)", rVax: "Baby's vaccines: {v}", rAge: "age {a}",
    ages: { b: "at birth", m2: "2 months", m4: "4 months", m6: "6 months", m9: "9 months", m12: "12 months", m18: "18 months", y3: "3 years", y5: "5 years" },
    vaxNote: "Check the dates in your baby's CHDR (Child Health Development Record)."
  },
  si: {
    sexQ: "ඔබේ දරුවා", girl: "දියණියක්", boy: "පුතෙක්", sexNone: "තවම නොදනී", sexNote: "දියණියක් නම් ඇප් එකේ වර්ණ රෝස පැහැයටත්, පුතෙක් නම් නිල් පැහැයටත් මාරු වේ.",
    bornQ: "ඔබේ දරුවා උපන්නාද?", bornSub: "අපට කියන්න; එවිට ඇප් එක ඔබ සහ ඔබේ නවජ දරුවා රැකබලා ගැනීමට මාරු වේ.", bornBtn: "ඔව්, මගේ දරුවා උපන්නා", bornDate: "දරුවා උපන් දිනය", bornSave: "සුරකින්න",
    fTitle: "කිරි දීමේ සටහන", fHome: "මව්කිරි දීම", fLeft: "වම් පියයුර", fRight: "දකුණු පියයුර", fLeftW: "වම්", fRightW: "දකුණු",
    fLast: "අවසන් කිරි දීම {t}කට පෙර, {side} පියයුරෙන්", fNext: "ඊළඟ වතාවේ {side} පියයුරෙන් අරඹන්න.", fToday: "අද කිරි දීම් {n}", fNone: "කිරි දීමක් ආරම්භ කරන සෑම විටම පැත්තක් ඔබන්න.",
    fNote: "නවජ දරුවන් සාමාන්‍යයෙන් පැය 24කදී, රාත්‍රියද ඇතුළුව, 8–12 වතාවක් කිරි බොති. දරුවා බඩගිනි ලකුණු පෙන්වන ඕනෑම විටෙක කිරි දෙන්න.", fLong: "පැය 3කට වඩා ගත වී ඇත. කුඩා දරුවන්ට අවම වශයෙන් පැය 3කට වරක් කිරි දිය යුතුය; දරුවා මෘදු ලෙස අවදි කරන්න.",
    fUndo: "අවසන් එක මකන්න", fH: "පැය {h} මිනිත්තු {m}", fM: "මිනිත්තු {m}",
    fpTitle: "පවුල් සැලසුම් සහ පරතරය", fpHome: "ඊළඟ ගැබ සැලසුම් කරන්න", fpHomeSub: "සති 6 පරීක්ෂාවට පෙර ඒ ගැන කතා කරන්න",
    fp: [
      "ඊළඟ ගැබට පෙර අවම වශයෙන් වසර 2ක් රැඳී සිටින්න. එය ඔබටත් ඊළඟ දරුවාටත් වඩා ආරක්ෂිතයි.",
      "ඔසප් වීම නැවත ඇරඹීමට පෙරත්, ප්‍රසූතියෙන් සති 3–4කට පසුවත් ඔබට නැවත ගැබ් ගත හැක.",
      "ඔබේ PHM මහත්මියගෙන් හෝ MOH සායනයෙන් විමසන්න. පවුල් සැලසුම් උපදෙස් සහ ක්‍රම නොමිලේ ලැබේ.",
      "මව්කිරි දෙන අතරතුර ආරක්ෂිත ක්‍රම: කොන්ඩම්, කුඩා පෙත්ත (progestogen-only pill), එන්නත (මාස 3කට වරක්), ඉම්ප්ලාන්ට් (Jadelle, වසර 5), තඹ ලූප් (IUD), සහ පවුල සම්පූර්ණ නම් වන්ධ්‍යාකරණය (LRT).",
      "මව්කිරි දෙන්නේ නම් පළමු මාස 6 තුළ සංයුක්ත පෙත්ත (combined pill) භාවිතා නොකරන්න; එයින් කිරි අඩු විය හැක.",
      "මව්කිරි පමණක් ඔබව ආරක්ෂා කරන්නේ දරුවා මාස 6ට අඩු නම්, දිවා රාත්‍රී මව්කිරි පමණක් ලබන්නේ නම් සහ ඔසප් වීම නැවත පැමිණ නැත්නම් පමණි."
    ],
    msTitle: "මෙම සතියේ ඔබේ දරුවා සමඟ", msAge: "දරුවාට සති {n}යි",
    ms: [
      [0, 1, "දරුවාට අවශ්‍ය ඕනෑම විටෙක, දිනකට 8–12 වතාවක් කිරි දෙන්න. පෙකණිය පිරිසිදුව හා වියළිව තබන්න. සමට සම ස්පර්ශය දරුවා උණුසුම්ව තබයි."],
      [2, 3, "බොහෝ දරුවන් සති 2 වන විට උපන් බරට නැවත පැමිණේ. දරුවා සමඟ කතා කරන්න, ගී කියන්න; ඔවුන් දැනටමත් ඔබේ කටහඬ හඳුනයි."],
      [4, 5, "දරුවා ඔබේ මුහුණ ඇසින් අනුගමනය කළ හැක. අවදියෙන් සිටින විට මිනිත්තු කිහිපයක් බඩ මත තැබීම (tummy time) බෙල්ල ශක්තිමත් කරයි."],
      [6, 7, "පළමු සැබෑ සිනහව බලාපොරොත්තු වන්න; බොහෝ විට සති 6 පමණ වන විට. නැවත සිනාසී කතා කරන්න!"],
      [8, 11, "දරුවා කෙඳිරි හඬ නගයි. පිළිතුරු දෙන්න; මෙය කතා කිරීමේ ආරම්භයයි. මාස 2 එන්නත් ලබා දීමට කාලයයි."],
      [12, 15, "දරුවා හිස වඩා ස්ථිරව තබාගනී, සිනාසෙයි, අත් විවෘත කරයි. මව්කිරි පමණක් දෙන්න; තවම වතුර හෝ වෙනත් ආහාර එපා."],
      [16, 19, "දරුවා සෙල්ලම් බඩු අල්ලන්නට උත්සාහ කරයි, පෙරළිය හැක. දරුවා කිසිවිටෙක ඇඳ මත තනිවම තබන්න එපා."],
      [20, 23, "දරුවා ආධාරයෙන් වාඩි විය හැකි අතර දේවල් කටට දමයි. කුඩා වස්තු දුරින් තබන්න."],
      [24, 27, "මාස 6 සිට මව්කිරි සමඟ මෘදු ගෙදර ආහාර අරඹන්න. ආරම්භ කරන ආකාරය PHM මහත්මියගෙන් අසන්න."]
    ],
    dMe: "මම", dBaby: "මගේ දරුවා",
    momSigns: {
      red: ["දැඩි රුධිර වහනය: පැයකින් පෑඩ් එකක් තෙත් වීම, හෝ ලොකු ලේ කැටි", "වලිප්පුව, ක්ලාන්ත වීම, හෝ නොපැහැදිලි පෙනීම සමඟ දැඩි හිසරදය", "අධික උණ හෝ වෙව්ලීම", "පපුවේ වේදනාව හෝ හුස්ම ගැනීමේ අපහසුව", "වේදනාකාරී, ඉදිමුණු කෙණ්ඩය", "ඔබට හෝ දරුවාට හානි කිරීමේ සිතුවිලි"],
      amber: ["යෝනි මාර්ගයෙන් දුගඳ සහිත ස්‍රාවය", "මැහුම් හෝ සිසේරියන් තුවාලය රතු වීම, වේදනාව හෝ කාන්දු වීම", "පියයුරේ වේදනාකාරී, රතු, උණුසුම් ස්ථානයක්", "මුත්‍රා කිරීමේදී වේදනාව හෝ දැවිල්ල, හෝ මුත්‍රා/මලපහ කාන්දු වීම", "සති 2කට වඩා දැඩි දුකක්, කනස්සල්ලක් හෝ දරාගත නොහැකි බවක්", "පැලුණු හෝ ලේ එන තන පුඩු"],
      green: ["සති 4–6ක් තුළ ක්‍රමයෙන් අඩු වන ඔසප් වැනි රුධිරය", "මුල් දිනවල කිරි දෙන විට ඇතිවන කැක්කුම", "මුල් සති 2 තුළ අඬන ගතිය සහ වෙහෙස (baby blues)", "දිනෙන් දින සුව වන මැහුම් වේදනාව"]
    },
    babySigns: {
      red: ["හොඳින් කිරි නොබීම, හෝ කිරි සඳහා අවදි නොවීම", "වලිප්පුව (convulsions)", "වේගවත් හුස්ම (විනාඩියට 60 හෝ වැඩි), හෝ පපුව ඇතුළට ඇදීම", "උණුසුම් බව (උණ) හෝ ඉතා සීතල බව", "පණ නැති ගතිය, හෝ ස්පර්ශ කළ විට පමණක් චලනය", "පළමු දිනයේම සම කහ වීම, හෝ අත්ල සහ පතුල් කහ වීම", "නිල් පැහැ තොල් හෝ දිව", "කොළ පැහැ වමනය"],
      amber: ["පළමු දිනෙන් පසු ඇස් හෝ සම කහ වීම", "පෙකණිය වටා රතු වීම හෝ සැරව", "සෑම කිරි දීමකටම පසු වමනය", "5 වන දිනෙන් පසු දිනකට තෙත් නැපි 6කට අඩු වීම", "සමේ සැරව බිබිලි රාශියක්", "ඇස්වලින් සැරව හෝ ඇලෙන ස්‍රාවයක්"],
      green: ["කිවිසීම සහ ඉක්කාව", "නාසය මත කුඩා සුදු ලප", "නින්දේදී මඳක් අක්‍රමවත් හුස්ම", "මුල් සතිවල සම ගැලවීම", "දිනකට 8–12 වතාවක් කිරි බීම"]
    },
    babyRedSub: "දැන්ම දරුවා රෝහලට රැගෙන යන්න. නොමිලේ ගිලන් රථයක් සඳහා 1990 අමතන්න.",
    r6wk: "ඔබේ සති 6 ප්‍රසූතියෙන් පසු පරීක්ෂාව (ඔබ සහ දරුවා)", rVax: "දරුවාගේ එන්නත්: {v}", rAge: "වයස {a}",
    ages: { b: "උපතේදී", m2: "මාස 2", m4: "මාස 4", m6: "මාස 6", m9: "මාස 9", m12: "මාස 12", m18: "මාස 18", y3: "වසර 3", y5: "වසර 5" },
    vaxNote: "දිනයන් ඔබේ දරුවාගේ ළමා සෞඛ්‍ය සංවර්ධන වාර්තාවේ (CHDR) පරීක්ෂා කරන්න."
  },
  ta: {
    sexQ: "உங்கள் குழந்தை", girl: "பெண் குழந்தை", boy: "ஆண் குழந்தை", sexNone: "இன்னும் தெரியாது", sexNote: "பெண் குழந்தை என்றால் செயலியின் நிறம் இளஞ்சிவப்பாகவும், ஆண் குழந்தை என்றால் நீலமாகவும் மாறும்.",
    bornQ: "உங்கள் குழந்தை பிறந்துவிட்டதா?", bornSub: "எங்களுக்குச் சொல்லுங்கள்; செயலி உங்களையும் உங்கள் பிறந்த குழந்தையையும் கவனிக்கும் பகுதிக்கு மாறும்.", bornBtn: "ஆம், என் குழந்தை பிறந்துவிட்டது", bornDate: "குழந்தை பிறந்த தேதி", bornSave: "சேமி",
    fTitle: "பாலூட்டல் பதிவு", fHome: "தாய்ப்பாலூட்டல்", fLeft: "இடது மார்பு", fRight: "வலது மார்பு", fLeftW: "இடது", fRightW: "வலது",
    fLast: "கடைசிப் பாலூட்டல் {t} முன், {side} மார்பு", fNext: "அடுத்த முறை {side} மார்பில் தொடங்குங்கள்.", fToday: "இன்று {n} முறை பாலூட்டல்", fNone: "ஒவ்வொரு முறை பாலூட்டத் தொடங்கும்போதும் ஒரு பக்கத்தை அழுத்துங்கள்.",
    fNote: "பிறந்த குழந்தைகள் பொதுவாக 24 மணி நேரத்தில், இரவையும் சேர்த்து, 8–12 முறை பால் குடிக்கும். பசி அறிகுறி காட்டும்போதெல்லாம் பாலூட்டுங்கள்.", fLong: "3 மணி நேரத்திற்கு மேலாகிவிட்டது. சிறு குழந்தைகளுக்கு குறைந்தது 3 மணி நேரத்திற்கு ஒருமுறை பாலூட்ட வேண்டும்; குழந்தையை மெதுவாக எழுப்புங்கள்.",
    fUndo: "கடைசியை நீக்கு", fH: "{h} மணி {m} நிமி", fM: "{m} நிமி",
    fpTitle: "குடும்பத் திட்டமிடலும் இடைவெளியும்", fpHome: "அடுத்த கர்ப்பத்தைத் திட்டமிடுங்கள்", fpHomeSub: "6 வாரப் பரிசோதனைக்கு முன் இதைப் பற்றிப் பேசுங்கள்",
    fp: [
      "அடுத்த கர்ப்பத்திற்கு முன் குறைந்தது 2 ஆண்டுகள் காத்திருங்கள். அது உங்களுக்கும் அடுத்த குழந்தைக்கும் பாதுகாப்பானது.",
      "மாதவிடாய் மீண்டும் வருவதற்கு முன்பே, பிரசவத்திற்கு 3–4 வாரங்களிலேயே மீண்டும் கர்ப்பமாகலாம்.",
      "உங்கள் PHM மருத்துவமாது அல்லது MOH கிளினிக்கில் கேளுங்கள். குடும்பத் திட்டமிடல் ஆலோசனையும் முறைகளும் இலவசம்.",
      "பாலூட்டும்போது பாதுகாப்பானவை: ஆணுறை, சிறு மாத்திரை (progestogen-only pill), ஊசி (3 மாதத்திற்கு ஒருமுறை), உள்வைப்பு (Jadelle, 5 ஆண்டுகள்), செப்பு லூப் (IUD), குடும்பம் நிறைவென்றால் கருத்தடை அறுவை (LRT).",
      "பாலூட்டினால் முதல் 6 மாதங்களுக்கு கூட்டு மாத்திரையை (combined pill) தவிர்க்கவும்; அது பாலைக் குறைக்கலாம்.",
      "குழந்தை 6 மாதத்திற்குக் குறைவாக, இரவும் பகலும் தாய்ப்பால் மட்டும் குடித்து, மாதவிடாய் திரும்பாத நிலையில் மட்டுமே தாய்ப்பாலூட்டல் உங்களைப் பாதுகாக்கும்."
    ],
    msTitle: "இந்த வாரம் உங்கள் குழந்தையுடன்", msAge: "குழந்தைக்கு {n} வாரங்கள்",
    ms: [
      [0, 1, "குழந்தை விரும்பும்போதெல்லாம், நாளுக்கு 8–12 முறை பாலூட்டுங்கள். தொப்புள்கொடியைச் சுத்தமாகவும் உலர்வாகவும் வையுங்கள். தோலோடு தோல் தொடுதல் குழந்தையைச் சூடாக வைக்கும்."],
      [2, 3, "பெரும்பாலான குழந்தைகள் 2 வாரங்களில் பிறப்பு எடைக்குத் திரும்பும். குழந்தையுடன் பேசுங்கள், பாடுங்கள்; அவர்களுக்கு ஏற்கனவே உங்கள் குரல் தெரியும்."],
      [4, 5, "குழந்தை உங்கள் முகத்தைக் கண்களால் பின்தொடரலாம். விழித்திருக்கும்போது சில நிமிடங்கள் வயிற்றில் படுக்கவைப்பது (tummy time) கழுத்தை வலுவாக்கும்."],
      [6, 7, "முதல் உண்மையான புன்னகையைக் கவனியுங்கள், பெரும்பாலும் சுமார் 6 வாரங்களில். திருப்பிப் புன்னகைத்துப் பேசுங்கள்!"],
      [8, 11, "குழந்தை கூவி ஒலி எழுப்பும். பதில் சொல்லுங்கள்; இதுவே பேச்சின் தொடக்கம். 2 மாதத் தடுப்பூசிகள் போட வேண்டிய நேரம்."],
      [12, 15, "குழந்தை தலையை நிலையாகப் பிடிக்கும், சிரிக்கும், கைகளைத் திறக்கும். தாய்ப்பால் மட்டும் கொடுங்கள்; இன்னும் தண்ணீர் அல்லது வேறு உணவு வேண்டாம்."],
      [16, 19, "குழந்தை விளையாட்டுப் பொருட்களைப் பிடிக்க முயலும், புரளலாம். குழந்தையைக் கட்டிலில் தனியாக விடாதீர்கள்."],
      [20, 23, "குழந்தை ஆதரவுடன் உட்காரலாம், பொருட்களை வாயில் வைக்கும். சிறிய பொருட்களைத் தூரமாக வையுங்கள்."],
      [24, 27, "6 மாதத்திலிருந்து தாய்ப்பாலுடன் மென்மையான வீட்டு உணவுகளைத் தொடங்குங்கள். எப்படித் தொடங்குவது என PHM மருத்துவமாதுவிடம் கேளுங்கள்."]
    ],
    dMe: "நான்", dBaby: "என் குழந்தை",
    momSigns: {
      red: ["அதிக இரத்தப்போக்கு: ஒரு மணி நேரத்தில் பேட் நனைதல், அல்லது பெரிய இரத்தக் கட்டிகள்", "வலிப்பு, மயக்கம், அல்லது மங்கலான பார்வையுடன் கடுமையான தலைவலி", "அதிகக் காய்ச்சல் அல்லது நடுக்கம்", "நெஞ்சுவலி அல்லது மூச்சுத் திணறல்", "வலியுடன் வீங்கிய கெண்டைக்கால்", "உங்களையோ குழந்தையையோ காயப்படுத்தும் எண்ணங்கள்"],
      amber: ["யோனியிலிருந்து துர்நாற்றமுள்ள வெளியேற்றம்", "தையல் அல்லது சிசேரியன் காயம் சிவந்து, வலித்து அல்லது கசிதல்", "மார்பில் வலியுடன் சிவந்த, சூடான இடம்", "சிறுநீர் கழிக்கும்போது வலி அல்லது எரிச்சல், அல்லது சிறுநீர்/மலம் கசிதல்", "2 வாரங்களுக்கு மேல் மிகுந்த சோகம், கவலை அல்லது சமாளிக்க முடியாத உணர்வு", "வெடித்த அல்லது இரத்தம் வரும் முலைக்காம்புகள்"],
      green: ["4–6 வாரங்களில் படிப்படியாகக் குறையும் மாதவிடாய் போன்ற இரத்தப்போக்கு", "முதல் நாட்களில் பாலூட்டும்போது வயிற்றுப் பிடிப்பு", "முதல் 2 வாரங்களில் அழுகையும் சோர்வும் (baby blues)", "நாளுக்கு நாள் குணமாகும் தையல் வலி"]
    },
    babySigns: {
      red: ["சரியாகப் பால் குடிக்காமை, அல்லது பாலுக்கு விழிக்காமை", "வலிப்பு (convulsions)", "வேகமான மூச்சு (நிமிடத்திற்கு 60 அல்லது அதற்கு மேல்), அல்லது நெஞ்சு உள்ளிழுத்தல்", "சூடாக இருத்தல் (காய்ச்சல்) அல்லது மிகக் குளிர்ச்சி", "தளர்ந்து இருத்தல், அல்லது தொட்டால் மட்டும் அசைதல்", "முதல் நாளிலேயே தோல் மஞ்சள், அல்லது உள்ளங்கை, உள்ளங்கால் மஞ்சள்", "நீல நிற உதடுகள் அல்லது நாக்கு", "பச்சை நிற வாந்தி"],
      amber: ["முதல் நாளுக்குப் பின் கண்கள் அல்லது தோல் மஞ்சள்", "தொப்புள்கொடியைச் சுற்றிச் சிவப்பு அல்லது சீழ்", "ஒவ்வொரு பாலூட்டலுக்குப் பின்னும் வாந்தி", "5-ஆம் நாளுக்குப் பின் நாளுக்கு 6-க்கும் குறைவான ஈரமான நாப்கின்கள்", "தோலில் பல சீழ்க் கொப்புளங்கள்", "கண்களிலிருந்து சீழ் அல்லது ஒட்டும் வெளியேற்றம்"],
      green: ["தும்மலும் விக்கலும்", "மூக்கில் சிறிய வெள்ளைப் புள்ளிகள்", "தூக்கத்தில் சற்று ஒழுங்கற்ற மூச்சு", "முதல் வாரங்களில் தோல் உரிதல்", "நாளுக்கு 8–12 முறை பால் குடித்தல்"]
    },
    babyRedSub: "இப்போதே குழந்தையை மருத்துவமனைக்கு அழைத்துச் செல்லுங்கள். இலவச அம்புலன்ஸுக்கு 1990 அழையுங்கள்.",
    r6wk: "உங்கள் 6 வாரப் பிரசவத்திற்குப் பின்னான பரிசோதனை (நீங்களும் குழந்தையும்)", rVax: "குழந்தையின் தடுப்பூசிகள்: {v}", rAge: "வயது {a}",
    ages: { b: "பிறந்தவுடன்", m2: "2 மாதம்", m4: "4 மாதம்", m6: "6 மாதம்", m9: "9 மாதம்", m12: "12 மாதம்", m18: "18 மாதம்", y3: "3 வயது", y5: "5 வயது" },
    vaxNote: "தேதிகளை உங்கள் குழந்தையின் சுகாதார வளர்ச்சிப் பதிவில் (CHDR) சரிபாருங்கள்."
  }
};
