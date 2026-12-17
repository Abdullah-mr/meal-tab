// Hospital bag checklist and admission date (date of confinement).
// DRAFT list written by Claude; Mohamed will replace it with the nurses' final list.
// Each item: [id, text]. Keep ids stable so saved ticks survive edits to the text.
window.BAG_TEXT = {
  en: {
    admitLater: "Not given yet, add it later", admitAdd: "Add your admission date", admitAddSub: "Enter it after your dating scan, when the clinic gives it",
    title: "Hospital bag", qa: "Hospital bag", sub: "Admission date and what to pack",
    admitT: "Admission date (date of confinement)",
    admitHelp: "The day your doctor or clinic asked you to come to hospital. It is often written in your pregnancy record. Not given yet? Leave it empty.",
    admitSave: "Save date", admitClear: "Remove date",
    admitIn: "Admission in {n} days", admitTom: "Admission is tomorrow", admitToday: "Admission is today", admitPast: "Admission date has passed",
    admitOn: "Hospital admission: {d}",
    rAdmit: "Hospital admission", rBag: "Pack your hospital bag",
    cal: "Remind me (phone calendar)",
    packed: "{a} of {b} packed", clear: "Clear all ticks",
    draft: "Draft list. Your hospital may ask for other things, so follow what your clinic tells you.",
    goNow: "Do not wait for this date if you have bleeding, water leaking, strong regular pains or the baby moves less. Go to hospital at once.",
    groups: [
      ["Documents", [["rec", "Pregnancy record (ANC card) and clinic book"], ["nic", "National ID card (NIC)"], ["scans", "Scan reports and blood test results"], ["marr", "Copy of marriage certificate (for birth registration)"], ["nums", "Important phone numbers written on paper"]]],
      ["For you", [["dress", "3–4 front-opening dresses or nighties (easy for breastfeeding)"], ["under", "Underwear, 5–6"], ["bra", "2 feeding bras"], ["pads", "Sanitary pads, 2 packets"], ["cloth", "2 cloths or bed sheets"], ["towel", "Towel"], ["wash", "Soap, toothbrush, toothpaste, comb"], ["slip", "Slippers"], ["plate", "Plate, cup, spoon and a water bottle"], ["flask", "Flask for hot water"]]],
      ["For baby", [["bclothes", "Baby clothes, 4–5 sets"], ["napkin", "Cloth napkins (nappies), 1–2 dozen"], ["bwrap", "2–3 soft cloths to wrap the baby"], ["btowel", "Baby towel"], ["cap", "Baby cap, mittens and socks"], ["cotton", "Cotton wool"]]],
      ["Other", [["phone", "Phone and charger"], ["money", "Some money"], ["bagd", "A bag for used clothes"], ["snack", "Light snacks (biscuits)"]]]
    ]
  },
  si: {
    admitLater: "තවම දී නැත, පසුව එක් කරන්න", admitAdd: "රෝහලට ඇතුළත් වන දිනය එක් කරන්න", admitAddSub: "dating scan එකෙන් පසු සායනය දුන් විට එය ඇතුළත් කරන්න",
    title: "රෝහල් බෑගය", qa: "රෝහල් බෑගය", sub: "ඇතුළත් වන දිනය සහ ගෙන යා යුතු දේ",
    admitT: "රෝහලට ඇතුළත් වන දිනය (date of confinement)",
    admitHelp: "වෛද්‍යවරයා හෝ සායනය ඔබට රෝහලට එන්න කී දිනය. එය බොහෝ විට ඔබේ ගර්භණී වාර්තාවේ ලියා ඇත. තවම දුන්නේ නැත්නම් හිස්ව තබන්න.",
    admitSave: "දිනය සුරකින්න", admitClear: "දිනය ඉවත් කරන්න",
    admitIn: "තව දින {n} කින් ඇතුළත් වීම", admitTom: "ඇතුළත් වීම හෙට", admitToday: "ඇතුළත් වීම අද", admitPast: "ඇතුළත් වන දිනය පසු වී ඇත",
    admitOn: "රෝහලට ඇතුළත් වීම: {d}",
    rAdmit: "රෝහලට ඇතුළත් වීම", rBag: "රෝහල් බෑගය සූදානම් කරන්න",
    cal: "මතක් කරන්න (දුරකථන දින දර්ශනය)",
    packed: "{b} න් {a} ක් සූදානම්", clear: "සියලු ලකුණු ඉවත් කරන්න",
    draft: "මෙය කෙටුම්පත් ලැයිස්තුවකි. ඔබේ රෝහල වෙනත් දේ ඉල්ලිය හැක, එබැවින් සායනය කියන දේ අනුගමනය කරන්න.",
    goNow: "ලේ යාම, වතුර කාන්දු වීම, නිතර දැඩි වේදනා හෝ බබාගේ චලනය අඩු වුවහොත් මේ දිනය එනතුරු රැඳී නොසිටින්න. වහාම රෝහලට යන්න.",
    groups: [
      ["ලියකියවිලි", [["rec", "ගර්භණී වාර්තාව (ANC card) සහ සායන පොත"], ["nic", "ජාතික හැඳුනුම්පත (NIC)"], ["scans", "ස්කෑන් වාර්තා සහ රුධිර පරීක්ෂණ ප්‍රතිඵල"], ["marr", "විවාහ සහතිකයේ පිටපතක් (උප්පැන්න ලියාපදිංචියට)"], ["nums", "වැදගත් දුරකථන අංක කඩදාසියක ලියා"]]],
      ["ඔබට", [["dress", "ඉදිරියෙන් විවෘත කළ හැකි ගවුම් 3–4 (මව්කිරි දීමට පහසු)"], ["under", "යට ඇඳුම් 5–6"], ["bra", "මව්කිරි දීමේ බ්‍රා 2"], ["pads", "සනීපාරක්ෂක තුවා (pads) පැකට් 2"], ["cloth", "රෙදි කඩ හෝ ඇඳ ඇතිරිලි 2"], ["towel", "තුවායක්"], ["wash", "සබන්, දත් බුරුසුව, දත් බෙහෙත්, පනාව"], ["slip", "සෙරෙප්පු"], ["plate", "පිඟාන, කෝප්පය, හැන්ද සහ වතුර බෝතලයක්"], ["flask", "උණු වතුර ෆ්ලාස්කුවක්"]]],
      ["බබාට", [["bclothes", "බබාගේ ඇඳුම් කට්ටල 4–5"], ["napkin", "රෙදි නැපි (napkins) දුසිම් 1–2"], ["bwrap", "බබා ඔතන්න මෘදු රෙදි 2–3"], ["btowel", "බබාගේ තුවාය"], ["cap", "බබාගේ තොප්පිය, අත් මේස් සහ කකුල් මේස්"], ["cotton", "පුළුන්"]]],
      ["වෙනත්", [["phone", "දුරකථනය සහ චාජරය"], ["money", "මුදල් ටිකක්"], ["bagd", "පාවිච්චි කළ ඇඳුම් දාන්න බෑගයක්"], ["snack", "සැහැල්ලු කෑම (බිස්කට්)"]]]
    ]
  },
  ta: {
    admitLater: "இன்னும் தரப்படவில்லை, பின்னர் சேர்க்கிறேன்", admitAdd: "அனுமதி தேதியைச் சேர்க்கவும்", admitAddSub: "dating scan பிறகு கிளினிக் தரும்போது அதை உள்ளிடுங்கள்",
    title: "மருத்துவமனைப் பை", qa: "மருத்துவமனைப் பை", sub: "அனுமதி தேதியும் எடுத்துச் செல்ல வேண்டியவையும்",
    admitT: "மருத்துவமனையில் சேரும் தேதி (date of confinement)",
    admitHelp: "மருத்துவர் அல்லது கிளினிக் உங்களை மருத்துவமனைக்கு வரச் சொன்ன நாள். இது பெரும்பாலும் உங்கள் கர்ப்பப் பதிவேட்டில் எழுதப்பட்டிருக்கும். இன்னும் தரப்படவில்லை என்றால் காலியாக விடுங்கள்.",
    admitSave: "தேதியைச் சேமி", admitClear: "தேதியை நீக்கு",
    admitIn: "இன்னும் {n} நாட்களில் அனுமதி", admitTom: "அனுமதி நாளை", admitToday: "அனுமதி இன்று", admitPast: "அனுமதி தேதி கடந்துவிட்டது",
    admitOn: "மருத்துவமனை அனுமதி: {d}",
    rAdmit: "மருத்துவமனை அனுமதி", rBag: "மருத்துவமனைப் பையைத் தயார் செய்யுங்கள்",
    cal: "நினைவூட்டு (தொலைபேசி நாட்காட்டி)",
    packed: "{b} இல் {a} தயார்", clear: "எல்லா குறிகளையும் நீக்கு",
    draft: "இது வரைவுப் பட்டியல். உங்கள் மருத்துவமனை வேறு பொருட்களைக் கேட்கலாம், எனவே கிளினிக் சொல்வதைப் பின்பற்றுங்கள்.",
    goNow: "இரத்தப்போக்கு, நீர் கசிவு, தொடர்ந்த கடும் வலி அல்லது குழந்தையின் அசைவு குறைந்தால் இந்தத் தேதி வரை காத்திருக்க வேண்டாம். உடனே மருத்துவமனைக்குச் செல்லுங்கள்.",
    groups: [
      ["ஆவணங்கள்", [["rec", "கர்ப்பப் பதிவேடு (ANC card) மற்றும் கிளினிக் புத்தகம்"], ["nic", "தேசிய அடையாள அட்டை (NIC)"], ["scans", "ஸ்கேன் அறிக்கைகள், இரத்தப் பரிசோதனை முடிவுகள்"], ["marr", "திருமணச் சான்றிதழின் பிரதி (பிறப்புப் பதிவுக்கு)"], ["nums", "முக்கிய தொலைபேசி எண்கள் காகிதத்தில் எழுதி"]]],
      ["உங்களுக்கு", [["dress", "முன்பக்கம் திறக்கக்கூடிய ஆடைகள் 3–4 (பாலூட்ட எளிது)"], ["under", "உள்ளாடைகள் 5–6"], ["bra", "பாலூட்டும் பிரா 2"], ["pads", "சானிட்டரி பேட்கள் 2 பாக்கெட்"], ["cloth", "துணிகள் அல்லது படுக்கை விரிப்புகள் 2"], ["towel", "துவாய்"], ["wash", "சவர்க்காரம், பல் துலக்கி, பற்பசை, சீப்பு"], ["slip", "செருப்பு"], ["plate", "தட்டு, கோப்பை, கரண்டி, தண்ணீர்ப் போத்தல்"], ["flask", "சுடுநீர் பிளாஸ்க்"]]],
      ["குழந்தைக்கு", [["bclothes", "குழந்தை ஆடைகள் 4–5 செட்"], ["napkin", "துணி நாப்கின்கள் 1–2 டசன்"], ["bwrap", "குழந்தையைச் சுற்ற மென்மையான துணிகள் 2–3"], ["btowel", "குழந்தைத் துவாய்"], ["cap", "குழந்தைத் தொப்பி, கையுறை, காலுறை"], ["cotton", "பஞ்சு"]]],
      ["மற்றவை", [["phone", "தொலைபேசி மற்றும் சார்ஜர்"], ["money", "கொஞ்சம் பணம்"], ["bagd", "பயன்படுத்திய ஆடைகளுக்கு ஒரு பை"], ["snack", "இலேசான சிற்றுண்டி (பிஸ்கட்)"]]]
    ]
  }
};
