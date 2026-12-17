// YouTube videos linked from the app. They open on YouTube (never copied or embedded),
// so the creators keep their videos and views, and nothing downloads until a mother taps.
//
// lang: language spoken in the video. src: who made it.
// check: true = made by an individual doctor or physio rather than a health service;
//        have the reviewing doctor watch it before launch.
// Exercise videos are listed by group, in the same order as CONTENT.exercises.
window.VIDEOS = (function () {
  var NHS = "NHS Bradford pelvic health physiotherapy";
  function yt(id) { return "https://www.youtube.com/watch?v=" + id; }
  var V = {
    exPreg: { url: yt("e7I7P9xPNgg"), lang: "en", src: NHS,
      t: { en: "Exercise during pregnancy", si: "ගර්භණී කාලයේ ව්‍යායාම", ta: "கர்ப்ப காலத்தில் உடற்பயிற்சி" },
      d: { en: "A physiotherapist explains how to stay active safely while pregnant.", si: "ගැබිනි කාලයේ ආරක්ෂිතව ක්‍රියාශීලීව සිටින ආකාරය භෞත චිකිත්සකවරියක් පැහැදිලි කරයි.", ta: "கர்ப்ப காலத்தில் பாதுகாப்பாகச் சுறுசுறுப்பாக இருப்பது எப்படி என்று இயன்முறை மருத்துவர் விளக்குகிறார்." } },
    exTamil: { url: yt("OQYG9gX4yEk"), lang: "ta", src: "Dr Suganya Anandaraman", check: true,
      t: { en: "4 exercises you can do in pregnancy", si: "ගැබිනි කාලයේ කළ හැකි ව්‍යායාම 4ක්", ta: "கர்ப்ப காலத்தில் செய்யக்கூடிய 4 உடற்பயிற்சிகள்" },
      d: { en: "A doctor shows four simple exercises, in Tamil.", si: "සරල ව්‍යායාම හතරක් වෛද්‍යවරියක් දමිළ භාෂාවෙන් පෙන්වයි.", ta: "நான்கு எளிய உடற்பயிற்சிகளை மருத்துவர் தமிழில் காட்டுகிறார்." } },
    exSinhala: { url: yt("ZAxxoEl5OXY"), lang: "si", src: "Physiotherapist", check: true,
      t: { en: "Exercise and breathing for pregnant mothers", si: "ගැබිනි මව්වරුන් සඳහා ව්‍යායාම සහ ශ්වසන අභ්‍යාස", ta: "கர்ப்பிணித் தாய்மாருக்கான உடற்பயிற்சியும் சுவாசப் பயிற்சியும்" },
      d: { en: "Exercises and breathing practice with a physiotherapist, in Sinhala.", si: "භෞත චිකිත්සකවරියක් සමඟ ව්‍යායාම සහ ශ්වසන පුහුණුව, සිංහලෙන්.", ta: "இயன்முறை மருத்துவருடன் உடற்பயிற்சியும் சுவாசப் பயிற்சியும், சிங்களத்தில்." } },
    pelvicFloor: { url: yt("kME0N1YToDk"), lang: "en", src: NHS,
      t: { en: "Pelvic floor exercises during and after pregnancy", si: "ගැබිනි කාලයේ සහ දරු ප්‍රසූතියෙන් පසු ශ්‍රෝණි තට්ටුවේ ව්‍යායාම (Pelvic floor)", ta: "கர்ப்ப காலத்திலும் பிரசவத்திற்குப் பின்னும் இடுப்புத் தள தசைப் பயிற்சி (Pelvic floor)" },
      d: { en: "How to find and squeeze the right muscles. Helps prevent leaking urine.", si: "නිවැරදි මාංශ පේශි සොයාගෙන හකුළන ආකාරය. මුත්‍රා කාන්දු වීම වළක්වා ගැනීමට උපකාරී වේ.", ta: "சரியான தசைகளைக் கண்டறிந்து இறுக்குவது எப்படி. சிறுநீர் கசிவைத் தடுக்க உதவும்." } },
    backPain: { url: yt("1arNYQ3Dcwg"), lang: "en", src: NHS,
      t: { en: "Back and pelvic pain in pregnancy", si: "ගැබිනි කාලයේ පිටේ සහ උකුලේ වේදනාව", ta: "கர்ப்ப காலத்தில் முதுகு மற்றும் இடுப்பு வலி" },
      d: { en: "Simple ways to ease back and pelvic pain, and when to ask for help.", si: "පිටේ සහ උකුලේ වේදනාව සමනය කරගැනීමට සරල ක්‍රම, සහ උදව් ඉල්ලිය යුතු අවස්ථා.", ta: "முதுகு, இடுப்பு வலியைக் குறைக்க எளிய வழிகள், எப்போது உதவி கேட்க வேண்டும்." } },
    posture: { url: yt("3Q8Qwy-HT_8"), lang: "en", src: NHS,
      t: { en: "Posture and comfortable positions", si: "ඉරියව්ව සහ සුවපහසු ඉරියව්", ta: "உடல் நிலையும் வசதியான நிலைகளும்" },
      d: { en: "How to sit, sleep, lift and get out of bed more comfortably, in pregnancy and after birth.", si: "ගැබිනි කාලයේ සහ ප්‍රසූතියෙන් පසු වාඩි වීම, නිදා ගැනීම, බර එසවීම සහ ඇඳෙන් නැගිටීම පහසුවෙන් කරන ආකාරය.", ta: "கர்ப்ப காலத்திலும் பிரசவத்திற்குப் பின்னும் உட்கார, தூங்க, தூக்க, படுக்கையிலிருந்து எழ வசதியான வழிகள்." } },
    returnEx: { url: yt("ivyANgfRbdE"), lang: "en", src: NHS,
      t: { en: "Returning to exercise after birth", si: "ප්‍රසූතියෙන් පසු නැවත ව්‍යායාම ආරම්භ කිරීම", ta: "பிரசவத்திற்குப் பின் மீண்டும் உடற்பயிற்சி" },
      d: { en: "When and how to start moving again safely after your baby is born.", si: "දරුවා ඉපදුණු පසු නැවත ආරක්ෂිතව ව්‍යායාම ආරම්භ කළ යුත්තේ කවදාද, කෙසේද යන්න.", ta: "குழந்தை பிறந்த பின் எப்போது, எப்படி மீண்டும் பாதுகாப்பாக உடற்பயிற்சி தொடங்குவது." } },
    tummy: { url: yt("vlT77sFIS-8"), lang: "en", src: NHS,
      t: { en: "Your stomach muscles after birth", si: "ප්‍රසූතියෙන් පසු ඔබේ උදරයේ මාංශ පේශි", ta: "பிரசவத்திற்குப் பின் உங்கள் வயிற்றுத் தசைகள்" },
      d: { en: "Gentle exercises to help your tummy muscles heal, including a gap between them.", si: "උදරයේ මාංශ පේශි සුව වීමට උපකාරී වන මෘදු ව්‍යායාම, ඒවා අතර ඇති වන පරතරයද ඇතුළුව.", ta: "வயிற்றுத் தசைகள் (அவற்றுக்கிடையிலான இடைவெளி உட்பட) குணமாக உதவும் மென்மையான பயிற்சிகள்." } },
    latch: { url: yt("y--syZR0u1E"), lang: "en", src: "Global Health Media Project",
      t: { en: "Attaching your baby at the breast", si: "දරුවා පියයුරට නිවැරදිව සම්බන්ධ කිරීම", ta: "குழந்தையை மார்பில் சரியாகப் பொருத்துதல்" },
      d: { en: "Clear pictures of a good latch, so feeding is comfortable and baby gets enough milk.", si: "හොඳ සම්බන්ධ වීමක් පැහැදිලිව පෙන්වයි; එවිට කිරි දීම පහසු වන අතර දරුවාට ප්‍රමාණවත් කිරි ලැබේ.", ta: "சரியான பொருத்தத்தைத் தெளிவாகக் காட்டுகிறது; பாலூட்டுவது வசதியாகவும் குழந்தைக்குப் போதுமான பாலும் கிடைக்கும்." } },
    bfTamil: { url: "https://www.youtube.com/playlist?list=PLxVdpaMfvxLCYxZODARIvwUQ6nZA5gN-D", lang: "ta", src: "Global Health Media Project", playlist: 9,
      t: { en: "Breastfeeding videos for mothers (9 videos)", si: "මව්වරුන් සඳහා මව්කිරි දීමේ වීඩියෝ (9ක්)", ta: "தாய்மார்களுக்கான தாய்ப்பால் காணொளிகள் (9)" },
      d: { en: "Latching, positions, enough milk, expressing milk and sore nipples, all spoken in Tamil.", si: "සම්බන්ධ කිරීම, ඉරියව්, ප්‍රමාණවත් කිරි, කිරි ඉවත් කිරීම සහ තන පුඩු වේදනාව; සියල්ල දමිළෙන්.", ta: "பொருத்துதல், நிலைகள், போதுமான பால், பால் பீய்ச்சுதல், முலைக்காம்பு வலி, அனைத்தும் தமிழில்." } },
    scanTamil: { url: yt("y-jIUZ9NitQ"), lang: "ta", src: "Dr M. Sukanya (MBBS, PGDUSG)", check: true,
      t: { en: "Pregnancy scans explained", si: "ගර්භණී ස්කෑන් පැහැදිලි කිරීම", ta: "கர்ப்பகால ஸ்கேன்கள் விளக்கம்" },
      d: { en: "A doctor trained in ultrasound explains the pregnancy scans, in Tamil.", si: "අල්ට්‍රාසවුන්ඩ් පුහුණුව ලත් වෛද්‍යවරියක් ගර්භණී ස්කෑන් දමිළෙන් පැහැදිලි කරයි.", ta: "ஸ்கேன் பயிற்சி பெற்ற மருத்துவர் கர்ப்பகால ஸ்கேன்களைத் தமிழில் விளக்குகிறார்." } },
    dangerSinhala: { url: yt("2J56GwS3NZA"), lang: "si", src: "YouTube (Sinhala)", check: true,
      t: { en: "Danger signs: when to go to hospital quickly", si: "අනතුරු ලක්ෂණ: ඉක්මනින් රෝහලට යා යුත්තේ කවදාද", ta: "அபாய அறிகுறிகள்: எப்போது உடனே மருத்துவமனைக்குச் செல்ல வேண்டும்" },
      d: { en: "Warning signs in pregnancy that need care the same day, in Sinhala.", si: "එදිනම ප්‍රතිකාර අවශ්‍ය ගර්භණී අනතුරු ලක්ෂණ, සිංහලෙන්.", ta: "அதே நாளில் சிகிச்சை தேவைப்படும் கர்ப்ப அபாய அறிகுறிகள், சிங்களத்தில்." } },
    dangerTamil: { url: yt("f27wltbmVx4"), lang: "ta", src: "YouTube (Tamil)", check: true,
      t: { en: "Is your pregnancy high-risk? Signs to watch", si: "ඔබේ ගැබ අවදානම් සහිතද? බලා සිටිය යුතු ලක්ෂණ", ta: "உங்க Pregnancy High-Risk-ஆ? கவனிக்க வேண்டிய அறிகுறிகள்" },
      d: { en: "Signs that a pregnancy needs extra care, in Tamil.", si: "ගැබකට අමතර සැලකිල්ලක් අවශ්‍ය බව පෙන්වන ලක්ෂණ, දමිළෙන්.", ta: "கர்ப்பத்திற்குக் கூடுதல் கவனம் தேவை என்பதைக் காட்டும் அறிகுறிகள், தமிழில்." } }
  };
  return {
    exercises: [
      [V.exPreg, V.exSinhala, V.exTamil],          // all trimesters: safety first
      [V.pelvicFloor, V.exPreg],                    // first trimester
      [V.backPain, V.posture, V.pelvicFloor],       // second trimester
      [V.posture, V.backPain, V.pelvicFloor],       // third trimester
      [V.returnEx, V.tummy, V.pelvicFloor]          // after birth
    ],
    scans: [V.scanTamil],
    complications: [V.dangerSinhala, V.dangerTamil],
    postpartum: [V.latch, V.bfTamil, V.returnEx, V.tummy, V.pelvicFloor]
  };
})();
