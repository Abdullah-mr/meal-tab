// Collects the app's own English text into src/app_content.js, so the assistant and the app never disagree.
// Run `npm run knowledge` after changing medical text in ../amma/js.
import { writeFileSync, readFileSync } from "node:fs";
import vm from "node:vm";
const js = new URL("../../amma/js/", import.meta.url);
const box = { window: {} };
vm.createContext(box);
for (const f of ["content", "tools_text", "baby_text", "cx_text", "card_text", "grow_text"]) vm.runInContext(readFileSync(new URL(f + ".js", js), "utf8"), box);
const W = box.window, C = W.CONTENT, B = W.BABY_TEXT.en, G = W.GROW_TEXT.en, K = W.CARD_TEXT.en;
const out = [];
const add = (title, text) => out.push(["A" + (out.length + 1), title, String(text).replace(/\s+/g, " ").trim()]);
const list = (a) => a.join("; ").replace(/\.;/g, ";");

C.weeks.forEach((w) => add(`Weeks ${w.from}-${w.to}`, `Baby: ${w.baby} Body: ${w.body} To do: ${w.todo}`));
C.prePregnancy.forEach((x) => add(`Before pregnancy: ${x.t}`, x.d));
C.scans.forEach((x) => add(x.t, `When: ${x.when}. Why: ${x.why} ${x.prep}`));
C.tablets.forEach((x) => add(x.t, `${x.why} ${x.how} ${x.note}`));
add("Common in pregnancy and usually normal", list(C.symptoms.green));
add("Pregnancy symptoms to tell a doctor or midwife about today", list(C.symptoms.amber));
add("Pregnancy danger signs: go to hospital now", list(C.symptoms.red));
C.exercises.forEach((x) => add(`Exercise. ${x.tri}`, x.items.join(" ")));
Object.values(W.CX_TEXT.en.items).forEach((x) => add(`${x.t} (${x.when})`, `${x.what} Signs: ${list(x.signs.map((s) => s[0]))}. Go to hospital for: ${list(x.urgent)}. More likely with: ${list(x.risks)}. Care: ${x.care.join(" ")}`));
C.postpartum.forEach((x) => add(`After birth: ${x.t}`, x.d));
add("After birth, mother: go to hospital now", list(B.momSigns.red));
add("After birth, mother: tell a doctor or midwife today", list(B.momSigns.amber));
add("After birth, mother: usually normal", list(B.momSigns.green));
add("Newborn: take the baby to hospital now", list(B.babySigns.red));
add("Newborn: see a doctor or midwife today", list(B.babySigns.amber));
add("Newborn: usually normal", list(B.babySigns.green));
add("Breastfeeding log notes", `${B.fNote} ${B.fLong}`);
add("Family planning after birth", B.fp.join(" "));
["t1", "t2", "t3", "bf"].forEach((k) => add(`Food: ${G.stageLbl[k]}`, `${G.extra[k]} ${G.focus[k].map((x) => `${x[0]}: ${x[1]}`).join(" ")}`));
add("Food and drink to avoid or limit", G.avoid.join(" "));
add("Food tips by condition", Object.values(G.tips).join(" ").replace(/Your card shows a sugar risk\./, "For high blood sugar:"));
K.pages.forEach((p) => add(`Pregnancy Record card: ${p[0]}`, p[1].map((x) => `${x[0]}: ${x[1]}`).join(" ")));
add("Rh negative blood group", K.rhNote);

writeFileSync(new URL("../src/app_content.js", import.meta.url),
  "// Made by scripts/build-knowledge.mjs from ../amma/js. Do not edit by hand.\nexport const APP_CONTENT = " + JSON.stringify(out, null, 1) + ";\n");
console.log(out.length + " entries from the app");
