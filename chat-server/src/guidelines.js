// What Sri Lankan guidelines say, one fact per entry, each tied to a document and page.
// DRAFT: a consultant must check every entry against the document before the chat goes live.
// Page numbers come from the running page marks in the PDFs and can be one page out.
// To change what the assistant knows, edit this file. Never reuse an id: old answers may cite it.

const FHB = "Family Health Bureau, Ministry of Health";
export const SOURCES = {
  MCP: { name: "Maternal Care Package: A Guide to Field Healthcare Workers (2011)", by: FHB, url: "https://medicine.kln.ac.lk/depts/publichealth/Fixed_Learning/clearkship/3.PHM/maternal_care_package_a_guide_to_field_healthcare_workers_english.pdf" },
  STD: { name: "Standards for Maternal Care (2015)", by: "Ministry of Health, Sri Lanka", url: "https://platform.who.int/docs/default-source/mca-documents/policy-documents/guideline/lka-cc-31-01-guideline-2015-eng-standard-on-maternal-care.pdf" },
  V1: { name: "National Guidelines for Maternal Care, Volume I (2013)", by: FHB + " and Sri Lanka College of Obstetricians and Gynaecologists", url: "https://platform.who.int/docs/default-source/mca-documents/policy-documents/guideline/LKA-MN-32-01-GUIDELINE-2013-eng-NATIONAL-GUIDELINE-FOR-MATERNALCARE-(1).pdf" },
  V3: { name: "National Guidelines for Maternal Care, Volume III (2015)", by: "Ministry of Health, Sri Lanka", url: "https://platform.who.int/docs/default-source/mca-documents/policy-documents/guideline/LKA-MN-21-01-GUIDELINE-2015-eng-National-Guidelines-on-maternal-care-volume-3.pdf" },
  SUP: { name: "Supervision Framework: Reproductive, Maternal, Newborn care", by: FHB, url: "https://fhb.health.gov.lk/storage/supervision/complete-book/supervision-framework-complete-book-en.pdf" },
  APP: { name: "MaCare app guide (draft, waiting for consultant review)", by: "MaCare", url: "" }
};

// [id, source, page, text]
export const GUIDELINES = [
  // Danger signs
  ["G1", "MCP", "40", "Danger signals in pregnancy. Go to hospital immediately, day or night, for: vaginal bleeding; convulsions (fits); severe headache with blurred vision; fever with being too weak to get out of bed; severe abdominal or upper abdominal pain; fast or difficult breathing; reduced fetal movements."],
  ["G2", "MCP", "40", "Go to a health facility as soon as possible for: fever; abdominal pain; feeling ill; swelling of the fingers, face or legs."],
  ["G3", "V1", "60", "Features of imminent eclampsia include severe frontal headache, visual symptoms (such as halos or blind spots) and upper abdominal pain."],
  ["G4", "MCP", "36-week and 38-week visits", "If the baby's movements are reduced, the mother should be admitted to hospital immediately."],
  // Registration and visits
  ["G5", "STD", "22", "All pregnant women should be registered by the public health midwife (PHM), at home or at the clinic, before 8 weeks of pregnancy."],
  ["G6", "STD", "22", "All pregnant women should have at least eight antenatal clinic visits in the government sector."],
  ["G7", "MCP", "Ch. 3-4", "Clinic visits: booking visit at 6-8 weeks, then at 12-14, 18-20, 22-24, 26-28, 32-34, 36, 38 and 40 weeks."],
  ["G8", "MCP", "Ch. 3", "The PHM visits a pregnant mother at home about three times: at 6-12 weeks, around 22-24 weeks and around 36-38 weeks. (The later FHB supervision form lists the second visit as 24-28 weeks.)"],
  // Tests and scans
  ["G9", "STD", "22", "Basic investigations in pregnancy: urine for sugar and protein, haemoglobin, blood sugar, VDRL (syphilis), HIV test, and blood grouping with Rh."],
  ["G10", "STD", "22", "Every pregnant woman should have a dating scan at 11-14 weeks to confirm the dates."],
  ["G11", "V3", "43", "Ultrasound to assess gestational age should be offered to all pregnant women."],
  ["G12", "V1", "68", "All pregnant women should be screened for diabetes at the first visit unless already known to have it. Those who are negative should be screened again for gestational diabetes at 24-28 weeks."],
  ["G13", "V1", "69-70", "The recommended diabetes screen is a 75 g glucose drink with blood tested 2 hours later, which can be done without fasting. If that is not possible, blood sugar 2 hours after a meal (PPBS) is used, and 120 mg/dl or more means referral for an OGTT."],
  ["G14", "STD", "22", "All pregnant women should be screened for high blood pressure and pre-eclampsia by measuring blood pressure at clinic visits."],
  // Anaemia, tablets, vaccine
  ["G15", "V3", "35-36", "Anaemia in pregnancy means haemoglobin below 11 g/dl at any stage. The aim is a haemoglobin above 10 g/dl by the time of delivery."],
  ["G16", "STD", "52-53", "All pregnant women should be screened for anaemia at the first antenatal clinic visit. The Maternal Care Package adds a repeat check at 26-28 weeks."],
  ["G17", "MCP", "22-23", "Folic acid is given daily from the booking visit in early pregnancy."],
  ["G18", "STD", "38-39", "After the first 12 weeks, all pregnant women should routinely receive iron with folic acid and vitamin C from the clinic, with dietary advice. The routine tablets hold 60 mg of iron."],
  ["G19", "MCP", "25", "Do not take iron and calcium together: take iron at night and calcium in the morning."],
  ["G20", "STD", "38", "Iron and folic acid should continue for six months after delivery. The Maternal Care Package says the same for vitamin C and calcium."],
  ["G21", "MCP", "25", "Worm treatment is given at the clinic visit at 12-14 weeks."],
  ["G22", "MCP", "Ch. 4", "Tetanus toxoid: the first dose is given at 12-14 weeks. In a first pregnancy a second dose is given at 18-20 weeks."],
  // Food and habits
  ["G23", "MCP", "22-23", "A food supplement (Thriposha) is provided through the clinic."],
  ["G24", "MCP", "73 (weight gain chart)", "Expected total weight gain by BMI before pregnancy: below 18.5, 12.5-18 kg; 18.5-24.9, 11.5-16 kg; 25-29.9, 7-11.5 kg; 30 or more, up to 6.8 kg."],
  ["G25", "MCP", "49-50", "Pregnant mothers are advised to eat a balanced, nutritious diet, drink more fluids, get physical and mental rest and sleep, drink boiled water and wash hands. Stop smoking, chewing tobacco and alcohol, and avoid other people's smoke."],
  ["G26", "V1", "73", "For diabetes in pregnancy, food planning is the cornerstone of care: small, frequent meals and foods that raise blood sugar slowly (low glycaemic index), with a dietitian or diabetes nurse where available."],
  // Movements, birth plan, labour
  ["G27", "STD", "23", "All pregnant women should receive a kick count chart and advice on keeping it at 36 weeks."],
  ["G28", "MCP", "52-53", "Before the birth the family should have the hospital items ready, know the signs of labour, plan transport, and arrange care for other children."],
  ["G29", "STD", "48-49", "All pregnant women should have a written plan for birth and for dealing with unexpected problems."],
  ["G30", "MCP", "38-week visit", "Go to hospital when labour starts. If there are no labour pains by 40 weeks, go to a specialised unit."],
  ["G31", "STD", "49-50", "Having a birth companion chosen by the mother is one of the measures of good care at birth."],
  ["G32", "V3", "3, 10", "Waters breaking before labour starts (prelabour rupture of membranes) and labour before 37 completed weeks (preterm labour) are both managed in hospital."],
  ["G33", "V3", "50-52", "A woman with one previous lower-segment caesarean should be offered a trial of labour and advised to come to hospital early in labour."],
  // After birth
  ["G34", "SUP", "59", "The PHM visits at home after birth: within the first 5 days, at 6-10 days, at 11-13 days, once during 14-21 days, and once around 42 days."],
  ["G35", "MCP", "40-week visit", "After going home, tell the PHM, and attend the postpartum clinic at 4 weeks."],
  ["G36", "MCP", "53", "Breastfeeding should start within the first hour after delivery and continue as exclusive breastfeeding."],
  ["G37", "SUP", "55, 71", "Mothers are advised about accepting a family planning method within 6 weeks after birth. Mothers are also screened for postpartum depression with the Edinburgh scale (EPDS)."],
  ["G38", "V1", "78", "Women who had gestational diabetes are tested for diabetes again at 6-8 weeks after birth, then every year."]
];
