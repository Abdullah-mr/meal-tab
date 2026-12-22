// MaCare app content.
// IMPORTANT: All medical text below is a draft for awareness only and MUST be
// reviewed and approved by a consultant obstetrician before public release.
// Sinhala and Tamil translations of medical content should be done by a
// qualified translator and re-checked by the reviewing doctor.

window.CONTENT = {
  reviewer: "", // the consultant's name once they have signed off; the "reviewed by" line stays hidden until then

  // Baby size comparisons by week (familiar Sri Lankan foods where possible)
  sizes: {
    4: "a poppy seed", 5: "a sesame seed", 6: "a lentil (parippu)", 7: "a blueberry",
    8: "a kidney bean", 9: "a grape", 10: "a date", 11: "a fig", 12: "a lime (dehi)",
    13: "a lemon", 14: "a guava", 15: "an apple", 16: "an avocado", 17: "a pomegranate",
    18: "a sweet potato", 19: "a mango", 20: "a banana (kesel)", 21: "a carrot",
    22: "a small papaya", 23: "a grapefruit", 24: "an ear of corn (බඩ ඉරිඟු)",
    25: "a cauliflower", 26: "a lettuce head", 27: "a cabbage", 28: "a brinjal (wambatu)",
    29: "a butternut squash", 30: "a large cucumber", 31: "a coconut", 32: "a pumpkin slice",
    33: "a pineapple", 34: "a melon", 35: "a honeydew melon", 36: "a papaya",
    37: "a winter melon", 38: "a small pumpkin", 39: "a small watermelon", 40: "a watermelon"
  },

  // Week ranges: what is happening to baby and to mother
  weeks: [
    { from: 4, to: 8,
      baby: "The heart starts beating around week 6. The brain, spine and main organs are forming. This is why folic acid matters so much now.",
      body: "Pregnancy hormones rise quickly. Tiredness, nausea, sore breasts and passing urine often are common.",
      todo: "Register with your PHM midwife and get your pregnancy record. Keep taking folic acid." },
    { from: 9, to: 13,
      baby: "All the main organs are now formed. From now on baby mostly grows and matures. Tiny fingers and toes have formed.",
      body: "Nausea often settles towards week 12–14. Your womb is rising out of the pelvis.",
      todo: "Dating scan and booking blood tests are usually done around now." },
    { from: 14, to: 17,
      baby: "Baby can make faces, suck and swallow. Bones are getting harder.",
      body: "Many mothers feel more energy now. A dark line on the belly and skin changes are normal.",
      todo: "Start iron and calcium if your clinic has given them. Ask about the tetanus (aTd) vaccine." },
    { from: 18, to: 22,
      baby: "You may feel the first movements (quickening) between weeks 18 and 22. Baby can now hear sounds.",
      body: "Your womb reaches your belly button around week 20. Mild backache and round ligament pain are common.",
      todo: "The anomaly scan is usually done between weeks 18 and 22." },
    { from: 23, to: 27,
      baby: "Lungs are developing. Baby responds to your voice and touch, and sleeps and wakes in cycles.",
      body: "Heartburn, constipation and leg cramps are common because hormones relax muscles and slow digestion.",
      todo: "OGTT (sugar test) is usually done between weeks 24 and 28." },
    { from: 28, to: 31,
      baby: "Baby opens their eyes and is gaining fat. Movements are strong and regular.",
      body: "You may feel breathless and get mild ankle swelling by evening. Painless tightening (Braxton Hicks) can happen.",
      todo: "Get to know your baby's movement pattern. Clinic visits become more frequent." },
    { from: 32, to: 35,
      baby: "Baby is practising breathing and usually turns head-down by now.",
      body: "Sleep can be harder. Sleeping on your left side is comfortable and good for blood flow.",
      todo: "Prepare your hospital bag and plan how you will reach hospital, day or night." },
    { from: 36, to: 40,
      baby: "Baby is ready for birth from week 37. The head may move down into the pelvis.",
      body: "Breathing may get easier as baby drops, but you will pass urine more often.",
      todo: "Know the signs of labour: regular painful tightening, a show, or your waters breaking." },
    { from: 41, to: 42,
      baby: "Baby is fully grown. Your doctor will watch you and baby closely now.",
      body: "Going past your due date is common. Your doctor may discuss starting labour (induction).",
      todo: "Keep counting movements. Go to hospital if movements reduce." }
  ],

  prePregnancy: [
    { t: "Start folic acid", d: "Take folic acid at least 3 months before trying to conceive and continue for the first 12 weeks. It lowers the risk of spine and brain defects in the baby." },
    { t: "Check rubella immunity", d: "Rubella (German measles) in pregnancy can harm the baby. If you are not immune, get vaccinated and wait at least one month before getting pregnant." },
    { t: "Control long-term illnesses", d: "Diabetes, high blood pressure, thyroid disease, epilepsy and heart disease should be well controlled before pregnancy. Some medicines need to be changed, so see your doctor first. Do not stop any medicine on your own." },
    { t: "Healthy weight", d: "Being very underweight or overweight increases risks. Eat a balanced diet and stay active." },
    { t: "Stop smoking and alcohol", d: "Both harm the developing baby. Avoid passive smoking too." },
    { t: "Dental check", d: "Gum disease is linked to problems in pregnancy, and dental treatment is easier before you are pregnant." },
    { t: "Space your pregnancies", d: "Waiting at least 18 months to 2 years after a birth before the next pregnancy is healthier for mother and baby." },
    { t: "Pre-pregnancy clinic", d: "Ask your MOH office or PHM midwife about pre-pregnancy care services for newly married couples." }
  ],

  scans: [
    { t: "Dating scan", when: "Around 8–14 weeks", why: "Confirms the pregnancy is in the womb, checks the heartbeat, counts babies and gives an accurate due date.", prep: "A full bladder may be needed for early scans. Ask your clinic." },
    { t: "Nuchal translucency (NT) scan", when: "11 to 13+6 weeks", why: "Measures fluid behind baby's neck. Together with blood tests, it estimates the chance of conditions like Down syndrome. It is a screening test, not a diagnosis.", prep: "Usually optional. Discuss with your doctor." },
    { t: "Anomaly scan", when: "18–22 weeks", why: "A detailed check of baby's brain, heart, spine, kidneys, limbs and face, plus the position of the placenta.", prep: "No special preparation. It can take 30 minutes or more." },
    { t: "Growth scan", when: "Third trimester, if needed", why: "Checks baby's size, fluid around the baby and blood flow. Done if baby seems small or large, or if you have diabetes or high blood pressure.", prep: "No preparation needed." },
    { t: "Blood group and Rh", when: "Booking visit", why: "If you are Rh negative, you may need an anti-D injection to protect this and future babies.", prep: "Simple blood test." },
    { t: "Haemoglobin (FBC)", when: "Booking and again later in pregnancy", why: "Checks for anaemia, which is common in pregnancy and causes tiredness and breathlessness.", prep: "Simple blood test." },
    { t: "OGTT (sugar test)", when: "24–28 weeks, earlier if high risk", why: "Checks for diabetes in pregnancy. You drink a sugar solution and blood is tested before and after.", prep: "Come fasting from the night before (water is usually allowed). Bring something to eat for after the test." },
    { t: "Infection screening", when: "Booking visit", why: "Tests such as syphilis (VDRL), HIV and hepatitis B find infections that can pass to the baby. Treatment in pregnancy protects your baby.", prep: "Simple blood test. Results are confidential." },
    { t: "Urine test", when: "Most clinic visits", why: "Checks for protein (a sign of pre-eclampsia), sugar and infection.", prep: "Bring a clean, midstream sample if asked." },
    { t: "Blood pressure", when: "Every clinic visit", why: "High blood pressure in pregnancy can be dangerous for mother and baby, even without symptoms.", prep: "Sit and rest for a few minutes before it is checked." },
    { t: "CTG (baby heart tracing)", when: "Late pregnancy or labour, when needed", why: "Records baby's heartbeat and your contractions to check baby is coping well.", prep: "You will lie on your side with two belts on your belly for 20–40 minutes." }
  ],

  tablets: [
    { t: "Folic acid", why: "Prevents spine and brain defects in the baby.", how: "Once daily. Best started 3 months before pregnancy and continued at least to 12 weeks, or as your doctor advises.", note: "Very safe. Do not skip it in early pregnancy." },
    { t: "Iron", why: "Builds blood for you and baby and prevents anaemia.", how: "Take with water or a vitamin C source like orange juice. Avoid tea, coffee and milk within an hour of it.", note: "Black stools are normal. Constipation and stomach upset are common; tell your midwife if they are bad." },
    { t: "Calcium", why: "Supports baby's bones and may lower the risk of pre-eclampsia.", how: "Take at a different time from iron, at least 2 hours apart, because they block each other.", note: "Best taken after a meal." },
    { t: "Vitamin C", why: "Helps your body absorb iron.", how: "Often taken together with the iron tablet.", note: "" },
    { t: "Deworming tablet", why: "Worms can cause anaemia. Some clinics give a single dose after the first trimester.", how: "Take only as given by your clinic.", note: "Not taken in the first trimester." },
    { t: "Tetanus vaccine (aTd)", why: "Protects you and your newborn baby from tetanus.", how: "Given as an injection at the clinic. The number of doses depends on your past vaccines.", note: "" },
    { t: "Medicines for vomiting", why: "For nausea and vomiting that affect daily life.", how: "Only those prescribed by your doctor.", note: "If you cannot keep fluids down for a day, see a doctor." },
    { t: "Painkillers", why: "For headache or body pain.", how: "Paracetamol in normal doses is generally considered safe. Ask your doctor first.", note: "Avoid ibuprofen, diclofenac and similar painkillers unless a doctor prescribes them, especially after 20 weeks." }
  ],

  symptoms: {
    red: ["Bleeding from the vagina", "Baby moving less, or not at all", "Bad headache, blurred vision, or a swollen face or hands", "Water leaking or gushing", "Strong or constant belly pain", "Fits, fainting or high fever", "Chest pain or severe breathlessness"],
    amber: ["Burning or pain when passing urine", "Vomiting for more than a day", "Itchy palms and soles", "New or smelly vaginal discharge", "Swelling of one leg, or pain in the calf", "Feeling very low or anxious for more than two weeks"],
    green: ["Leg cramps at night", "Heartburn after meals", "Mild backache", "Painless tightening that comes and goes", "Mild ankle swelling by evening that settles overnight", "Needing to pass urine often"]
  },

  exercises: [
    { tri: "All trimesters: safety first", items: [
      "Get your doctor's OK before starting, especially if you have bleeding, a low placenta, high blood pressure or a history of early labour.",
      "Aim for about 150 minutes of moderate activity a week, such as 30 minutes on 5 days. You should still be able to talk while exercising.",
      "Stop and see a doctor if you get bleeding, dizziness, chest pain, leaking fluid, painful tightening or calf pain.",
      "Drink water, avoid exercising in the hottest part of the day, and avoid contact sports and activities where you might fall."
    ]},
    { tri: "First trimester", items: ["Brisk walking", "Pelvic floor (Kegel) exercises: squeeze for 5 seconds, relax, repeat 10 times, 3 times a day", "Gentle stretching and breathing exercises"] },
    { tri: "Second trimester", items: ["Walking and swimming", "Cat–cow stretch on hands and knees for back pain", "Pelvic tilts", "Avoid lying flat on your back for long after about 16 weeks; use a side position or a pillow under one side"] },
    { tri: "Third trimester", items: ["Shorter, gentler walks", "Sitting on a birthing ball and pelvic rocking", "Squats with support, if comfortable", "Breathing practice for labour"] },
    { tri: "After birth", items: ["Pelvic floor exercises from the first days, if comfortable", "Gentle walking", "Wait for your 6-week check before harder exercise; longer after a caesarean"] }
  ],

  complications: [
    { t: "Anaemia", d: "Low haemoglobin. Causes tiredness, breathlessness and paleness. Common in Sri Lanka. Treated with iron, diet and sometimes iron injections.", see: "Breathlessness at rest, fainting or a racing heart." },
    { t: "Diabetes in pregnancy (GDM)", d: "High blood sugar that starts in pregnancy. It can make the baby grow too large. Managed with diet, exercise and sometimes insulin. Usually goes after birth, but raises your future diabetes risk.", see: "Very thirsty, passing lots of urine, or high sugar readings." },
    { t: "Pre-eclampsia", d: "High blood pressure with protein in the urine after 20 weeks. It can be serious for mother and baby. This is why BP and urine are checked at every visit.", see: "Bad headache, blurred vision, upper belly pain, or a swollen face or hands: go to hospital now." },
    { t: "Early pregnancy bleeding", d: "Light spotting can be harmless, but bleeding can also be a sign of miscarriage or ectopic pregnancy.", see: "Any bleeding, especially with pain, shoulder-tip pain or dizziness: go to hospital." },
    { t: "Low-lying placenta (placenta praevia)", d: "The placenta lies low and may cover the cervix. Often moves up as the womb grows. It can cause painless bleeding later in pregnancy.", see: "Any bleeding in later pregnancy: go to hospital now." },
    { t: "Preterm labour", d: "Labour before 37 weeks. Early treatment can help the baby's lungs.", see: "Regular tightening, back pain, pressure or fluid leaking before 37 weeks." },
    { t: "Reduced baby movements", d: "Movements should not slow down towards the end of pregnancy. A change in the usual pattern can be an early warning sign.", see: "Fewer movements than usual: go to hospital the same day. Do not wait until the next day." },
    { t: "Bleeding after birth (PPH)", d: "Heavy bleeding after delivery. Hospitals are prepared for it, which is one reason a hospital birth is safest.", see: "Soaking a pad in an hour, large clots, dizziness: emergency." },
    { t: "Postnatal depression", d: "More than the usual 'baby blues'. Lasting low mood, loss of interest, or feeling unable to cope. It is common and treatable, and it is not your fault.", see: "Low mood for more than two weeks, or any thoughts of harming yourself or the baby: tell your doctor or midwife now." }
  ],

  postpartum: [
    { t: "Breastfeeding", d: "Start within the first hour after birth if you can. Breast milk alone is recommended for the first 6 months. Feed on demand, usually 8–12 times a day in the early weeks. A good latch should not be painful." },
    { t: "Your recovery", d: "Bleeding (lochia) lasts a few weeks and gets lighter. Keep stitches clean and dry. Rest when the baby sleeps and accept help." },
    { t: "Baby blues vs depression", d: "Tearfulness in the first 2 weeks is common. If low mood lasts longer or feels heavy, tell your PHM midwife or doctor." },
    { t: "Family planning", d: "You can become pregnant again before your periods return. Discuss contraception at your postnatal visit." },
    { t: "Postnatal check", d: "Your PHM midwife will visit you at home. Attend your 6-week postnatal check for you and your baby." },
    { t: "Newborn danger signs", d: "Go to hospital if your baby is not feeding well, has fever or feels cold, breathes fast or with effort, has fits, has yellow skin in the first day or yellow palms and soles, has a red or smelly cord, or is very sleepy and hard to wake." },
    { t: "Vaccines", d: "Follow the schedule in your Child Health Development Record. BCG is usually given before you leave hospital." }
  ]
};
