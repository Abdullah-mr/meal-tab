// Text for js/grow.js: IVF due date, baby size by week, and the food plan. DRAFT: needs consultant
// review (and a dietitian if possible); Sinhala and Tamil need a native speaker check.
// Sources: ACOG Committee Opinion 700 (IVF dating: transfer + 266 − embryo age), Hadlock-based average
// fetal length/weight tables, IOM 2009 extra energy (T2 +340, T3 +452 kcal, breastfeeding +500),
// WHO ANC 2016, NHS "Foods to avoid in pregnancy", Sri Lanka FHB food-based dietary guidelines.
window.GROW_TEXT = {};
window.GROW_TEXT.en = {
  // IVF
  ivfBtn: "IVF pregnancy (embryo transfer date)", ivfDate: "Embryo transfer date", ivfDay: "Age of the embryo at transfer",
  ivfDays: [["3", "Day 3 embryo"], ["5", "Day 5 blastocyst"], ["6", "Day 6 blastocyst"]],
  ivfNote: "For IVF, the due date is counted from the transfer: transfer date + 266 days − the embryo's age. If your fertility doctor wrote a due date, use that instead.",
  ivfCalc: "IVF pregnancy? Work out my due date", ivfUse: "Use this due date", ivfDue: "Due date: {d}",
  // baby size
  sizeT: "Baby's average size", sizeLen: "Length", sizeWt: "Weight", sizeAll: "See all weeks",
  sizeNoteCrl: "Up to 19 weeks, length is measured from the head to the bottom.", sizeNoteCh: "From 20 weeks, length is measured from head to heel.",
  sizeVary: "These are averages. Healthy babies vary, and Sri Lankan babies are often a little smaller. Your own baby's size is on your scan report (EBW) and checked by your fundal height at clinic.",
  sizeChartT: "Baby's size week by week", sizeWeek: "Week", gram: "g", kg: "kg", cm: "cm", now: "now",
  // food plan
  dietT: "My food plan", dietSub: "Sri Lankan meals for your stage", dietRow: "Food for this week",
  stageLbl: { plan: "Planning a pregnancy", t1: "Weeks 1–13 (first trimester)", t2: "Weeks 14–27 (second trimester)", t3: "Weeks 28–40 (third trimester)", bf: "Breastfeeding" },
  extra: { plan: "No extra food is needed. Reach a healthy weight and take your folic acid tablet every day.", t1: "You do not need to eat for two. No extra food is needed yet. Eat small, regular meals.",
    t2: "Add one small extra meal a day (about 340 kcal), like a glass of milk and a cup of boiled kadala.", t3: "Add a little more each day (about 450 kcal), like one extra small meal and a fruit.",
    bf: "Breastfeeding uses about 500 kcal a day. Eat one extra small meal, and drink a glass of water each time you feed." },
  vegLbl: "I am vegetarian", menuT: "A sample day", focusT: "Most important now", forYouT: "For you", avoidT: "Avoid or limit",
  meals: ["Early morning", "Breakfast", "Mid-morning", "Lunch", "Evening", "Dinner", "Bedtime"],
  menu: {
    early: { n: ["If you feel sick: plain biscuits or a cracker before getting up, and a glass of water."], v: ["If you feel sick: plain biscuits or a cracker before getting up, and a glass of water."] },
    base: {
      n: [null, "String hoppers or 2 slices of wholemeal bread, dhal curry, pol sambol, and a boiled egg.", "A fruit: guava, orange, banana or ripe papaya.",
        "{rice} of red or white rice, fish or chicken curry, a green leaf mallum (gotukola, mukunuwenna or kankun) and a vegetable curry.",
        "A cup of milk or plain curd, with boiled kadala or green gram (mung).", "Pittu, roti or a small plate of rice, a vegetable curry, and fried sprats (haalmasso) or an egg."],
      v: [null, "String hoppers or 2 slices of wholemeal bread, dhal curry, pol sambol, and a glass of milk.", "A fruit: guava, orange, banana or ripe papaya.",
        "{rice} of red or white rice, dhal or soya meat curry, a green leaf mallum (gotukola, mukunuwenna or kankun), a vegetable curry, and a cup of curd.",
        "A cup of milk or plain curd, with boiled kadala or green gram (mung).", "Pittu, roti or a small plate of rice, a vegetable curry, and chickpea or soya curry."] },
    bed: "A glass of warm milk.", rice: { plan: "1 cup", t1: "1 cup", t2: "1 to 1½ cups", t3: "1 to 1½ cups", bf: "1½ cups" }, riceSugar: "About 1 cup (red rice is best)"
  },
  focus: {
    plan: [["Folic acid", "Take your folic acid tablet daily from now. It protects the baby's spine."], ["Healthy weight", "Starting pregnancy at a healthy weight lowers the risk of diabetes and high BP."], ["Iron", "Green leaves, dhal, sprats and meat build your blood before pregnancy."]],
    t1: [["Folate", "Green leaves, dhal and oranges, as well as your folic acid tablet."], ["Morning sickness", "Small dry meals often, ginger tea, and less oily food. Sip water through the day."], ["Water", "8 to 10 glasses a day, more in hot weather."]],
    t2: [["Iron", "Sprats, green leaves, dhal, meat and eggs. Eat them with lime, orange or guava to absorb more iron."], ["Calcium", "Milk, curd, sprats with their bones, and green leaves. Take the calcium tablet too."], ["Protein", "Fish, eggs, dhal, chickpeas or soya at every main meal."]],
    t3: [["Protein", "Fish, eggs, dhal, chickpeas or soya at every meal, for baby's fast growth."], ["Constipation", "Red rice, vegetables, fruit and plenty of water."], ["Heartburn", "Smaller meals, less spicy and oily food, and do not lie down right after eating."]],
    bf: [["Fluids", "A glass of water, milk or kola kenda at every feed."], ["Tablets", "Keep taking iron, calcium and folic acid for 6 months after birth."], ["Variety", "No food needs to be avoided while breastfeeding unless your baby reacts badly to it. Eat a mix of everything."]]
  },
  tips: { sugar: "Your card shows a sugar risk. Keep rice to about 1 cup (red rice is best), fill half your plate with vegetables, eat at regular times, and avoid sweets, sugary tea and fizzy drinks.",
    anaemia: "For anaemia: eat an iron food at every meal (sprats, green leaves, dhal, meat, eggs), add lime or a fruit, and keep tea and coffee an hour away from meals and iron tablets.",
    bp: "For high blood pressure: use less salt, and avoid dried salted fish (karawala), pickles and salty snacks. Take your calcium tablets.",
    low: "Your BMI is low: add an extra snack every day, like a handful of peanuts, a glass of milk or a banana.", high: "Your BMI is high: you do not need bigger portions. Choose vegetables, fruit and protein over extra rice, sweets and fried food. Do not try to lose weight in pregnancy.",
    vomit: "For severe vomiting: eat whatever small dry foods you can keep down, sip fluids often, and tell your doctor if you cannot keep water down." },
  avoid: ["Alcohol: none at all, at any stage.", "Raw or undercooked meat, fish and eggs. Cook eggs until the yolk is firm.", "Raw (unboiled) milk. Always boil it.",
    "Shark (mora) and swordfish or sailfish (thalapath), which are high in mercury. Large tuna no more than twice a week.", "Liver and liver products, which have too much vitamin A.",
    "No more than 2 to 3 cups of tea or coffee a day, and not with meals or iron tablets.", "Unripe (green) papaya, and herbal medicines (kasaya) unless your doctor agrees.", "Wash fruit and vegetables well. Wash your hands before cooking and eating."],
  draft: "Draft plan for healthy mothers, waiting for review by our consultants. If you have diabetes, kidney disease or another illness, follow your doctor's or dietitian's plan."
};
// Hadlock-based averages (BabyCenter table): [week, length cm, weight g]; crown-rump to 19 weeks, crown-heel from 20
window.GROW_SIZE = [[8, 1.6, 1], [9, 2.3, 2], [10, 3.1, 4], [11, 4.1, 7], [12, 5.4, 14], [13, 7.4, 23], [14, 8.7, 43], [15, 10.1, 70], [16, 11.6, 100], [17, 13, 140], [18, 14.2, 190], [19, 15.3, 240],
  [20, 25.6, 300], [21, 26.7, 360], [22, 27.8, 430], [23, 28.9, 501], [24, 30, 600], [25, 34.6, 660], [26, 35.6, 760], [27, 36.6, 875], [28, 37.6, 1005], [29, 38.6, 1153], [30, 39.9, 1319],
  [31, 41.1, 1502], [32, 42.4, 1702], [33, 43.7, 1918], [34, 45, 2146], [35, 46.2, 2383], [36, 47.4, 2622], [37, 48.6, 2859], [38, 49.8, 3083], [39, 50.7, 3288], [40, 51.2, 3462]];
window.GROW_TEXT.si = {
  ivfBtn: "IVF ගැබක් (කලලය ඇතුළු කළ දිනය)", ivfDate: "කලලය ඇතුළු කළ දිනය (embryo transfer)", ivfDay: "ඇතුළු කරන විට කලලයේ වයස",
  ivfDays: [["3", "දින 3 කලලය (Day 3 embryo)"], ["5", "දින 5 blastocyst"], ["6", "දින 6 blastocyst"]],
  ivfNote: "IVF සඳහා, ප්‍රසූත දිනය ගණන් කරන්නේ කලලය ඇතුළු කළ දින සිටයි: ඇතුළු කළ දිනය + දින 266 − කලලයේ වයස. ඔබේ සාඵල්‍ය වෛද්‍යවරයා දිනයක් ලියා ඇත්නම්, එය භාවිතා කරන්න.",
  ivfCalc: "IVF ගැබක්ද? මගේ ප්‍රසූත දිනය ගණනය කරන්න", ivfUse: "මෙම ප්‍රසූත දිනය භාවිතා කරන්න", ivfDue: "ප්‍රසූත දිනය: {d}",
  sizeT: "දරුවාගේ සාමාන්‍ය ප්‍රමාණය", sizeLen: "දිග", sizeWt: "බර", sizeAll: "සියලු සති බලන්න",
  sizeNoteCrl: "සති 19 දක්වා, දිග මනින්නේ හිසේ සිට තට්ටම දක්වාය.", sizeNoteCh: "සති 20 සිට, දිග මනින්නේ හිසේ සිට විළුඹ දක්වාය.",
  sizeVary: "මේවා සාමාන්‍ය අගයන්ය. නිරෝගී දරුවන් එකිනෙකට වෙනස්ය, ශ්‍රී ලාංකීය දරුවන් බොහෝ විට මඳක් කුඩාය. ඔබේම දරුවාගේ ප්‍රමාණය ස්කෑන් වාර්තාවේ (EBW) ඇති අතර, සායනයේදී ගර්භාෂයේ උස මගින් පරීක්ෂා කෙරේ.",
  sizeChartT: "සතියෙන් සතිය දරුවාගේ ප්‍රමාණය", sizeWeek: "සතිය", gram: "ග්‍රෑ.", kg: "කි.ග්‍රෑ.", cm: "සෙ.මී.", now: "දැන්",
  dietT: "මගේ ආහාර සැලැස්ම", dietSub: "ඔබේ අවධියට ශ්‍රී ලාංකීය ආහාර", dietRow: "මෙම සතියේ ආහාර",
  stageLbl: { plan: "ගැබක් සැලසුම් කරමින්", t1: "සති 1–13 (පළමු ත්‍රෛමාසිකය)", t2: "සති 14–27 (දෙවන ත්‍රෛමාසිකය)", t3: "සති 28–40 (තෙවන ත්‍රෛමාසිකය)", bf: "මව්කිරි දෙන කාලය" },
  extra: { plan: "අමතර ආහාර අවශ්‍ය නැත. නිරෝගී බරකට පැමිණ, ෆෝලික් අම්ල පෙත්ත දිනපතා ගන්න.", t1: "දෙදෙනෙකුට කෑමට අවශ්‍ය නැත. තවම අමතර ආහාර අවශ්‍ය නැත. කුඩා, නිතිපතා ආහාර වේල් ගන්න.",
    t2: "දිනකට එක් කුඩා අමතර ආහාර වේලක් (කැලරි 340 පමණ) එක් කරන්න, උදා: කිරි වීදුරුවක් සහ තම්බපු කඩල කෝප්පයක්.", t3: "දිනපතා තව ටිකක් (කැලරි 450 පමණ) එක් කරන්න, උදා: එක් කුඩා අමතර ආහාර වේලක් සහ පලතුරක්.",
    bf: "මව්කිරි දීමට දිනකට කැලරි 500 පමණ වැය වේ. එක් කුඩා අමතර ආහාර වේලක් කන්න, සහ කිරි දෙන සෑම වතාවකම වතුර වීදුරුවක් බොන්න." },
  vegLbl: "මම නිර්මාංශිකයි", menuT: "සාමාන්‍ය දිනයක්", focusT: "දැන් වඩාත්ම වැදගත්", forYouT: "ඔබ සඳහා", avoidT: "වළකින්න හෝ අඩු කරන්න",
  meals: ["උදෑසනම", "උදේ ආහාරය", "දහවල් පෙර", "දිවා ආහාරය", "සවස", "රාත්‍රී ආහාරය", "නින්දට පෙර"],
  menu: {
    early: { n: ["ඔක්කාරය නම්: නැගිටීමට පෙර සාදා බිස්කට් හෝ ක්‍රැකර් එකක්, සහ වතුර වීදුරුවක්."], v: ["ඔක්කාරය නම්: නැගිටීමට පෙර සාදා බිස්කට් හෝ ක්‍රැකර් එකක්, සහ වතුර වීදුරුවක්."] },
    base: {
      n: [null, "ඉඳිආප්ප හෝ තිරිඟු පාන් පෙති 2ක්, පරිප්පු, පොල් සම්බෝල, සහ තම්බපු බිත්තරයක්.", "පලතුරක්: පේර, දොඩම්, කෙසෙල් හෝ ඉදුණු පැපොල්.",
        "රතු හෝ සුදු බත් {rice}, මාළු හෝ කුකුළු මස් ව්‍යංජනයක්, කොළ මැල්ලුමක් (ගොටුකොළ, මුකුණුවැන්න හෝ කංකුන්) සහ එළවළු ව්‍යංජනයක්.",
        "කිරි හෝ මුදවපු කිරි කෝප්පයක්, තම්බපු කඩල හෝ මුං ඇට සමඟ.", "පිට්ටු, රොටි හෝ කුඩා බත් පිඟානක්, එළවළු ව්‍යංජනයක්, සහ බැදපු හාල්මැස්සන් හෝ බිත්තරයක්."],
      v: [null, "ඉඳිආප්ප හෝ තිරිඟු පාන් පෙති 2ක්, පරිප්පු, පොල් සම්බෝල, සහ කිරි වීදුරුවක්.", "පලතුරක්: පේර, දොඩම්, කෙසෙල් හෝ ඉදුණු පැපොල්.",
        "රතු හෝ සුදු බත් {rice}, පරිප්පු හෝ සෝයා මීට් ව්‍යංජනයක්, කොළ මැල්ලුමක් (ගොටුකොළ, මුකුණුවැන්න හෝ කංකුන්), එළවළු ව්‍යංජනයක්, සහ මුදවපු කිරි කෝප්පයක්.",
        "කිරි හෝ මුදවපු කිරි කෝප්පයක්, තම්බපු කඩල හෝ මුං ඇට සමඟ.", "පිට්ටු, රොටි හෝ කුඩා බත් පිඟානක්, එළවළු ව්‍යංජනයක්, සහ කඩල හෝ සෝයා ව්‍යංජනයක්."] },
    bed: "උණුසුම් කිරි වීදුරුවක්.", rice: { plan: "කෝප්ප 1ක්", t1: "කෝප්ප 1ක්", t2: "කෝප්ප 1 – 1½ක්", t3: "කෝප්ප 1 – 1½ක්", bf: "කෝප්ප 1½ක්" }, riceSugar: "කෝප්ප 1ක් පමණ (රතු බත් වඩා හොඳයි)"
  },
  focus: {
    plan: [["ෆෝලික් අම්ලය", "දැන් සිට දිනපතා ෆෝලික් අම්ල පෙත්ත ගන්න. එය දරුවාගේ කොඳු ඇට පෙළ ආරක්ෂා කරයි."], ["නිරෝගී බර", "නිරෝගී බරකින් ගැබ ආරම්භ කිරීම දියවැඩියාව සහ අධි රුධිර පීඩන අවදානම අඩු කරයි."], ["යකඩ", "කොළ වර්ග, පරිප්පු, හාල්මැස්සන් සහ මස් ගැබට පෙර ඔබේ රුධිරය ශක්තිමත් කරයි."]],
    t1: [["ෆෝලේට්", "ෆෝලික් අම්ල පෙත්තට අමතරව කොළ වර්ග, පරිප්පු සහ දොඩම්."], ["උදෑසන ඔක්කාරය", "නිතර කුඩා වියළි ආහාර, ඉඟුරු තේ, සහ තෙල් අඩු ආහාර. දවස පුරා වතුර ටිකෙන් ටික බොන්න."], ["වතුර", "දිනකට වීදුරු 8 – 10ක්, උණුසුම් කාලගුණයේදී වැඩියෙන්."]],
    t2: [["යකඩ", "හාල්මැස්සන්, කොළ වර්ග, පරිප්පු, මස් සහ බිත්තර. වැඩි යකඩ ප්‍රමාණයක් උරා ගැනීමට දෙහි, දොඩම් හෝ පේර සමඟ කන්න."], ["කැල්සියම්", "කිරි, මුදවපු කිරි, කටු සහිත හාල්මැස්සන්, සහ කොළ වර්ග. කැල්සියම් පෙත්තත් ගන්න."], ["ප්‍රෝටීන්", "සෑම ප්‍රධාන ආහාර වේලකම මාළු, බිත්තර, පරිප්පු, කඩල හෝ සෝයා."]],
    t3: [["ප්‍රෝටීන්", "දරුවාගේ වේගවත් වර්ධනයට, සෑම වේලකම මාළු, බිත්තර, පරිප්පු, කඩල හෝ සෝයා."], ["මලබද්ධය", "රතු බත්, එළවළු, පලතුරු සහ ප්‍රමාණවත් වතුර."], ["පපුවේ දැවිල්ල", "කුඩා ආහාර වේල්, සැර සහ තෙල් අඩු ආහාර, සහ කෑමෙන් පසු වහාම නොවැතිරෙන්න."]],
    bf: [["දියර", "කිරි දෙන සෑම වතාවකම වතුර, කිරි හෝ කොළ කැඳ වීදුරුවක්."], ["පෙති", "උපතින් පසු මාස 6ක් යකඩ, කැල්සියම් සහ ෆෝලික් අම්ලය දිගටම ගන්න."], ["විවිධත්වය", "ඔබේ දරුවාට අහිතකර බලපෑමක් නොමැති නම්, මව්කිරි දෙන අතරතුර කිසිදු ආහාරයක් වැළැක්විය යුතු නැත. සියල්ල මිශ්‍ර කර කන්න."]]
  },
  tips: { sugar: "ඔබේ කාඩ්පතේ සීනි අවදානමක් පෙන්වයි. බත් කෝප්ප 1ක් පමණට සීමා කරන්න (රතු බත් වඩා හොඳයි), පිඟානෙන් අඩක් එළවළු වලින් පුරවන්න, නියමිත වේලාවට කන්න, පැණිරස කෑම, සීනි තේ සහ සිසිල් බීම වළක්වන්න.",
    anaemia: "රක්තහීනතාවයට: සෑම වේලකම යකඩ ආහාරයක් කන්න (හාල්මැස්සන්, කොළ වර්ග, පරිප්පු, මස්, බිත්තර), දෙහි හෝ පලතුරක් එක් කරන්න, තේ සහ කෝපි ආහාර සහ යකඩ පෙතිවලින් පැයක් දුරින් තබන්න.",
    bp: "අධි රුධිර පීඩනයට: ලුණු අඩුවෙන් භාවිතා කරන්න, කරවල, අච්චාරු සහ ලුණු රසැති කෙටි කෑම වළක්වන්න. කැල්සියම් පෙති ගන්න.",
    low: "ඔබේ BMI අඩුයි: දිනපතා අමතර කෙටි කෑමක් එක් කරන්න, උදා: රටකජු මිටක්, කිරි වීදුරුවක් හෝ කෙසෙල් ගෙඩියක්.", high: "ඔබේ BMI ඉහළයි: විශාල ප්‍රමාණ අවශ්‍ය නැත. අමතර බත්, පැණිරස සහ බැදපු ආහාර වෙනුවට එළවළු, පලතුරු සහ ප්‍රෝටීන් තෝරන්න. ගැබ් කාලයේ බර අඩු කිරීමට උත්සාහ නොකරන්න.",
    vomit: "දරුණු වමනයට: රඳවා ගත හැකි ඕනෑම කුඩා වියළි ආහාරයක් කන්න, නිතර දියර ටිකෙන් ටික බොන්න, වතුර රඳවා ගත නොහැකි නම් වෛද්‍යවරයාට කියන්න." },
  avoid: ["මත්පැන්: කිසිම අවස්ථාවක කිසිසේත් නැත.", "අමු හෝ හොඳින් නොපිසූ මස්, මාළු සහ බිත්තර. කහමදය තද වන තුරු බිත්තර පිසින්න.", "අමු (නොතැම්බූ) කිරි. සැමවිටම තම්බන්න.",
    "මෝරා සහ තලපත්, ඒවායේ රසදිය වැඩියි. විශාල බලයා සතියකට දෙවරකට වඩා නොකන්න.", "අක්මාව සහ අක්මා නිෂ්පාදන, ඒවායේ විටමින් A වැඩියි.",
    "දිනකට තේ හෝ කෝපි කෝප්ප 2 – 3කට වඩා නොබොන්න, ආහාර හෝ යකඩ පෙති සමඟ නොබොන්න.", "අමු (කොළ) පැපොල්, සහ වෛද්‍යවරයා එකඟ නොවන්නේ නම් කසාය වැනි ඖෂධ.", "පලතුරු සහ එළවළු හොඳින් සෝදන්න. පිසීමට සහ කෑමට පෙර අත් සෝදන්න."],
  draft: "නිරෝගී මව්වරුන් සඳහා කෙටුම්පත් සැලැස්මකි, අපගේ විශේෂඥයින්ගේ සමාලෝචනය සඳහා රැඳී ඇත. ඔබට දියවැඩියාව, වකුගඩු රෝග හෝ වෙනත් රෝගයක් ඇත්නම්, ඔබේ වෛද්‍යවරයාගේ හෝ පෝෂණවේදියාගේ සැලැස්ම අනුගමනය කරන්න."
};
window.GROW_TEXT.ta = {
  ivfBtn: "IVF கர்ப்பம் (கருமுளை மாற்றிய திகதி)", ivfDate: "கருமுளை மாற்றிய திகதி (embryo transfer)", ivfDay: "மாற்றும்போது கருமுளையின் வயது",
  ivfDays: [["3", "3ஆம் நாள் கருமுளை (Day 3 embryo)"], ["5", "5ஆம் நாள் blastocyst"], ["6", "6ஆம் நாள் blastocyst"]],
  ivfNote: "IVF-இல், பிரசவத் திகதி கருமுளை மாற்றிய நாளிலிருந்து கணக்கிடப்படும்: மாற்றிய திகதி + 266 நாட்கள் − கருமுளையின் வயது. உங்கள் கருவள மருத்துவர் திகதி எழுதியிருந்தால், அதையே பயன்படுத்துங்கள்.",
  ivfCalc: "IVF கர்ப்பமா? என் பிரசவத் திகதியைக் கணக்கிடு", ivfUse: "இந்தப் பிரசவத் திகதியைப் பயன்படுத்து", ivfDue: "பிரசவத் திகதி: {d}",
  sizeT: "குழந்தையின் சராசரி அளவு", sizeLen: "நீளம்", sizeWt: "எடை", sizeAll: "எல்லா வாரங்களையும் பார்",
  sizeNoteCrl: "19 வாரங்கள் வரை, நீளம் தலையிலிருந்து பிட்டம் வரை அளக்கப்படும்.", sizeNoteCh: "20 வாரங்களிலிருந்து, நீளம் தலையிலிருந்து குதிகால் வரை அளக்கப்படும்.",
  sizeVary: "இவை சராசரிகள். ஆரோக்கியமான குழந்தைகள் வேறுபடுவர், இலங்கைக் குழந்தைகள் பெரும்பாலும் சற்றுச் சிறியவர்கள். உங்கள் குழந்தையின் அளவு ஸ்கான் அறிக்கையில் (EBW) உள்ளது, கிளினிக்கில் கருப்பை உயரத்தால் சரிபார்க்கப்படும்.",
  sizeChartT: "வாரந்தோறும் குழந்தையின் அளவு", sizeWeek: "வாரம்", gram: "கி", kg: "கி.கி", cm: "செ.மீ", now: "இப்போது",
  dietT: "எனது உணவுத் திட்டம்", dietSub: "உங்கள் நிலைக்கேற்ற இலங்கை உணவுகள்", dietRow: "இந்த வாரத்திற்கான உணவு",
  stageLbl: { plan: "கர்ப்பத்திற்குத் திட்டமிடுகிறேன்", t1: "வாரங்கள் 1–13 (முதல் மூன்று மாதங்கள்)", t2: "வாரங்கள் 14–27 (இரண்டாம் மூன்று மாதங்கள்)", t3: "வாரங்கள் 28–40 (மூன்றாம் மூன்று மாதங்கள்)", bf: "தாய்ப்பாலூட்டும் காலம்" },
  extra: { plan: "கூடுதல் உணவு தேவையில்லை. ஆரோக்கியமான எடையை அடைந்து, ஃபோலிக் அமில மாத்திரையைத் தினமும் எடுங்கள்.", t1: "இருவருக்காகச் சாப்பிடத் தேவையில்லை. இன்னும் கூடுதல் உணவு தேவையில்லை. சிறிய, ஒழுங்கான உணவுகளை உண்ணுங்கள்.",
    t2: "நாளுக்கு ஒரு சிறிய கூடுதல் உணவு (சுமார் 340 கலோரி) சேருங்கள், எ.கா. ஒரு கிளாஸ் பால், ஒரு கப் அவித்த கடலை.", t3: "தினமும் சற்று அதிகம் (சுமார் 450 கலோரி) சேருங்கள், எ.கா. ஒரு சிறிய கூடுதல் உணவும் ஒரு பழமும்.",
    bf: "தாய்ப்பாலூட்ட நாளுக்குச் சுமார் 500 கலோரி செலவாகும். ஒரு சிறிய கூடுதல் உணவு உண்ணுங்கள், ஒவ்வொரு முறை பாலூட்டும்போதும் ஒரு கிளாஸ் தண்ணீர் குடியுங்கள்." },
  vegLbl: "நான் சைவம்", menuT: "ஒரு மாதிரி நாள்", focusT: "இப்போது மிக முக்கியம்", forYouT: "உங்களுக்காக", avoidT: "தவிர்க்கவும் அல்லது குறைக்கவும்",
  meals: ["அதிகாலை", "காலை உணவு", "முற்பகல்", "மதிய உணவு", "மாலை", "இரவு உணவு", "தூங்கும் முன்"],
  menu: {
    early: { n: ["குமட்டல் இருந்தால்: எழுவதற்கு முன் சாதாரண பிஸ்கட் அல்லது கிராக்கர், ஒரு கிளாஸ் தண்ணீர்."], v: ["குமட்டல் இருந்தால்: எழுவதற்கு முன் சாதாரண பிஸ்கட் அல்லது கிராக்கர், ஒரு கிளாஸ் தண்ணீர்."] },
    base: {
      n: [null, "இடியப்பம் அல்லது 2 துண்டு கோதுமைப் பாண், பருப்புக் கறி, தேங்காய்ச் சம்பல், ஒரு அவித்த முட்டை.", "ஒரு பழம்: கொய்யா, தோடம்பழம், வாழைப்பழம் அல்லது பழுத்த பப்பாசி.",
        "{rice} சிவப்பு அல்லது வெள்ளைச் சோறு, மீன் அல்லது கோழிக் கறி, ஒரு கீரை வறை (வல்லாரை, பொன்னாங்கண்ணி அல்லது கங்குன்), ஒரு மரக்கறிக் கறி.",
        "ஒரு கப் பால் அல்லது தயிர், அவித்த கடலை அல்லது பயறுடன்.", "பிட்டு, ரொட்டி அல்லது சிறிய தட்டு சோறு, ஒரு மரக்கறிக் கறி, பொரித்த நெத்தலி அல்லது ஒரு முட்டை."],
      v: [null, "இடியப்பம் அல்லது 2 துண்டு கோதுமைப் பாண், பருப்புக் கறி, தேங்காய்ச் சம்பல், ஒரு கிளாஸ் பால்.", "ஒரு பழம்: கொய்யா, தோடம்பழம், வாழைப்பழம் அல்லது பழுத்த பப்பாசி.",
        "{rice} சிவப்பு அல்லது வெள்ளைச் சோறு, பருப்பு அல்லது சோயா மீட் கறி, ஒரு கீரை வறை (வல்லாரை, பொன்னாங்கண்ணி அல்லது கங்குன்), ஒரு மரக்கறிக் கறி, ஒரு கப் தயிர்.",
        "ஒரு கப் பால் அல்லது தயிர், அவித்த கடலை அல்லது பயறுடன்.", "பிட்டு, ரொட்டி அல்லது சிறிய தட்டு சோறு, ஒரு மரக்கறிக் கறி, கடலை அல்லது சோயாக் கறி."] },
    bed: "ஒரு கிளாஸ் சூடான பால்.", rice: { plan: "1 கப்", t1: "1 கப்", t2: "1 முதல் 1½ கப்", t3: "1 முதல் 1½ கப்", bf: "1½ கப்" }, riceSugar: "சுமார் 1 கப் (சிவப்பு அரிசி சிறந்தது)"
  },
  focus: {
    plan: [["ஃபோலிக் அமிலம்", "இப்போதிருந்தே ஃபோலிக் அமில மாத்திரையைத் தினமும் எடுங்கள். இது குழந்தையின் முள்ளந்தண்டைப் பாதுகாக்கும்."], ["ஆரோக்கியமான எடை", "ஆரோக்கியமான எடையுடன் கர்ப்பத்தைத் தொடங்குவது நீரிழிவு, உயர் இரத்த அழுத்த ஆபத்தைக் குறைக்கும்."], ["இரும்புச்சத்து", "கீரை, பருப்பு, நெத்தலி, இறைச்சி கர்ப்பத்திற்கு முன் இரத்தத்தை வலுப்படுத்தும்."]],
    t1: [["ஃபோலேட்", "ஃபோலிக் அமில மாத்திரையுடன் கீரை, பருப்பு, தோடம்பழம்."], ["காலைக் குமட்டல்", "அடிக்கடி சிறிய உலர் உணவுகள், இஞ்சித் தேநீர், எண்ணெய் குறைந்த உணவு. நாள் முழுவதும் சிறிது சிறிதாகத் தண்ணீர் குடியுங்கள்."], ["தண்ணீர்", "நாளுக்கு 8 – 10 கிளாஸ், வெப்பமான காலத்தில் அதிகம்."]],
    t2: [["இரும்புச்சத்து", "நெத்தலி, கீரை, பருப்பு, இறைச்சி, முட்டை. அதிக இரும்பை உறிஞ்ச எலுமிச்சை, தோடம்பழம் அல்லது கொய்யாவுடன் உண்ணுங்கள்."], ["கல்சியம்", "பால், தயிர், முள்ளுடன் நெத்தலி, கீரை. கல்சியம் மாத்திரையையும் எடுங்கள்."], ["புரதம்", "ஒவ்வொரு பிரதான உணவிலும் மீன், முட்டை, பருப்பு, கடலை அல்லது சோயா."]],
    t3: [["புரதம்", "குழந்தையின் வேகமான வளர்ச்சிக்கு, ஒவ்வொரு உணவிலும் மீன், முட்டை, பருப்பு, கடலை அல்லது சோயா."], ["மலச்சிக்கல்", "சிவப்பு அரிசி, மரக்கறிகள், பழங்கள், போதுமான தண்ணீர்."], ["நெஞ்செரிச்சல்", "சிறிய உணவுகள், காரம், எண்ணெய் குறைவு, சாப்பிட்டவுடன் படுக்க வேண்டாம்."]],
    bf: [["திரவங்கள்", "ஒவ்வொரு முறை பாலூட்டும்போதும் ஒரு கிளாஸ் தண்ணீர், பால் அல்லது கொள கஞ்சி."], ["மாத்திரைகள்", "பிரசவத்திற்குப் பின் 6 மாதங்கள் இரும்பு, கல்சியம், ஃபோலிக் அமிலத்தைத் தொடருங்கள்."], ["பல்வகை", "குழந்தைக்கு ஒவ்வாமை இல்லாவிட்டால், தாய்ப்பாலூட்டும்போது எந்த உணவையும் தவிர்க்கத் தேவையில்லை. எல்லாவற்றையும் கலந்து உண்ணுங்கள்."]]
  },
  tips: { sugar: "உங்கள் அட்டையில் சர்க்கரை ஆபத்து உள்ளது. சோற்றைச் சுமார் 1 கப்பாகக் குறையுங்கள் (சிவப்பு அரிசி சிறந்தது), தட்டின் பாதியை மரக்கறிகளால் நிரப்புங்கள், நேரத்திற்கு உண்ணுங்கள், இனிப்புகள், சீனித் தேநீர், குளிர்பானங்களைத் தவிருங்கள்.",
    anaemia: "இரத்தச் சோகைக்கு: ஒவ்வொரு உணவிலும் இரும்புச்சத்து உணவு (நெத்தலி, கீரை, பருப்பு, இறைச்சி, முட்டை), எலுமிச்சை அல்லது பழம் சேருங்கள், தேநீர், கோப்பியை உணவு, இரும்பு மாத்திரையிலிருந்து ஒரு மணி நேரம் தள்ளி வையுங்கள்.",
    bp: "உயர் இரத்த அழுத்தத்திற்கு: உப்பைக் குறையுங்கள், கருவாடு, ஊறுகாய், உப்புச் சிற்றுண்டிகளைத் தவிருங்கள். கல்சியம் மாத்திரைகளை எடுங்கள்.",
    low: "உங்கள் BMI குறைவு: தினமும் ஒரு கூடுதல் சிற்றுண்டி சேருங்கள், எ.கா. ஒரு பிடி கச்சான், ஒரு கிளாஸ் பால் அல்லது வாழைப்பழம்.", high: "உங்கள் BMI அதிகம்: பெரிய அளவுகள் தேவையில்லை. கூடுதல் சோறு, இனிப்பு, பொரித்த உணவுக்குப் பதிலாக மரக்கறி, பழம், புரதத்தைத் தேர்ந்தெடுங்கள். கர்ப்பத்தில் எடையைக் குறைக்க முயல வேண்டாம்.",
    vomit: "கடும் வாந்திக்கு: தங்கக்கூடிய எந்தச் சிறிய உலர் உணவையும் உண்ணுங்கள், அடிக்கடி சிறிது சிறிதாகக் குடியுங்கள், தண்ணீர் தங்காவிட்டால் மருத்துவரிடம் சொல்லுங்கள்." },
  avoid: ["மது: எந்த நிலையிலும் அறவே வேண்டாம்.", "பச்சையான அல்லது நன்கு சமைக்காத இறைச்சி, மீன், முட்டை. மஞ்சள் கரு கெட்டியாகும் வரை முட்டையைச் சமையுங்கள்.", "காய்ச்சாத பால். எப்போதும் காய்ச்சுங்கள்.",
    "சுறா, கொப்பரா / வாள்மீன் (தலப்பத்): இவற்றில் பாதரசம் அதிகம். பெரிய சூரை மீனை வாரத்திற்கு இரண்டு முறைக்கு மேல் வேண்டாம்.", "ஈரல் மற்றும் ஈரல் பொருட்கள்: இவற்றில் விட்டமின் A அதிகம்.",
    "நாளுக்கு 2 – 3 கப்புக்கு மேல் தேநீர் அல்லது கோப்பி வேண்டாம், உணவு அல்லது இரும்பு மாத்திரையுடன் வேண்டாம்.", "பழுக்காத (பச்சை) பப்பாசி, மருத்துவர் ஒப்புக்கொள்ளாவிட்டால் கசாயம் போன்ற மூலிகை மருந்துகள்.", "பழங்கள், மரக்கறிகளை நன்கு கழுவுங்கள். சமைக்கவும் உண்ணவும் முன் கைகளைக் கழுவுங்கள்."],
  draft: "ஆரோக்கியமான தாய்மாருக்கான வரைவுத் திட்டம், எங்கள் நிபுணர்களின் மதிப்பாய்வுக்காகக் காத்திருக்கிறது. உங்களுக்கு நீரிழிவு, சிறுநீரக நோய் அல்லது வேறு நோய் இருந்தால், மருத்துவர் அல்லது உணவியலாளரின் திட்டத்தைப் பின்பற்றுங்கள்."
};

// Short labels for the photo food plan (v0.9.39). DRAFT, same review as above.
Object.assign(window.GROW_TEXT.en, {
  plateT: "My plate", plateSub: "Lunch and dinner, filled like this",
  plate: { n: ["Vegetables & green leaves", "Rice, bread or roti", "Fish, egg, chicken or dhal", "A fruit", "Milk or curd"],
    v: ["Vegetables & green leaves", "Rice, bread or roti", "Dhal, soya or chickpeas", "A fruit", "Milk or curd"] },
  half: "½", quarter: "¼", plus: "+",
  dish: { n: ["Crackers & water", "String hoppers, dhal & egg", "A fresh fruit", "Rice & curry with greens", "Milk & boiled kadala", "Pittu or roti with curry", "Warm milk"],
    v: ["Crackers & water", "String hoppers, dhal & milk", "A fresh fruit", "Rice, dhal, greens & curd", "Milk & boiled kadala", "Pittu or roti with chickpea curry", "Warm milk"] },
  riceAmt: "{rice} rice", early: "If you feel sick",
  focusS: {
    plan: [["Folic acid", "One tablet every day"], ["Healthy weight", "Start at a healthy weight"], ["Iron", "Greens, dhal, sprats"]],
    t1: [["Folate", "Greens, dhal, oranges"], ["Feeling sick?", "Small dry meals, ginger tea"], ["Water", "8–10 glasses a day"]],
    t2: [["Iron", "Sprats, greens, dhal + lime"], ["Calcium", "Milk, curd, sprats"], ["Protein", "Fish, egg or dhal every meal"]],
    t3: [["Protein", "Fish, egg or dhal every meal"], ["No constipation", "Red rice, fruit, water"], ["No heartburn", "Small meals, less spice"]],
    bf: [["Drinks", "A glass at every feed"], ["Tablets", "Keep taking them for 6 months"], ["Variety", "Eat a mix of everything"]] },
  avoidS: ["Alcohol", "Raw meat, fish, eggs", "Unboiled milk", "Shark & thalapath", "Liver", "Too much tea or coffee", "Green papaya & kasaya", "Unwashed food"],
  more: "Why? Read more", photoNote: "Photos are examples."
});
Object.assign(window.GROW_TEXT.si, {
  plateT: "මගේ පිඟාන", plateSub: "දිවා සහ රාත්‍රී ආහාරය මෙලෙස පුරවන්න",
  plate: { n: ["එළවළු සහ කොළ වර්ග", "බත්, පාන් හෝ රොටී", "මාළු, බිත්තර, කුකුළු මස් හෝ පරිප්පු", "පලතුරක්", "කිරි හෝ මී කිරි"],
    v: ["එළවළු සහ කොළ වර්ග", "බත්, පාන් හෝ රොටී", "පරිප්පු, සෝයා හෝ කඩල", "පලතුරක්", "කිරි හෝ මී කිරි"] },
  half: "½", quarter: "¼", plus: "+",
  dish: { n: ["බිස්කට් සහ වතුර", "ඉඳිආප්ප, පරිප්පු සහ බිත්තරයක්", "නැවුම් පලතුරක්", "කොළ මැල්ලුම සමඟ බත් සහ ව්‍යංජන", "කිරි සහ තැම්බූ කඩල", "පිට්ටු හෝ රොටී සමඟ ව්‍යංජනයක්", "උණු කිරි"],
    v: ["බිස්කට් සහ වතුර", "ඉඳිආප්ප, පරිප්පු සහ කිරි", "නැවුම් පලතුරක්", "බත්, පරිප්පු, කොළ මැල්ලුම සහ මී කිරි", "කිරි සහ තැම්බූ කඩල", "පිට්ටු හෝ රොටී සමඟ කඩල ව්‍යංජනය", "උණු කිරි"] },
  riceAmt: "බත් {rice}", early: "ඔක්කාරය නම්",
  focusS: {
    plan: [["ෆෝලික් අම්ලය (Folic acid)", "දිනකට පෙත්තක්"], ["නිරෝගී බර", "නිරෝගී බරකින් පටන් ගන්න"], ["යකඩ (Iron)", "කොළ, පරිප්පු, හාල්මැස්සෝ"]],
    t1: [["ෆෝලේට් (Folate)", "කොළ, පරිප්පු, දොඩම්"], ["ඔක්කාරයද?", "කුඩා වියළි ආහාර, ඉඟුරු තේ"], ["වතුර", "දිනකට වීදුරු 8–10"]],
    t2: [["යකඩ (Iron)", "හාල්මැස්සෝ, කොළ, පරිප්පු + දෙහි"], ["කැල්සියම් (Calcium)", "කිරි, මී කිරි, හාල්මැස්සෝ"], ["ප්‍රෝටීන් (Protein)", "සෑම ආහාරයකටම මාළු, බිත්තර හෝ පරිප්පු"]],
    t3: [["ප්‍රෝටීන් (Protein)", "සෑම ආහාරයකටම මාළු, බිත්තර හෝ පරිප්පු"], ["මලබද්ධය නැතිව", "රතු බත්, පලතුරු, වතුර"], ["පපුවේ දැවිල්ල නැතිව", "කුඩා ආහාර, අඩු සැර"]],
    bf: [["පාන", "කිරි දෙන සෑම වරකම වීදුරුවක්"], ["පෙති", "මාස 6ක් දිගටම ගන්න"], ["විවිධත්වය", "සියල්ල මිශ්‍රව කන්න"]] },
  avoidS: ["මත්පැන්", "අමු මස්, මාළු, බිත්තර", "නොතැම්බූ කිරි", "මෝරා සහ තලපත්", "අක්මාව", "තේ හෝ කෝපි වැඩියෙන්", "අමු පැපොල් සහ කසාය", "නොසේදූ ආහාර"],
  more: "ඇයි? තව කියවන්න", photoNote: "ඡායාරූප උදාහරණ පමණි."
});
Object.assign(window.GROW_TEXT.ta, {
  plateT: "எனது தட்டு", plateSub: "மதிய, இரவு உணவை இப்படி நிரப்புங்கள்",
  plate: { n: ["காய்கறிகள் & கீரைகள்", "சோறு, பாண் அல்லது ரொட்டி", "மீன், முட்டை, கோழி அல்லது பருப்பு", "ஒரு பழம்", "பால் அல்லது தயிர்"],
    v: ["காய்கறிகள் & கீரைகள்", "சோறு, பாண் அல்லது ரொட்டி", "பருப்பு, சோயா அல்லது கடலை", "ஒரு பழம்", "பால் அல்லது தயிர்"] },
  half: "½", quarter: "¼", plus: "+",
  dish: { n: ["பிஸ்கட் & தண்ணீர்", "இடியப்பம், பருப்பு & முட்டை", "ஒரு புதிய பழம்", "கீரையுடன் சோறு & கறி", "பால் & அவித்த கடலை", "புட்டு அல்லது ரொட்டி & கறி", "சூடான பால்"],
    v: ["பிஸ்கட் & தண்ணீர்", "இடியப்பம், பருப்பு & பால்", "ஒரு புதிய பழம்", "சோறு, பருப்பு, கீரை & தயிர்", "பால் & அவித்த கடலை", "புட்டு அல்லது ரொட்டி & கடலைக் கறி", "சூடான பால்"] },
  riceAmt: "சோறு {rice}", early: "குமட்டல் இருந்தால்",
  focusS: {
    plan: [["போலிக் அமிலம் (Folic acid)", "தினமும் ஒரு மாத்திரை"], ["ஆரோக்கியமான எடை", "ஆரோக்கியமான எடையுடன் தொடங்குங்கள்"], ["இரும்பு (Iron)", "கீரை, பருப்பு, நெத்தலி"]],
    t1: [["போலேட் (Folate)", "கீரை, பருப்பு, தோடம்பழம்"], ["குமட்டலா?", "சிறிய உலர் உணவு, இஞ்சி தேநீர்"], ["தண்ணீர்", "தினமும் 8–10 கிளாஸ்"]],
    t2: [["இரும்பு (Iron)", "நெத்தலி, கீரை, பருப்பு + எலுமிச்சை"], ["கல்சியம் (Calcium)", "பால், தயிர், நெத்தலி"], ["புரதம் (Protein)", "ஒவ்வொரு உணவிலும் மீன், முட்டை அல்லது பருப்பு"]],
    t3: [["புரதம் (Protein)", "ஒவ்வொரு உணவிலும் மீன், முட்டை அல்லது பருப்பு"], ["மலச்சிக்கல் இல்லாமல்", "சிவப்பு அரிசி, பழம், தண்ணீர்"], ["நெஞ்செரிவு இல்லாமல்", "சிறிய உணவு, குறைந்த காரம்"]],
    bf: [["பானங்கள்", "ஒவ்வொரு பாலூட்டலிலும் ஒரு கிளாஸ்"], ["மாத்திரைகள்", "6 மாதம் தொடர்ந்து எடுங்கள்"], ["பல்வகை", "எல்லாவற்றையும் கலந்து சாப்பிடுங்கள்"]] },
  avoidS: ["மது", "பச்சை இறைச்சி, மீன், முட்டை", "காய்ச்சாத பால்", "சுறா & தளபத்", "ஈரல்", "அதிக தேநீர் அல்லது கோப்பி", "பச்சைப் பப்பாளி & கசாயம்", "கழுவாத உணவு"],
  more: "ஏன்? மேலும் வாசிக்க", photoNote: "படங்கள் உதாரணங்கள் மட்டுமே."
});
