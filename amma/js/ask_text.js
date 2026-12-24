// Words for "Ask MaCare" (the AI chat). English, Sinhala, Tamil.
// Sinhala and Tamil: DRAFT, need a native speaker check.
window.ASK_TEXT = {
  en: {
    title: "Ask MaCare", sub: "Questions answered from Sri Lankan guidelines", ai: "AI assistant",
    introT: "Before you start", intro: [
      "You are talking to an AI, not a doctor or midwife. It can make mistakes.",
      "It gives general information from Sri Lankan maternal care guidelines. It cannot diagnose you or change your medicines.",
      "Your question is sent over the internet to an AI service outside Sri Lanka. Do not type your name, phone number or NIC number.",
      "In an emergency do not wait for an answer. Call 1990 or go to hospital."
    ], start: "I understand, start",
    hello: "Hello! What would you like to know? You can write in English, Sinhala or Tamil.",
    ph: "Type your question", send: "Send", you: "You", wait: "Looking in the guidelines…", left: "{n} letters too many",
    sources: "From", page: "p. {p}", appSrc: "MaCare guide", draftSrc: "not yet checked by a consultant", noSrc: "No guideline was used for this answer. Please ask your midwife or doctor.",
    foot: "AI answer. General information only. Your midwife or doctor knows your own case.",
    report: "Report a wrong answer", reportHead: "MaCare chat: please check this answer", clear: "Clear chat", keep: "This chat is not saved. It disappears when you close the app.",
    dangerT: "Is this happening now?", danger: "Do not wait for an answer. Go to the nearest hospital now, day or night.", call1990: "Call 1990 ambulance (free)", signs: "See all danger signs",
    helpT: "You are not alone", help: "If you may hurt yourself or your baby, call now or tell someone near you. The call is free.", call1926: "Call 1926 mental health line",
    offline: "The chat needs internet. The danger signs page works without it.",
    err: { failed: "Sorry, no answer came. Please try again.", busy: "Many mothers are asking now. Please try again in a minute.", phone_limit: "You have reached today's limit of questions. Please come back tomorrow, or ask your midwife.", day_full: "The chat is full for today. Please come back tomorrow, or ask your midwife.", off: "The chat is resting now. Please try later.", refused: "I cannot answer that one. Please ask your midwife or doctor." }, retry: "Try again",
    asks: { planning: ["What should I do before getting pregnant?", "When do I start folic acid?", "How long should I wait between pregnancies?"],
      pregnant: ["When are my clinic visits?", "Can I take iron and calcium together?", "What is the OGTT test?", "What foods should I avoid?"],
      postpartum: ["When will the midwife visit me?", "How often should I breastfeed?", "Which family planning is safe while breastfeeding?"] },
    pv: "Ask MaCare: when you ask the AI a question, your question, the last few messages, your language and your stage (such as pregnant) go to our server and to an AI company (Anthropic) outside Sri Lanka to write the answer. Your name, dates and logs are not sent. Our server does not keep the chat. The AI company may keep it for a limited time for safety."
  },
  si: {
    title: "MaCare ගෙන් අසන්න", sub: "ශ්‍රී ලංකා මාර්ගෝපදේශ අනුව පිළිතුරු", ai: "AI සහායක",
    introT: "ආරම්භ කිරීමට පෙර", intro: [
      "ඔබ කතා කරන්නේ AI එකක් සමඟයි, වෛද්‍යවරයෙකු හෝ PHM මහත්මියක සමඟ නොවේ. එයට වැරදිය හැක.",
      "එය ශ්‍රී ලංකාවේ මාතෘ සත්කාර මාර්ගෝපදේශවල ඇති සාමාන්‍ය තොරතුරු ලබා දෙයි. එයට ඔබේ රෝග තීරණය කිරීමට හෝ බෙහෙත් වෙනස් කිරීමට නොහැක.",
      "ඔබේ ප්‍රශ්නය අන්තර්ජාලය හරහා ශ්‍රී ලංකාවෙන් පිටත AI සේවාවකට යවනු ලැබේ. ඔබේ නම, දුරකථන අංකය හෝ හැඳුනුම්පත් අංකය ලියන්න එපා.",
      "හදිසි අවස්ථාවකදී පිළිතුරක් එනතුරු ඉන්න එපා. 1990 අමතන්න, නැතහොත් රෝහලට යන්න."
    ], start: "මට තේරුණා, අරඹමු",
    hello: "ආයුබෝවන්! ඔබට දැනගන්න ඕනෑ මොනවාද? සිංහලෙන්, දෙමළෙන් හෝ ඉංග්‍රීසියෙන් ලියන්න පුළුවන්.",
    ph: "ඔබේ ප්‍රශ්නය ලියන්න", send: "යවන්න", you: "ඔබ", wait: "මාර්ගෝපදේශ බලමින්…", left: "අකුරු {n}ක් වැඩියි",
    sources: "මූලාශ්‍රය", page: "පිටුව {p}", appSrc: "MaCare මඟපෙන්වීම", draftSrc: "විශේෂඥ වෛද්‍යවරයෙකු තවම පරීක්ෂා කර නැත", noSrc: "මෙම පිළිතුරට මාර්ගෝපදේශයක් භාවිත කර නැත. කරුණාකර ඔබේ PHM මහත්මියගෙන් හෝ වෛද්‍යවරයාගෙන් අසන්න.",
    foot: "AI පිළිතුරකි. සාමාන්‍ය තොරතුරු පමණි. ඔබේ තත්ත්වය දන්නේ ඔබේ PHM මහත්මිය හෝ වෛද්‍යවරයාය.",
    report: "වැරදි පිළිතුරක් දන්වන්න", reportHead: "MaCare chat: මෙම පිළිතුර පරීක්ෂා කරන්න", clear: "සංවාදය මකන්න", keep: "මෙම සංවාදය සුරැකෙන්නේ නැත. ඇප් එක වැසූ විට එය මැකී යයි.",
    dangerT: "මෙය දැන් සිදු වෙනවාද?", danger: "පිළිතුරක් එනතුරු ඉන්න එපා. දිවා රෑ කවර වේලාවක වුවත් දැන්ම ළඟම රෝහලට යන්න.", call1990: "1990 ගිලන් රථය අමතන්න (නොමිලේ)", signs: "සියලු අනතුරු ලකුණු බලන්න",
    helpT: "ඔබ තනිවී නැත", help: "ඔබට හෝ දරුවාට හානියක් කරගන්න සිතෙනවා නම්, දැන්ම අමතන්න, නැතහොත් ළඟ සිටින කෙනෙකුට කියන්න. ඇමතුම නොමිලේ.", call1926: "1926 මානසික සෞඛ්‍ය අංකය අමතන්න",
    offline: "මෙම සංවාදයට අන්තර්ජාලය අවශ්‍යයි. අනතුරු ලකුණු පිටුව අන්තර්ජාලය නැතිවද ක්‍රියා කරයි.",
    err: { failed: "සමාවන්න, පිළිතුරක් ලැබුණේ නැත. නැවත උත්සාහ කරන්න.", busy: "දැන් බොහෝ මව්වරුන් ප්‍රශ්න අසනවා. විනාඩියකින් නැවත උත්සාහ කරන්න.", phone_limit: "අදට ඇසිය හැකි ප්‍රශ්න ගණන අවසන්. හෙට නැවත එන්න, නැතහොත් ඔබේ PHM මහත්මියගෙන් අසන්න.", day_full: "අදට සංවාද සේවය පිරී ඇත. හෙට නැවත එන්න, නැතහොත් ඔබේ PHM මහත්මියගෙන් අසන්න.", off: "සංවාද සේවය දැන් නවතා ඇත. පසුව උත්සාහ කරන්න.", refused: "මට එයට පිළිතුරු දිය නොහැක. කරුණාකර ඔබේ PHM මහත්මියගෙන් හෝ වෛද්‍යවරයාගෙන් අසන්න." }, retry: "නැවත උත්සාහ කරන්න",
    asks: { planning: ["ගැබ් ගැනීමට පෙර මා කළ යුත්තේ කුමක්ද?", "ෆෝලික් අම්ලය ගන්න පටන් ගන්නේ කවදාද?", "දරුවන් දෙදෙනෙකු අතර කොපමණ කාලයක් තැබිය යුතුද?"],
      pregnant: ["මගේ සායන දින කවදාද?", "යකඩ සහ කැල්සියම් පෙති එකට ගන්න පුළුවන්ද?", "OGTT පරීක්ෂාව කියන්නේ කුමක්ද?", "නොකෑ යුතු ආහාර මොනවාද?"],
      postpartum: ["PHM මහත්මිය ගෙදර එන්නේ කවදාද?", "දිනකට කී වතාවක් මව්කිරි දිය යුතුද?", "මව්කිරි දෙන විට ආරක්ෂිත පවුල් සැලසුම් ක්‍රම මොනවාද?"] },
    pv: "MaCare ගෙන් අසන්න: ඔබ AI එකෙන් ප්‍රශ්නයක් ඇසූ විට, පිළිතුර ලිවීම සඳහා ඔබේ ප්‍රශ්නය, අවසන් පණිවිඩ කිහිපය, භාෂාව සහ ඔබේ අවධිය (උදා: ගැබිණි) අපගේ සේවාදායකයට සහ ශ්‍රී ලංකාවෙන් පිටත AI සමාගමකට (Anthropic) යවනු ලැබේ. ඔබේ නම, දින සහ සටහන් යවන්නේ නැත. අපගේ සේවාදායකය සංවාදය තබා ගන්නේ නැත. ආරක්ෂාව සඳහා AI සමාගම එය සීමිත කාලයක් තබා ගත හැක."
  },
  ta: {
    title: "MaCare-இடம் கேளுங்கள்", sub: "இலங்கை வழிகாட்டல்களின்படி பதில்கள்", ai: "AI உதவியாளர்",
    introT: "தொடங்கும் முன்", intro: [
      "நீங்கள் பேசுவது ஒரு AI உடன், மருத்துவருடனோ மருத்துவமாதுடனோ அல்ல. அது தவறு செய்யலாம்.",
      "இலங்கையின் தாய்மைப் பராமரிப்பு வழிகாட்டல்களில் உள்ள பொதுவான தகவல்களை இது தருகிறது. உங்கள் நோயைக் கண்டறியவோ மருந்துகளை மாற்றவோ இதனால் முடியாது.",
      "உங்கள் கேள்வி இணையம் வழியாக இலங்கைக்கு வெளியே உள்ள AI சேவைக்கு அனுப்பப்படும். உங்கள் பெயர், தொலைபேசி எண், அடையாள அட்டை எண்ணை எழுத வேண்டாம்.",
      "அவசரநிலையில் பதிலுக்காகக் காத்திருக்க வேண்டாம். 1990 அழையுங்கள் அல்லது மருத்துவமனைக்குச் செல்லுங்கள்."
    ], start: "புரிந்தது, தொடங்கலாம்",
    hello: "வணக்கம்! நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்? தமிழ், சிங்களம் அல்லது ஆங்கிலத்தில் எழுதலாம்.",
    ph: "உங்கள் கேள்வியை எழுதுங்கள்", send: "அனுப்பு", you: "நீங்கள்", wait: "வழிகாட்டல்களைப் பார்க்கிறது…", left: "{n} எழுத்துகள் அதிகம்",
    sources: "ஆதாரம்", page: "பக். {p}", appSrc: "MaCare வழிகாட்டி", draftSrc: "நிபுணர் இன்னும் சரிபார்க்கவில்லை", noSrc: "இந்தப் பதிலுக்கு வழிகாட்டல் எதுவும் பயன்படுத்தப்படவில்லை. உங்கள் மருத்துவமாது அல்லது மருத்துவரிடம் கேளுங்கள்.",
    foot: "AI பதில். பொதுவான தகவல் மட்டுமே. உங்கள் நிலையை அறிந்தவர் உங்கள் மருத்துவமாது அல்லது மருத்துவர்.",
    report: "தவறான பதிலைத் தெரிவிக்க", reportHead: "MaCare chat: இந்தப் பதிலைச் சரிபார்க்கவும்", clear: "உரையாடலை அழி", keep: "இந்த உரையாடல் சேமிக்கப்படாது. செயலியை மூடியதும் மறைந்துவிடும்.",
    dangerT: "இது இப்போது நடக்கிறதா?", danger: "பதிலுக்காகக் காத்திருக்க வேண்டாம். பகலோ இரவோ, இப்போதே அருகிலுள்ள மருத்துவமனைக்குச் செல்லுங்கள்.", call1990: "1990 ஆம்புலன்ஸை அழையுங்கள் (இலவசம்)", signs: "எல்லா ஆபத்து அறிகுறிகளையும் பார்க்க",
    helpT: "நீங்கள் தனியாக இல்லை", help: "உங்களுக்கோ குழந்தைக்கோ தீங்கு செய்யத் தோன்றினால், இப்போதே அழையுங்கள் அல்லது அருகில் உள்ளவரிடம் சொல்லுங்கள். அழைப்பு இலவசம்.", call1926: "1926 மனநல உதவி எண்ணை அழையுங்கள்",
    offline: "இந்த உரையாடலுக்கு இணையம் தேவை. ஆபத்து அறிகுறிகள் பக்கம் இணையம் இல்லாமலும் இயங்கும்.",
    err: { failed: "மன்னிக்கவும், பதில் வரவில்லை. மீண்டும் முயற்சிக்கவும்.", busy: "இப்போது பல தாய்மார் கேட்கிறார்கள். ஒரு நிமிடத்தில் மீண்டும் முயற்சிக்கவும்.", phone_limit: "இன்றைய கேள்விகளின் எண்ணிக்கை முடிந்தது. நாளை வாருங்கள் அல்லது உங்கள் மருத்துவமாதுவிடம் கேளுங்கள்.", day_full: "இன்றைக்கு உரையாடல் சேவை நிறைந்துவிட்டது. நாளை வாருங்கள் அல்லது உங்கள் மருத்துவமாதுவிடம் கேளுங்கள்.", off: "உரையாடல் சேவை இப்போது நிறுத்தப்பட்டுள்ளது. பிறகு முயற்சிக்கவும்.", refused: "இதற்கு என்னால் பதில் சொல்ல முடியாது. உங்கள் மருத்துவமாது அல்லது மருத்துவரிடம் கேளுங்கள்." }, retry: "மீண்டும் முயற்சி",
    asks: { planning: ["கர்ப்பம் தரிக்கும் முன் நான் என்ன செய்ய வேண்டும்?", "ஃபோலிக் அமிலம் எப்போது தொடங்க வேண்டும்?", "இரண்டு கர்ப்பங்களுக்கு இடையே எவ்வளவு இடைவெளி வேண்டும்?"],
      pregnant: ["எனது கிளினிக் வருகைகள் எப்போது?", "இரும்பு, கால்சியம் மாத்திரைகளை ஒன்றாக எடுக்கலாமா?", "OGTT பரிசோதனை என்றால் என்ன?", "எந்த உணவுகளைத் தவிர்க்க வேண்டும்?"],
      postpartum: ["மருத்துவமாது எப்போது வீட்டுக்கு வருவார்?", "ஒரு நாளில் எத்தனை முறை பாலூட்ட வேண்டும்?", "பாலூட்டும்போது பாதுகாப்பான குடும்பக் கட்டுப்பாட்டு முறைகள் எவை?"] },
    pv: "MaCare-இடம் கேளுங்கள்: நீங்கள் AI-இடம் கேள்வி கேட்கும்போது, பதில் எழுத உங்கள் கேள்வி, கடைசி சில செய்திகள், மொழி, உங்கள் நிலை (எ.கா. கர்ப்பம்) ஆகியவை எங்கள் சேவையகத்துக்கும் இலங்கைக்கு வெளியே உள்ள AI நிறுவனத்துக்கும் (Anthropic) அனுப்பப்படும். உங்கள் பெயர், தேதிகள், பதிவுகள் அனுப்பப்படாது. எங்கள் சேவையகம் உரையாடலை வைத்திருக்காது. பாதுகாப்புக்காக AI நிறுவனம் அதைக் குறிப்பிட்ட காலம் வைத்திருக்கலாம்."
  }
};
