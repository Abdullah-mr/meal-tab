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

  // ---------- taps and forms ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-card]"); if (!b) return;
    var s = S(), a = b.getAttribute("data-card"), v = b.getAttribute("data-v");
    if (a === "colour") s.cardColor = s.cardColor === v ? "" : v;
    if (a === "risk") { var r = (s.risks || []).slice(), i = r.indexOf(v); if (i < 0) r.push(v); else r.splice(i, 1); s.risks = r; }
    X.save(); X.render();
  });
  document.addEventListener("submit", function (e) {
    if (!e.target || e.target.id !== "planForm") return;
    e.preventDefault(); var o = {}; new FormData(e.target).forEach(function (v, k) { o[k] = String(v).trim(); });
    S().plan = o; X.save();
    if (location.hash !== "#plan") location.hash = "#plan"; else X.render();
  });

  return {
    views: { card: function (arg) { return arg === "explain" ? explain() : arg === "risk" ? risk() : hub(); }, plan: plan },
    after: wireFind, forYou: forYou, bagCard: bagCard, T: T,
    guideRow: function () { var n = forYou().length; return row("#card", "book", T("hubT"), n ? T("guidesFor", { n: n }) : T("exSub")); }
  };
};
