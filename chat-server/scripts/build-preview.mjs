// Builds a private try-it copy of the whole app in the folder given as the first argument. In it the chat
// asks Claude through the claude.ai page the copy is published on, with the same instructions as the server,
// so it needs no server and no key. The live app is not touched.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const out = process.argv[2], app = new URL("../../amma/", import.meta.url).pathname, src = new URL("../src/", import.meta.url).pathname;
if (!out) throw new Error("give an output folder");
mkdirSync(join(out, "chat"), { recursive: true });
for (const d of ["css", "js", "img"]) cpSync(join(app, d), join(out, d), { recursive: true });
for (const f of ["icon.svg", "icon-192.png"]) cpSync(join(app, f), join(out, f));
for (const f of ["prompt.js", "guidelines.js", "app_content.js"]) cpSync(join(src, f), join(out, "chat", f));
writeFileSync(join(out, "js/config.js"), readFileSync(join(app, "js/config.js"), "utf8").replace(/statsCode: "[^"]*"/, 'statsCode: ""').replace(/version: "([^"]*)"/, 'version: "$1 chat preview"'));
writeFileSync(join(out, "js/preview.js"), `// Preview only: starts on a sample mother in week 24 and connects the chat to Claude.
(function () {
  try {
    if (!localStorage.getItem("amma_state_v1")) {
      var d = new Date(Date.now() + 112 * 864e5);
      localStorage.setItem("amma_state_v1", JSON.stringify({ name: "Nimali", stage: "pregnant", dateType: "edd", date: d.toISOString().slice(0, 10), role: "mother", lang: "en" }));
    }
  } catch (e) {}
  window.MACARE_ASK_ENGINE = async function (messages, meta, onText) {
    var P = await import(new URL("chat/prompt.js", document.baseURI).href);
    var sample = window.claude && await window.claude.use("sample");
    if (!sample) throw { code: "off" };
    var input = messages.map(function (m) { return { role: m.role, content: m.content }; });
    input[0].content = P.SYSTEM + "\\n\\n" + P.contextLine(meta.lang, meta.stage) + "\\n\\nThe conversation with the app user starts here.\\n\\n" + input[0].content;
    try {
      var r = await sample(input, { cache: false, onText: function (x) { var v = P.visible(x.text); if (v) onText(v); } });
      if (r.truncated) throw { code: "failed" };
      return P.finish(r.text);
    } catch (e) { throw { code: e && e.code === "rate_limited" ? "busy" : e && e.code === "not_granted" ? "off" : "failed" }; }
  };
})();
`);
let h = readFileSync(join(app, "index.html"), "utf8").replace('<link rel="manifest" href="manifest.json">\n', "").replace(/<title>[^<]*<\/title>/, "<title>MaCare chat preview</title>")
  .replace(/(<meta name="claude:search" content=")[^"]*/, "$1A try-it copy of a pregnancy app with an AI chat. Ask a question in English, Sinhala or Tamil and read an answer drawn from Sri Lankan maternal care guidelines, with its sources and an emergency card for danger signs. Teal and white phone-style screens.")
  .replace('<script src="js/config.js"></script>', '<script src="js/config.js"></script>\n<script src="js/preview.js"></script>');
writeFileSync(join(out, "index.html"), h);
