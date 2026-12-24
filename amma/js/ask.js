// "Ask MaCare": a chat that answers in English, Sinhala or Tamil from Sri Lankan guidelines.
// The AI runs on our own small server (../chat-server), whose address is `chatUrl` in js/config.js.
// While chatUrl is empty the chat is hidden everywhere. The chat is kept in memory only, never saved.
window.AmmaAsk = function (X) {
  "use strict";
  var MAX = 600, esc = X.esc, icon = X.icon, CFG = window.AMMA_CONFIG || {};
  var log = [], busy = false, draft = "";
  function T() { return window.ASK_TEXT[X.state().lang] || window.ASK_TEXT.en; }
  function on() { return !!(CFG.chatUrl || window.MACARE_ASK_ENGINE); }

  // One random id per phone, used only to count questions per day.
  function device() {
    var k = "macare_chat_id", v = ""; try { v = localStorage.getItem(k) || ""; } catch (e) {}
    if (!v) { var a = new Uint8Array(12); crypto.getRandomValues(a); v = Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); try { localStorage.setItem(k, v); } catch (e) {} }
    return v;
  }

  // Asks the server. onText gets the whole answer so far; resolves to { alert, sources }.
  function askServer(messages, meta, onText) {
    var ctl = new AbortController(), timer, text = "", last = null;
    function alive() { clearTimeout(timer); timer = setTimeout(function () { ctl.abort(); }, 60000); }
    alive();
    return fetch(CFG.chatUrl, { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal, body: JSON.stringify({ messages: messages, lang: meta.lang, stage: meta.stage, device: device() }) }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw { code: j.error || "failed" }; });
      var rd = res.body.getReader(), dec = new TextDecoder(), buf = "";
      function line(l) { if (!l) return; var o = JSON.parse(l); if (o.error) throw { code: o.error }; if (o.d) { text += o.d; onText(text); } if (o.done) last = o; }
      return (function pump() {
        return rd.read().then(function (r) {
          alive(); buf += r.done ? "" : dec.decode(r.value, { stream: true });
          var parts = buf.split("\n"); buf = parts.pop(); parts.forEach(line);
          if (!r.done) return pump();
          line(buf); if (!last) throw { code: "failed" }; // cut off half way: never show part of an answer as if it were all of it
          return last;
        });
      })();
    }).finally(function () { clearTimeout(timer); });
  }

  // Plain text with "- " lists and **bold** only; everything is escaped first.
  function rich(s) {
    var out = "", list = false;
    String(s).split("\n").forEach(function (l) {
      var m = /^\s*(?:[-•*]|\d+[.)])\s+(.*)$/.exec(l), t = esc(m ? m[1] : l.trim()).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
      if (m && !list) { out += "<ul>"; list = true; } if (!m && list) { out += "</ul>"; list = false; }
      out += m ? "<li>" + t + "</li>" : t ? "<p>" + t + "</p>" : "";
    });
    return out + (list ? "</ul>" : "");
  }
  function tel(n, label) { return '<a class="btn red" href="tel:' + n + '">' + icon("phone", 20) + " " + label + "</a>"; }
  function urgent(kind) {
    var t = T();
    if (kind === "self") return '<section class="card red askurgent" role="alert"><h2>' + t.helpT + "</h2><p>" + t.help + "</p>" + tel("1926", t.call1926) + tel("1990", t.call1990) + "</section>";
    return '<section class="card red askurgent" role="alert"><h2>' + t.dangerT + "</h2><p>" + t.danger + "</p>" + tel("1990", t.call1990) + '<a class="asklink" href="#symptoms">' + t.signs + " ›</a></section>";
  }
  function sources(m) {
    var t = T(); if (!m.sources) return "";
    if (!m.sources.length) return m.flag ? "" : '<p class="asksrc">' + t.noSrc + "</p>";
    var seen = {};
    return '<div class="asksrc"><b>' + t.sources + "</b><ul>" + m.sources.map(function (s) {
      var key = s.official ? s.name + s.page : "app"; if (seen[key]) return ""; seen[key] = 1;
      if (!s.official) return "<li>" + t.appSrc + " <span>(" + t.draftSrc + ")</span></li>";
      var name = esc(s.name) + (/^\d/.test(s.page) ? ", " + t.page.replace("{p}", esc(s.page)) : s.page ? ", " + esc(s.page) : "");
      return "<li>" + (/^https:\/\//.test(s.url) ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + name + "</a>" : name) + "</li>";
    }).join("") + "</ul></div>";
  }
  function bubble(m, i) {
    var t = T();
    if (m.role === "user") return '<div class="askmsg me"><span class="sr">' + t.you + ": </span>" + esc(m.content) + "</div>" + (m.flag ? urgent(m.flag) : "");
    if (m.error) return '<div class="askmsg ai askerr" role="alert"><p>' + esc(m.error === "offline" ? t.offline : t.err[m.error] || t.err.failed) + "</p>" + (m.error === "offline" ? '<a class="asklink" href="#symptoms">' + t.signs + " ›</a> &nbsp; " : "") + (i === log.length - 1 && !/limit|full|refused/.test(m.error) ? '<button type="button" class="asklink" data-ask="retry">' + t.retry + "</button>" : "") + "</div>";
    if (!m.done) return '<div class="askmsg ai">' + (m.content ? rich(m.content) : '<p class="askwait"><i></i><i></i><i></i> ' + t.wait + "</p>") + "</div>";
    return (m.flag ? urgent(m.flag) : "") + '<div class="askmsg ai">' + rich(m.content) + sources(m) + '<p class="askfoot">' + t.foot + "</p>" +
      (CFG.feedbackWhatsApp ? '<button type="button" class="asklink small" data-ask="report" data-i="' + i + '">' + t.report + "</button>" : "") + "</div>";
  }
  function thread() {
    var t = T(), s = X.state(), h = '<div class="askmsg ai"><p>' + t.hello + "</p></div>";
    if (!log.length) h += '<div class="askideas">' + (t.asks[s.stage] || t.asks.pregnant).map(function (q) { return '<button type="button" data-ask="idea">' + esc(q) + "</button>"; }).join("") + '</div><p class="muted small">' + t.keep + "</p>";
    h += log.map(bubble).join("");
    if (log.length && !busy) h += '<button type="button" class="asklink small" data-ask="clear">' + t.clear + "</button>";
    return h;
  }
  function view() {
    var t = T(), s = X.state(), head = X.header(t.title, "home", '<span class="askai">' + t.ai + "</span>");
    if (!on()) return X.header(t.title, "home") + '<div class="pad stack"><p class="card">' + t.err.off + "</p></div>";
    if (!s.askOk) return head + '<div class="pad stack"><section class="card"><h2>' + t.introT + '</h2><ul class="fplist">' + t.intro.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul></section><button type="button" class="btn primary" data-ask="ok">' + t.start + "</button></div>";
    return head + '<div class="pad askpage"><div id="asklog" class="asklog" aria-live="polite">' + thread() + '</div></div><form id="askf" class="askbar"><label class="sr" for="askq">' + t.ph + '</label><textarea id="askq" rows="1" placeholder="' + t.ph + '" enterkeyhint="send">' + esc(draft) + '</textarea><button type="submit" aria-label="' + t.send + '"' + (busy ? " disabled" : "") + ">" + icon("send", 22) + '</button><p id="askn" class="askn" role="status"></p></form>';
  }
  // After a question, it (and any emergency card under it) moves to the top of the screen and stays there while
  // the answer grows below, so the card never scrolls out of sight and she reads the answer from its start.
  function paint(toTop) {
    var el = document.getElementById("asklog"); if (!el) return;
    el.innerHTML = thread(); var b = document.querySelector("#askf button"); if (b) b.disabled = busy;
    if (!toTop) return;
    var mine = el.querySelectorAll(".askmsg.me"), last = mine[mine.length - 1];
    if (!last) { el.style.minHeight = ""; window.scrollTo(0, 0); return; }
    el.style.minHeight = last.offsetTop - el.offsetTop + window.innerHeight - 200 + "px";
    window.scrollTo(0, last.getBoundingClientRect().top + window.scrollY - 14);
  }
  // While the answer streams in, only its own bubble changes.
  function stream(text) {
    var el = document.getElementById("asklog"), last = el && el.lastElementChild; if (!last || !last.classList.contains("ai")) return paint();
    last.innerHTML = rich(text);
  }
  // Earlier turns that go along with a new question: finished pairs only.
  function history() {
    var out = [];
    for (var i = 0; i + 1 < log.length; i++) if (log[i].role === "user" && log[i + 1].done) out.push({ role: "user", content: log[i].content }, { role: "assistant", content: log[i + 1].content });
    return out.slice(-6);
  }
  function ask(q) {
    var t = T(), s = X.state(); q = q.trim(); if (!q || busy) return;
    var n = document.getElementById("askn");
    if (q.length > MAX) { if (n) n.textContent = t.left.replace("{n}", q.length - MAX); return; }
    if (n) n.textContent = "";
    var msgs = history().concat({ role: "user", content: q }), me = { role: "user", content: q, flag: window.MACARE_SIGNS(q) }, a = { role: "assistant", content: "" };
    log.push(me); draft = ""; var box = document.getElementById("askq"); if (box) { box.value = ""; size(box); }
    if (navigator.onLine === false) { a.error = "offline"; log.push(a); paint(true); return; }
    log.push(a); busy = true; paint(true);
    (window.MACARE_ASK_ENGINE || askServer)(msgs, { lang: s.lang || "en", stage: s.stage }, function (text) { a.content = text; stream(text); }).then(function (r) {
      if (r.text != null) a.content = r.text;
      a.done = true; a.sources = r.sources || [];
      if (r.alert && !me.flag) a.flag = "red"; // the AI saw a danger sign that the word check missed
    }).catch(function (e) { a.error = (e && e.code) || "failed"; }).then(function () { busy = false; paint(); });
  }
  function size(b) { b.style.height = "auto"; b.style.height = Math.min(b.scrollHeight, 132) + "px"; }

  document.addEventListener("submit", function (e) { if (e.target.id !== "askf") return; e.preventDefault(); ask(document.getElementById("askq").value); });
  document.addEventListener("input", function (e) { if (e.target.id === "askq") { draft = e.target.value; size(e.target); } });
  document.addEventListener("keydown", function (e) { if (e.target.id === "askq" && e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(e.target.value); } });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-ask]"); if (!b) return; var a = b.getAttribute("data-ask"), t = T();
    if (a === "ok") { X.state().askOk = true; X.save(); X.render(); }
    if (a === "idea") ask(b.textContent);
    if (a === "clear") { log = []; paint(true); }
    if (a === "retry") { var q = log[log.length - 2]; log = log.slice(0, -2); ask(q.content); }
    if (a === "report") { var i = +b.getAttribute("data-i"); window.open("https://wa.me/" + CFG.feedbackWhatsApp + "?text=" + encodeURIComponent(t.reportHead + "\n\n" + t.you + ": " + log[i - 1].content + "\n\nMaCare: " + log[i].content), "_blank"); }
  });
  return { on: on, views: { ask: view }, T: T };
};
