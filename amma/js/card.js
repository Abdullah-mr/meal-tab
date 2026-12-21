// "My pregnancy card": MaCare as a companion to the Sri Lanka FHB Pregnancy Record (pink book, Revised 2020).
//  #card          hub
//  #card/explain  every box on the card explained, in the card's own order (search + open/close)
//  #card/risk     card colour (Blue = first pregnancy, Red = at risk) + risk ticks -> matching guides first
//  #plan          birth and emergency plan with the card's own fields, share on WhatsApp, call buttons
// Everything is saved on the phone only (state.cardColor, state.risks, state.plan). Text: js/card_text.js.
window.AmmaCard = function (X) {
  "use strict";
  var esc = X.esc, icon = X.icon;
  function S() { return X.state(); }
  function T(k, o) { var L = window.CARD_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; if (typeof v === "string") for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  // risk tick -> complication guide ids (js/cx.js)
  var MAP = { bp: ["preeclampsia"], sugar: ["gdm"], anaemia: ["anaemia"], placenta: ["latebleed"], bleed: ["earlybleed", "latebleed"], cs: ["latebleed", "pph"],
    twins: ["preterm", "preeclampsia", "pph"], preterm: ["preterm", "earlybleed"], rh: ["earlybleed", "latebleed"], young: ["anaemia", "preterm"], older: ["preeclampsia", "gdm"],
    bmi: ["gdm", "preeclampsia"], mood: ["pnd"], vomit: ["hyperemesis"] };
  function forYou() {
    var out = [];
    (S().risks || []).forEach(function (r) { (MAP[r] || []).forEach(function (id) { if (out.indexOf(id) < 0) out.push(id); }); });
    return out;
  }
  function row(href, ic, title, sub, tone) {
    return '<a class="card row" href="' + href + '">' + icon(ic, 22, "ic " + (tone || "teal")) + '<div class="grow"><p class="b">' + esc(title) + "</p>" + (sub ? '<p class="muted small">' + esc(sub) + "</p>" : "") + '</div><span class="chev" aria-hidden="true">›</span></a>';
  }
  // ---------- hub ----------
  function hub() {
    var n = forYou().length;
    var h = X.header(esc(T("hubT")), "learn") + '<div class="pad stack"><div class="cardhero"><span class="pinkbook" aria-hidden="true">' + book() + '</span><p>' + esc(T("hubSub")) + "</p></div>";
    h += row("#card/explain", "book", T("exT"), T("exSub"));
    h += row("#card/risk", "heart", T("riskT"), n ? T("guidesFor", { n: n }) : T("riskSub"), "rose");
    h += row("#plan", "home", T("planT"), T("planSub"));
    if (S().stage === "pregnant") {
      h += row("#card/weight", "pulse", T("wtT"), T("wtSub"));
      h += row("#reminders", "bell", T("todoT"), T("todoSub"));
      h += row("#card/mood", "heart", T("moodT"), T("moodSub"), "rose");
    }
    return h + "</div>";
  }
  // a small drawing of the pink record book (no faces, Mohamed's rule)
  function book() {
    return '<svg width="64" height="72" viewBox="0 0 64 72" aria-hidden="true"><rect x="6" y="4" width="50" height="64" rx="6" fill="#E9A7A0"/><rect x="10" y="4" width="46" height="64" rx="5" fill="#F4C3BC"/>' +
      '<rect x="16" y="14" width="34" height="5" rx="2.5" fill="#fff" opacity=".9"/><rect x="16" y="24" width="26" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="16" y="33" width="30" height="4" rx="2" fill="#fff" opacity=".7"/>' +
      '<circle cx="44" cy="52" r="8" fill="#fff" opacity=".9"/><path d="M40.5 52.5l2.5 2.5 5-5" stroke="#0F4C5C" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="4" width="6" height="64" rx="3" fill="#C97F77"/></svg>';
  }

  // ---------- explain my card ----------
  function explain() {
    var h = X.header(esc(T("exT")), "card") + '<div class="pad stack"><p class="muted">' + esc(T("exIntro")) + "</p>" +
      '<input type="search" id="cardFind" class="cardfind" placeholder="' + esc(T("findIt")) + '" autocomplete="off">';
    T("pages").forEach(function (pg, i) {
      h += '<section class="cardpage" data-page="' + i + '"><h2 class="cap">' + esc(pg[0]) + "</h2>";
      pg[1].forEach(function (r) {
        h += '<details class="card cardrow"><summary><span class="cardlbl">' + esc(r[0]) + "</span></summary><p>" + esc(r[1]) + "</p></details>";
      });
      h += "</section>";
    });
    return h + '<p class="muted small">' + esc(window.CX_TEXT ? (window.CX_TEXT[S().lang] || window.CX_TEXT.en).draft : "") + "</p></div>";
  }
  function wireFind() {
    var f = document.getElementById("cardFind"); if (!f) return;
    f.addEventListener("input", function () {
      var q = f.value.trim().toLowerCase();
      document.querySelectorAll(".cardrow").forEach(function (d) { var hit = !q || d.textContent.toLowerCase().indexOf(q) >= 0; d.hidden = !hit; if (q && hit) d.open = true; });
      document.querySelectorAll(".cardpage").forEach(function (s) { s.hidden = !s.querySelector(".cardrow:not([hidden])"); });
    });
  }

  // ---------- card colour and risks ----------
  function risk() {
    var s = S(), picked = s.risks || [], c = s.cardColor || "";
    var h = X.header(esc(T("riskT")), "card") + '<div class="pad stack">';
    h += '<section class="card"><h2 class="b">' + esc(T("colourQ")) + '</h2><div class="colourpick">' + T("colours").map(function (o) {
      return '<button type="button" class="cpick ' + o[0] + '" data-card="colour" data-v="' + o[0] + '" aria-pressed="' + (c === o[0]) + '"><span class="dot"></span>' + esc(o[1]) + "</button>";
    }).join("") + "</div></section>";
    h += '<section class="card"><h2 class="b">' + esc(T("riskQ")) + '</h2><p class="muted small">' + esc(T("riskNote")) + '</p><div class="rticks">' + T("risks").map(function (r) {
      var on = picked.indexOf(r[0]) >= 0;
      return '<button type="button" class="rtick' + (on ? " on" : "") + '" data-card="risk" data-v="' + r[0] + '" aria-pressed="' + on + '"><span class="box">' + (on ? icon("check", 16) : "") + "</span>" + esc(r[1]) + "</button>";
    }).join("") + "</div></section>";
    if (c === "red" && !picked.length) h += '<p class="hint small">' + esc(T("redNone")) + "</p>";
    if (picked.indexOf("rh") >= 0) h += '<div class="card note"><p class="small">' + esc(T("rhNote")) + "</p></div>";
    var ids = forYou();
    if (ids.length && window.MACARE_CX) h += '<h2 class="cap">' + esc(T("forYou")) + "</h2>" + window.MACARE_CX.tiles(ids);
    return h + "</div>";
  }

  // ---------- birth and emergency plan ----------
  function plan(arg) {
    var s = S(), p = s.plan || {}, has = !!(p.hosp || p.ehosp);
    var edit = arg === "edit" || !has;
    var h = X.header(esc(T("planT")), "card") + '<div class="pad stack"><p class="muted">' + esc(T("planIntro")) + "</p>";
    if (edit) {
      var f = function (k, lbl, ph, type) { return '<label class="field"><span>' + esc(lbl) + '</span><input name="' + k + '" type="' + (type || "text") + '" value="' + esc(p[k] || "") + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + (type === "number" ? ' inputmode="numeric"' : "") + "></label>"; };
      h += '<form id="planForm" class="stack"><section class="card stack"><h2 class="b">' + esc(T("pDelivery")) + "</h2>" + f("hosp", T("pHosp"), T("pHospPh")) + f("trans", T("pTrans"), T("pTransPh")) +
        '<div class="grid2">' + f("cost", T("pCost"), "", "number") + f("dist", T("pDist"), "", "number") + "</div>" + f("time", T("pTime"), "30 min") + "</section>" +
        '<section class="card stack"><h2 class="b">' + esc(T("pEmerg")) + "</h2>" + f("ehosp", T("pHosp"), T("pHospPh")) +
        '<label class="field"><span>' + esc(T("pTrans")) + '</span><input name="etrans" value="' + esc(p.etrans || T("pEmTransDef")) + '"></label></section>' +
        '<section class="card stack">' + f("comp", T("pCompanion")) + f("compPhone", T("pCompPhone"), "07X XXX XXXX", "tel") + "</section>" +
        '<button class="btn primary" type="submit">' + esc(T("save")) + "</button></form>";
      return h + "</div>";
    }
    var line = function (lbl, v) { return v ? '<div class="pl"><span class="muted small">' + esc(lbl) + '</span><b>' + esc(v) + "</b></div>" : ""; };
    h += '<section class="card planbox"><h2 class="cap">' + esc(T("pDelivery")) + "</h2>" + line(T("pHosp"), p.hosp) + line(T("pTrans"), p.trans) +
      line(T("pCost"), p.cost ? "Rs " + p.cost : "") + line(T("pDist"), p.dist ? p.dist + " km" : "") + line(T("pTime"), p.time) + "</section>";
    h += '<section class="card planbox red"><h2 class="cap">' + esc(T("pEmerg")) + "</h2>" + line(T("pHosp"), p.ehosp) + line(T("pTrans"), p.etrans || T("pEmTransDef")) + "</section>";
    if (p.comp) h += '<section class="card planbox">' + line(T("pCompanion"), p.comp + (p.compPhone ? " · " + p.compPhone : "")) + "</section>";
    h += '<h2 class="cap">' + esc(T("pCalls")) + "</h2>" + calls();
    h += '<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(shareText()) + '">' + icon("phone", 20) + " " + esc(T("pShare")) + "</a>";
    h += '<a class="btn ghost" href="#plan/edit">' + esc(T("pEdit")) + "</a>";
    return h + "</div>";
  }
  function tel(n) { return String(n || "").replace(/[^\d+]/g, ""); }
  function calls() {
    var s = S(), p = s.plan || {};
    return '<a class="btn red" href="tel:1990">' + icon("phone", 20) + " " + esc(T("call1990")) + "</a>" +
      (s.familyPhone ? '<a class="btn ghost" href="tel:' + tel(s.familyPhone) + '">' + icon("phone", 20) + " " + esc(T("callFam")) + "</a>" : "") +
      (s.midwifePhone ? '<a class="btn ghost" href="tel:' + tel(s.midwifePhone) + '">' + icon("phone", 20) + " " + esc(T("callMid")) + "</a>" : "") +
      (p.compPhone ? '<a class="btn ghost" href="tel:' + tel(p.compPhone) + '">' + icon("phone", 20) + " " + esc(p.comp || T("pCompanion")) + "</a>" : "") +
      (!s.familyPhone || !s.midwifePhone ? '<a class="small linkish" href="#profile">' + esc(T("addNums")) + "</a>" : "");
  }
  function shareText() {
    var p = S().plan || {}, L = [T("pShareHead"), "", T("pDelivery") + ":"];
    [["pHosp", p.hosp], ["pTrans", p.trans], ["pCost", p.cost ? "Rs " + p.cost : ""], ["pDist", p.dist ? p.dist + " km" : ""], ["pTime", p.time]].forEach(function (x) { if (x[1]) L.push("• " + T(x[0]) + ": " + x[1]); });
    L.push("", T("pEmerg") + ":"); if (p.ehosp) L.push("• " + T("pHosp") + ": " + p.ehosp); L.push("• " + T("pTrans") + ": " + (p.etrans || T("pEmTransDef")));
    if (p.comp) L.push("", T("pCompanion") + ": " + p.comp + (p.compPhone ? " (" + p.compPhone + ")" : ""));
    return L.join("\n");
  }
  // small summary for the hospital bag page
  function bagCard() {
    var p = S().plan || {};
    return '<a class="card row" href="#plan">' + icon("home", 22, "ic teal") + '<div class="grow"><p class="b">' + esc(T("planT")) + '</p><p class="muted small">' + esc(p.hosp || T("pEmpty")) + '</p></div><span class="chev" aria-hidden="true">›</span></a>';
  }

  // ---------- weight gain chart (card page 4) ----------
  // Healthy total gain by BMI (IOM 2009), matching the card's zones A–D. First trimester: 0.5–2 kg, then steady to 40 weeks.
  var ZONES = [[18.5, "A & B", 12.5, 18], [25, "B & C", 11.5, 16], [30, "C & D", 7, 11.5], [99, "below D", 5, 9]];
  function zone(bmi) { for (var i = 0; i < ZONES.length; i++) if (bmi < ZONES[i][0]) return ZONES[i]; return ZONES[3]; }
  function band(w, z) {
    var lo = w <= 13 ? 0.5 * w / 13 : 0.5 + (z[2] - 0.5) * (w - 13) / 27, hi = w <= 13 ? 2 * w / 13 : 2 + (z[3] - 2) * (w - 13) / 27;
    return [lo, hi];
  }
  function weekOf(dstr) { var p = X.preg(); if (!p) return null; var l = p.edd.getTime() - 280 * 864e5; return Math.round((X.parseDate(dstr) - l) / (7 * 864e5) * 10) / 10; }
  function weight() {
    var s = S(), wt = s.wt || {}, h = X.header(esc(T("wtT")), "card") + '<div class="pad stack"><p class="muted">' + esc(T("wtIntro")) + "</p>";
    if (!wt.h || !wt.w0 || wt.edit) {
      return h + '<form id="wtStart" class="card stack"><label class="field"><span>' + esc(T("wtH")) + '</span><input name="h" type="number" inputmode="decimal" step="0.1" min="120" max="200" required value="' + esc(wt.h || "") + '"></label>' +
        '<label class="field"><span>' + esc(T("wtW0")) + '</span><input name="w0" type="number" inputmode="decimal" step="0.1" min="30" max="200" required value="' + esc(wt.w0 || "") + '"></label>' +
        '<button class="btn primary" type="submit">' + esc(T("wtStart")) + "</button></form></div>";
    }
    var bmi = wt.w0 / Math.pow(wt.h / 100, 2), z = zone(bmi), pts = (wt.list || []).map(function (e) { return { w: weekOf(e[0]), g: Math.round((e[1] - wt.w0) * 10) / 10, d: e[0] }; }).filter(function (p) { return p.w != null && p.w >= 0 && p.w <= 43; });
    h += '<section class="card"><p class="b">' + esc(T("wtBmi", { b: bmi.toFixed(1), z: z[1] })) + '</p><p class="muted small">' + esc(T("wtTarget", { a: z[2], b: z[3] })) + "</p>" + chart(z, pts);
    var last = pts[pts.length - 1];
    if (last) {
      var b = band(last.w, z), st = last.g < b[0] - 0.5 ? "wtLow" : last.g > b[1] + 0.5 ? "wtHigh" : "wtIn";
      h += '<p class="b" style="margin-top:8px">' + esc(T("wtGain", { g: last.g, w: Math.floor(last.w) })) + '</p><p class="wtst ' + st + '">' + esc(T(st)) + "</p>";
    }
    h += "</section>";
    h += '<form id="wtAdd" class="card stack"><div class="grid2"><label class="field"><span>' + esc(T("wtAdd")) + '</span><input name="kg" type="number" inputmode="decimal" step="0.1" min="30" max="200" required></label>' +
      '<label class="field"><span>' + esc(T("wtDate")) + '</span><input name="d" type="date" required max="' + X.dkey(new Date()) + '" value="' + X.dkey(new Date()) + '"></label></div>' +
      '<button class="btn primary" type="submit">' + esc(T("wtSave")) + "</button>" + (pts.length ? '<button class="small linkish" type="button" data-card="wtDel">' + esc(T("wtDel")) + "</button>" : "") + "</form>";
    return h + '<p class="hint small">' + esc(T("wtCard")) + '</p><button class="small linkish" type="button" data-card="wtEdit">' + esc(T("wtReset")) + "</button></div>";
  }
  function chart(z, pts) {
    var W = 320, H = 200, L = 34, B = 24, R = 8, Tp = 8, x = function (w) { return L + (W - L - R) * w / 42; }, y = function (g) { return Tp + (H - Tp - B) * (1 - (g + 2) / 22); };
    var up = [], dn = [];
    for (var w = 0; w <= 42; w += 1) { var b = band(Math.min(w, 40), z); up.push(x(w).toFixed(1) + "," + y(b[1]).toFixed(1)); dn.unshift(x(w).toFixed(1) + "," + y(b[0]).toFixed(1)); }
    var g = '<svg class="wtchart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(T("wtT")) + '">';
    [0, 5, 10, 15, 20].forEach(function (k) { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(k) + '" y2="' + y(k) + '" class="gl"/><text x="' + (L - 6) + '" y="' + (y(k) + 4) + '" text-anchor="end">' + k + "</text>"; });
    [0, 8, 16, 24, 32, 40].forEach(function (k) { g += '<text x="' + x(k) + '" y="' + (H - 6) + '" text-anchor="middle">' + k + "</text>"; });
    g += '<polygon class="band" points="' + up.concat(dn).join(" ") + '"/>';
    if (pts.length) g += '<polyline class="pl" points="' + pts.map(function (p) { return x(p.w).toFixed(1) + "," + y(p.g).toFixed(1); }).join(" ") + '"/>' + pts.map(function (p) { return '<circle cx="' + x(p.w).toFixed(1) + '" cy="' + y(p.g).toFixed(1) + '" r="4"/>'; }).join("");
    return g + "</svg>" + '<p class="muted small wtaxis">↑ ' + esc(T("wtKg")) + " · → " + esc(T("wtWeeks")) + "</p>";
  }

  // ---------- mood check (card page 3: Mental health T1 T2 T3) ----------
  var moodAns = {};
  function mood() {
    var s = S(), h = X.header(esc(T("moodT")), "card") + '<div class="pad stack"><p class="muted">' + esc(T("moodIntro")) + "</p>";
    ["moodQ1", "moodQ2"].forEach(function (q) {
      h += '<section class="card"><p class="b">' + esc(T(q)) + '</p><div class="row2">' + ["yes", "no"].map(function (v) {
        return '<button type="button" class="btn ghost" data-card="mood" data-q="' + q + '" data-v="' + v + '" aria-pressed="' + (moodAns[q] === v) + '">' + esc(T(v)) + "</button>"; }).join("") + "</div></section>";
    });
    if (moodAns.moodQ1 && moodAns.moodQ2) {
      var any = moodAns.moodQ1 === "yes" || moodAns.moodQ2 === "yes";
      h += '<section class="card ' + (any ? "note" : "ok") + '"><p>' + esc(T(any ? "moodHelp" : "moodOk")) + "</p></section>";
    }
    h += '<div class="card danger"><p class="small">' + esc(T("moodUrgent")) + '</p></div><a class="btn ghost" href="tel:1926">' + icon("phone", 20) + " 1926</a>";
    if (s.moodAt) h += '<p class="muted small">' + esc(T("moodDone", { d: X.fmt(X.parseDate(s.moodAt)) })) + "</p>";
    return h + "</div>";
  }

  // extra reminders from the card, shown in Reminders (js/tools.js schedule)
  // [id, weekFrom, weekTo, only-if]
  var TODO = [["blood", 6, 12], ["dental", 8, 16], ["class1", 8, 12], ["mood1", 10, 13, "mood"], ["deworm", 14, 16], ["class2", 20, 24], ["mood2", 24, 26, "mood"], ["ogtt", 24, 28, "sugar"],
    ["hb2", 26, 28], ["antid", 28, 28, "rh"], ["class3", 30, 34], ["mood3", 34, 36, "mood"]];
  function extra() {
    var s = S(), r = s.risks || [];
    return TODO.filter(function (t) { return !t[3] || t[3] === "mood" || r.indexOf(t[3]) >= 0; }).map(function (t) {
      var k = t[0].replace(/\d$/, "") === "mood" ? "mood" : t[0];
      return { id: "cd_" + t[0], label: T("td")[k], from: t[1], to: t[2], note: T("tdCard")[k], href: k === "mood" ? "#card/mood" : "" };
    });
  }

  // ---------- taps and forms ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-card]"); if (!b) return;
    var s = S(), a = b.getAttribute("data-card"), v = b.getAttribute("data-v");
    if (a === "colour") s.cardColor = s.cardColor === v ? "" : v;
    if (a === "risk") { var r = (s.risks || []).slice(), i = r.indexOf(v); if (i < 0) r.push(v); else r.splice(i, 1); s.risks = r; }
    if (a === "wtEdit") s.wt = Object.assign({}, s.wt, { edit: true });
    if (a === "wtDel") { s.wt.list = (s.wt.list || []).slice(0, -1); }
    if (a === "mood") { moodAns[b.getAttribute("data-q")] = v; if (moodAns.moodQ1 && moodAns.moodQ2) s.moodAt = X.dkey(new Date()); }
    X.save(); X.render();
  });
  document.addEventListener("submit", function (e) {
    var id = e.target && e.target.id;
    if (id === "wtStart" || id === "wtAdd") {
      e.preventDefault(); var f = new FormData(e.target), s = S(), wt = Object.assign({}, s.wt);
      if (id === "wtStart") { wt.h = parseFloat(f.get("h")); wt.w0 = parseFloat(f.get("w0")); delete wt.edit; }
      else { var l = (wt.list || []).filter(function (x) { return x[0] !== f.get("d"); }); l.push([f.get("d"), parseFloat(f.get("kg"))]); l.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }); wt.list = l.slice(-60); }
      s.wt = wt; X.save(); X.render(); return;
    }
    if (id !== "planForm") return;
    e.preventDefault(); var o = {}; new FormData(e.target).forEach(function (v, k) { o[k] = String(v).trim(); });
    S().plan = o; X.save();
    if (location.hash !== "#plan") location.hash = "#plan"; else X.render();
  });

  return {
    views: { card: function (arg) { return arg === "explain" ? explain() : arg === "risk" ? risk() : arg === "weight" ? weight() : arg === "mood" ? mood() : hub(); }, plan: plan },
    extra: extra,
    after: wireFind, forYou: forYou, bagCard: bagCard, T: T,
    guideRow: function () { var n = forYou().length; return row("#card", "book", T("hubT"), n ? T("guidesFor", { n: n }) : T("exSub")); }
  };
};
