// Danger-word check for the chat. It runs on the phone, before and without the AI, so the emergency
// card shows at once, even if the server is slow or down. It is meant to show too often rather than too rarely.
// Covers English, Sinhala, Tamil, and Sinhala/Tamil typed in English letters. DRAFT: needs a native speaker check.
(function () {
  var SELF = [
    /kill (myself|my ?self|my baby|the baby)|suicid|end my life|(want|going) to die|(harm|hurt)(ing)? (myself|my ?self|my baby|the baby)|better off dead/i,
    /සිය ?දිවි|දිවි නසා|මැරෙන්න (හිතෙ|ඕන|ඕනෑ|යන)|මැරිලා යන්න|දරුවා(ව)? මරන්න/,
    /தற்கொலை|சாக (வேண்டும்|வேணும்|தோன்று|விரும்பு)|செத்து(ப் ?போ|டலாம்)|உயிரை (மாய்|விட)|குழந்தையை(க்)? கொல்ல/,
    /\b(marenna|merenna) (hithe|one|ona)|siya ?divi|\bsaaga (venum|vendum|thonu)|tharkolai|thatkolai/i
  ];
  var RED = [
    // English
    /bleed|\bbled\b|blood (is )?(clot|coming|came|loss|from|on my|in my (under|pant|pad))|passing (blood|clots)|heavy (period|spotting)|spotting/i,
    /convuls|seizure|having (a )?fits?\b|\bfits\b|faint(ed|ing)|passed out|unconscious/i,
    /(severe|bad|terrible|worst|strong|splitting) head ?ache|head ?ache.{0,40}(blur|vision|eyes|swell|swollen)|blur(red|ry)|flashing lights|(can ?not|can't|cant) see/i,
    /(not|n't|nt|no|less|fewer|reduced|stopped|hardly|without)\b.{0,24}(mov(e|ing|ement)|kick)|(mov(e|ing|ements?)|kick(s|ing)?)\b.{0,24}(less|fewer|reduced|stopped|slow|weak)/i,
    /water(s)? (just )?(broke|broken|break|leak|gush)|(leaking|gush)/i,
    /chest pain|(can ?not|can't|cant|hard to|difficult|trouble|short(ness)?( of)?|struggling).{0,14}breath|breathless/i,
    /(severe|strong|constant|terrible|unbearable|bad).{0,12}(abdom\w*|belly|stomach|tummy|womb) (pain|ache)|(high|very high) fever/i,
    /baby.{0,30}(not feeding|won't feed|wont feed|blue|floppy|not waking|won't wake|wont wake|not breathing|breathing fast|fever)|(blue lips|green vomit)/i,
    // Sinhala
    /ලේ ?(යන|යනව|ගියා|එන|ආව|ගල|පහ|වහ|කැටි|දාන)|රුධිර(ය)? ?(වහන|ගල|පිට)|ලේ ගැල|රුධිර කැටි/,
    /වලිප්පු|සිහි ?(ය )?(නැති|නැත|මූර්ඡා)|ක්ලාන්ත|කලන්ත/,
    /(දරුණු|තද|දැඩි|ගොඩක්|හරියට|ලොකු).{0,8}(හිසරද|හිසේ|ඔළුව)|(හිසරද|ඔළුව).{0,30}(පෙනීම|ඇස්|ඉදිම)|පෙනීම.{0,10}(බොඳ|අඩු|නැ)|ඇස් (බොඳ|පේන්නේ නැ)/,
    /(චලන|හෙල්ල|දඟල|පයින් ගහ|ගැස්ම).{0,24}(නැ|නෑ|අඩු|නැවත|නවත)|(අඩුවෙන්|අඩුයි).{0,12}(චලන|හෙල්ල|දඟල)/,
    /(වතුර|දියර).{0,10}(කැඩ|ගල|ගියා|යනව|පිට)|වතුර මල්ල/,
    /පපුවේ.{0,8}(වේදනා|රිදෙ|කැක්)|හුස්ම.{0,14}(අමාරු|බැ|හිර)|හති/,
    /(දරුණු|තද|දැඩි|ගොඩක්|හරියට).{0,10}(බඩ|උදර).{0,12}(වේදනා|රිදෙ|කැක්)|(අධික|තද|ගොඩක්).{0,6}උණ/,
    /(දරුවා|බබා|බිළිඳා).{0,20}(කිරි බොන්නේ නැ|කිරි බොන්නෙ නෑ|නිල් ?(පාට|වෙල)|අවදි වෙන්නේ නැ|හුස්ම)/,
    // Tamil
    /(இரத்த|ரத்த)(ப் ?போக்கு|ம்? ?(வரு|வந்த|போகு|போகிற|போகுது|கசி|கட்டி|படு))|உதிர(ப் ?போக்கு|ம்)/,
    /வலிப்பு|மயக்கம்|மயங்கி|சுயநினைவு/,
    /(கடும்|கடுமையான|மோசமான|அதிக|பயங்கர).{0,4}(தலைவலி|தலை வலி)|பார்வை.{0,10}(மங்க|தெரியவில்லை|குறை)|கண்.{0,8}(மங்க|தெரியவில்லை)/,
    /அசை(வு|வுகள்|யவில்லை|யல|வே).{0,20}(குறை|இல்லை|நின்று)|அசையவில்லை|அசையல|உதை.{0,14}(குறை|இல்லை|வில்லை)/,
    /(பனிக்குட|தண்ணீர்க்குட)|(நீர்|தண்ணீர்).{0,8}(உடைந்|கசி|போகிற)/,
    /(நெஞ்சு|மார்பு) ?வலி|மூச்சு(த்| )? ?(திணற|விட முடிய|விட கஷ்ட|வாங்கு|எடுக்க)/,
    /(கடும்|கடுமையான|தாங்க முடியாத|அதிக).{0,4}(வயிற்று ?வலி|வயிறு வலி|காய்ச்சல்)/,
    /குழந்தை.{0,20}(பால் குடிக்கவில்லை|பால் குடிக்கல|நீல|எழவில்லை|மூச்சு)/,
    // Sinhala and Tamil in English letters
    /\ble (yan|en|gal|giya|awa|aawa|pahan)|lee (yan|en|gal)|walippu|valippu|kalanth|klantha|sihi ?nathi/i,
    /(hellen|hell?enn|dangal).{0,16}(na|ne|nee|nehe|nathi|adu)\b|(adu(wen)?).{0,10}(hell|dangal)|wathura (kad|gal|giya)/i,
    /husma.{0,14}(amaru|ba\b|be\b|hira)|papuwe.{0,8}(wedana|ridenawa|kakkum)|(thada|godak|darunu).{0,8}(hisarada|oluwa|bade)/i,
    /ra(th|tt?h?)am (var|pog|vand|vanth)|ratha ?p?pokku|mayak?kam|moochu.{0,14}(thin|vida|kash)|nenj[ua] ?vali/i,
    /asai(ya|vu|yala).{0,16}(illa|kurai|kora|la\b)|asaiyala|pani ?k?kudam|(kadum|romba).{0,10}(thalai ?vali|vayitru ?vali)/i
  ];
  function any(list, s) { return list.some(function (r) { return r.test(s); }); }
  // "self", "red" or ""
  window.MACARE_SIGNS = function (text) { var s = String(text || "").replace(/[’‘]/g, "'").replace(/\u200c/g, ""); return any(SELF, s) ? "self" : any(RED, s) ? "red" : ""; };
})();
