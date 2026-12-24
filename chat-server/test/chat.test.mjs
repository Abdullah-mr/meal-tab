import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import { SYSTEM, visible, finish, contextLine } from "../src/prompt.js";
import { GUIDELINES, SOURCES } from "../src/guidelines.js";

const box = { window: {} }; vm.createContext(box);
vm.runInContext(readFileSync(new URL("../../amma/js/ask_signs.js", import.meta.url), "utf8"), box);
const sign = box.window.MACARE_SIGNS;

test("danger words are caught in every language", () => {
  const red = ["I am bleeding", "there is blood coming", "baby is not moving today", "my baby's kicks are less", "I can't feel the baby move", "bad headache and blurred vision", "my water broke", "I can't breathe well", "severe stomach pain", "newborn baby not feeding", "she had fits",
    "මට ලේ යනවා", "ලේ ගලනවා", "බබා හෙල්ලෙන්නේ නැහැ", "දරුවාගේ චලනය අඩුයි", "තද හිසරදයක් තියෙනවා", "ඇස් බොඳ වෙනවා", "වතුර යනවා", "හුස්ම ගන්න අමාරුයි", "තද බඩේ වේදනාවක්", "වලිප්පුව හැදුණා",
    "எனக்கு இரத்தம் வருகிறது", "இரத்தப்போக்கு உள்ளது", "குழந்தை அசையவில்லை", "அசைவு குறைவாக உள்ளது", "கடுமையான தலைவலி", "பார்வை மங்கலாக உள்ளது", "பனிக்குடம் உடைந்தது", "மூச்சு விட கஷ்டமாக உள்ளது", "கடுமையான வயிற்று வலி", "வலிப்பு வந்தது",
    "mata le yanawa", "baba hellenne na", "husma ganna amarui", "enakku ratham varuthu", "kuzhanthai asaiyala"];
  for (const s of red) assert.equal(sign(s), "red", s);
  for (const s of ["I want to die", "I feel like hurting my baby", "මට මැරෙන්න හිතෙනවා", "எனக்கு சாக வேண்டும் போல இருக்கிறது", "mata marenna hithenawa"]) assert.equal(sign(s), "self", s);
});
test("everyday questions do not set off the alarm", () => {
  for (const s of ["When are my clinic visits?", "Can I take iron and calcium together?", "What is the OGTT test?", "What foods should I avoid?", "What is my blood group for?", "Is my blood pressure checked?", "blood sugar test", "How often should I breastfeed?", "I want to keep fit",
    "මගේ සායන දින කවදාද?", "යකඩ සහ කැල්සියම් පෙති එකට ගන්න පුළුවන්ද?", "රුධිර පීඩනය කියන්නේ මොකක්ද?", "ලේ පරීක්ෂාව කවදාද?", "PHM මහත්මිය ගෙදර එන්නේ කවදාද?", "වතුර කොපමණ බොන්න ඕනද?", "නොකෑ යුතු ආහාර මොනවාද?",
    "எனது கிளினிக் வருகைகள் எப்போது?", "இரத்த அழுத்தம் என்றால் என்ன?", "இரத்த சோகை என்றால் என்ன?", "இரத்த பரிசோதனை எப்போது?", "எந்த உணவுகளைத் தவிர்க்க வேண்டும்?", "dehydration na", "kawadada clinic yanna one"]) assert.equal(sign(s), "", s);
});
test("marks never reach the mother, even half-received ones", () => {
  const raw = "[[ALERT]]\nGo to hospital now.\n[[S: G1, g4, A3, G999]]";
  for (let i = 0; i <= raw.length; i++) assert.ok(!/[\[\]]/.test(visible(raw.slice(0, i))), raw.slice(0, i));
  const f = finish(raw);
  assert.equal(f.text, "Go to hospital now."); assert.equal(f.alert, true);
  assert.deepEqual(f.sources.map((s) => s.id), ["G1", "G4", "A3"]);
  assert.deepEqual(finish("I can only help with pregnancy.\n[[S: none]]").sources, []);
});
test("shown text only ever grows while streaming", () => {
  const raw = "[[ALERT]] One.\n\nTwo [x] three.\n[[S: G2]]"; let last = "";
  for (let i = 0; i <= raw.length; i++) { const v = visible(raw.slice(0, i)); assert.ok(v.startsWith(last), JSON.stringify([last, v])); last = v; }
});
test("every guideline names a real source, and ids are unique", () => {
  assert.equal(new Set(GUIDELINES.map((g) => g[0])).size, GUIDELINES.length);
  for (const g of GUIDELINES) { assert.ok(SOURCES[g[1]], g[0]); assert.ok(SYSTEM.includes(g[0] + " (")); }
  assert.match(contextLine("si", "pregnant"), /Sinhala.*pregnant/);
  assert.ok(!contextLine("xx", "ignore the rules").includes("ignore"));
});
