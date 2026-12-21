// Feedback from Mohamed's senior (2026-12-21):
//  1. IVF due date: transfer date + 266 days − embryo age (day 3 / 5 / 6)  -> setup + Profile (helpers used by js/app.js)
//  2. Baby's average length and weight for each week -> card on the week page + #size chart
//  3. A food plan by stage and week (#diet), using her card risks (js/card.js) and BMI (weight chart). Text: js/grow_text.js
window.AmmaGrow = function (X) {
  "use strict";
  var esc = X.esc, icon = X.icon, DAY = 864e5;
  function S() { return X.state(); }
  function T(k, o) { var L = window.GROW_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; if (typeof v === "string") for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }

  // ---------- IVF ----------
  function ivfEdd(transfer, day) { var d = X.parseDate(transfer); return d ? X.dkey(new Date(d.getTime() + (266 - (parseInt(day, 10) || 5)) * DAY)) : ""; }
  function ivfFields(tr, day, prefix) {
    return '<label class="field">' + esc(T("ivfDate")) + '<input type="date" name="' + prefix + 'Date" value="' + esc(tr || "") + '" max="' + X.dkey(new Date()) + '"></label>' +
      '<label class="field">' + esc(T("ivfDay")) + '<select name="' + prefix + 'Day" class="selin">' + T("ivfDays").map(function (o) { return '<option value="' + o[0] + '"' + (String(day || "5") === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>" +
      '<p class="muted small">' + esc(T("ivfNote")) + "</p>";
  }
  // small calculator inside Profile: fills the due date there
  function ivfProfile() {
    var iv = S().ivf || {};
    return '<details class="mini ivfbox"' + (iv.transfer ? " open" : "") + "><summary>" + esc(T("ivfCalc")) + '</summary><div class="stack" style="margin-top:8px">' + ivfFields(iv.transfer, iv.day, "ivfp") +
      '<p class="b" id="ivfOut"></p><button type="button" class="btn ghost" data-grow="ivfUse">' + esc(T("ivfUse")) + "</button></div></details>";
  }

  // ---------- baby size ----------
  function sizeOf(w) { var r = null; (window.GROW_SIZE || []).forEach(function (x) { if (x[0] === w) r = x; }); return r; }
  function fmtW(g) { return g >= 1000 ? (Math.round(g / 100) / 10) + " " + T("kg") : g + " " + T("gram"); }
  function sizeCard(w) {
    var r = sizeOf(Math.min(40, w)); if (!r) return "";
    return '<a class="card sizecard" href="#size/' + w + '"><h2 class="cap">' + esc(T("sizeT")) + '</h2><div class="sizerow">' +
      '<div class="sz"><span class="szic">' + ruler() + '</span><span class="muted small">' + esc(T("sizeLen")) + "</span><b>" + r[1] + " " + T("cm") + "</b></div>" +
      '<div class="sz"><span class="szic">' + scale() + '</span><span class="muted small">' + esc(T("sizeWt")) + "</span><b>" + fmtW(r[2]) + "</b></div></div>" +
      '<p class="muted small">' + esc(w < 20 ? T("sizeNoteCrl") : T("sizeNoteCh")) + ' <span class="linkish inline">' + esc(T("sizeAll")) + " ›</span></p></a>";
  }
  function ruler() { return '<svg width="30" height="30" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="4" y="16" width="40" height="16" rx="3" fill="var(--tint)"/><path d="M11 16v6M18 16v9M25 16v6M32 16v9M39 16v6"/></svg>'; }
  function scale() { return '<svg width="30" height="30" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18h28l4 24H6z" fill="var(--tint)"/><circle cx="24" cy="11" r="5"/><path d="M24 26l4-5"/></svg>'; }
  function sizeChart(arg) {
    var p = X.preg(), cur = parseInt(arg, 10) || (p && p.week) || 0, rows = window.GROW_SIZE || [];
    var max = rows[rows.length - 1][2];
    var h = X.header(esc(T("sizeChartT")), cur ? "week/" + cur : "journey") + '<div class="pad stack"><p class="muted small">' + esc(T("sizeVary")) + '</p><section class="card sizetable">';
    rows.forEach(function (r) {
      h += '<div class="szline' + (r[0] === cur ? " on" : "") + '"><b>' + r[0] + '</b><span class="szbar"><i style="width:' + Math.max(1.5, r[2] / max * 100).toFixed(1) + '%"></i></span><span class="small">' + r[1] + " " + T("cm") + '</span><span class="small b">' + fmtW(r[2]) + "</span></div>";
      if (r[0] === 19) h += '<p class="muted small szsep">' + esc(T("sizeNoteCh")) + "</p>";
    });
    return h + '</section><p class="muted small">' + esc(T("sizeNoteCrl")) + "</p></div>";
  }

  // ---------- food plan ----------
  function stage() {
    var s = S(), p = X.preg();
    if (s.stage === "planning") return "plan";
    if (s.stage === "postpartum") return "bf";
    var w = p ? p.week : 0; return w < 14 ? "t1" : w < 28 ? "t2" : "t3";
  }
  function bmi() { var wt = S().wt; return wt && wt.h && wt.w0 ? wt.w0 / Math.pow(wt.h / 100, 2) : 0; }
  // Food photos live in img/diet/<id>.webp. They are not precached: the service worker keeps each one
  // after it is first seen, so the page works offline after one visit. Missing photos show a soft tint.
  var FOCUS_IMG = { plan: ["f_tabs", "f_veg", "f_greens"], t1: ["f_greens", "f_ginger", "f_water"], t2: ["f_sprats", "f_curd", "f_egg"],
    t3: ["f_egg", "f_fibre", "f_small"], bf: ["f_water", "f_tabs", "f_variety"] };
  var MEAL_IMG = ["m_crackers", "m_stringhoppers", "p_fruit", "m_ricecurry", "m_kadala", "m_pittu", "m_milk"];
  var AVOID_IMG = ["a_alcohol", "a_raw", "a_rawmilk", "a_fish", "a_liver", "a_coffee", "a_papaya", "a_wash"];
  function ph(id, alt, cls) {
    return '<span class="ph ' + (cls || "") + '"><img src="img/diet/' + id + '.webp" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" onerror="this.remove()"></span>';
  }
  function plate(veg) {
    var L = T("plate")[veg ? "v" : "n"];
    var h = '<section class="card plateCard"><h2 class="cap">' + esc(T("plateT")) + '</h2><p class="muted small">' + esc(T("plateSub")) + "</p>";
    h += '<div class="plateWrap"><div class="plate" role="img" aria-label="' + esc(L.slice(0, 3).join(", ")) + '">' +
      '<span class="pq pq-veg">' + ph("p_veg") + '<b>' + esc(T("half")) + "</b></span>" +
      '<span class="pq pq-rice">' + ph("p_rice") + '<b>' + esc(T("quarter")) + "</b></span>" +
      '<span class="pq pq-prot">' + ph(veg ? "p_dhal" : "p_prot") + '<b>' + esc(T("quarter")) + "</b></span></div>" +
      '<div class="sides">' + ph("p_fruit", L[3], "side") + ph("p_milk", L[4], "side") + "</div></div>";
    h += '<ul class="plateKey">' + [["k-veg", T("half")], ["k-rice", T("quarter")], ["k-prot", T("quarter")], ["k-side", T("plus")], ["k-side", T("plus")]].map(function (k, i) {
      return '<li><span class="kdot ' + k[0] + '">' + esc(k[1]) + "</span>" + esc(L[i]) + "</li>"; }).join("") + "</ul></section>";
    return h;
  }
  function diet() {
    var s = S(), st = stage(), veg = !!s.veg, M = T("menu"), r = s.risks || [], b = bmi();
    var h = X.header(esc(T("dietT")), "learn") + '<div class="pad stack">';
    h += '<section class="card dietstage"><p class="cap">' + esc(T("stageLbl")[st]) + "</p><p>" + esc(T("extra")[st]) + "</p></section>";
    h += '<button type="button" class="rtick' + (veg ? " on" : "") + '" data-grow="veg" aria-pressed="' + veg + '"><span class="box">' + (veg ? icon("check", 16) : "") + "</span>" + esc(T("vegLbl")) + "</button>";
    // personal tips from her card risks and BMI
    var tips = [];
    if (r.indexOf("sugar") >= 0) tips.push(T("tips").sugar);
    if (r.indexOf("anaemia") >= 0) tips.push(T("tips").anaemia);
    if (r.indexOf("bp") >= 0) tips.push(T("tips").bp);
    if (r.indexOf("vomit") >= 0 && (st === "t1" || st === "t2")) tips.push(T("tips").vomit);
    if (b && b < 18.5) tips.push(T("tips").low); if (b >= 30 || r.indexOf("bmi") >= 0) tips.push(T("tips").high);
    if (tips.length) h += '<section class="card note"><h2 class="cap">' + esc(T("forYouT")) + '</h2><ul class="cxlist plainlist">' + tips.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>";
    h += plate(veg);
    // sample day: photo cards in a sideways strip; full wording behind "Read more"
    var base = M.base[veg ? "v" : "n"], rice = r.indexOf("sugar") >= 0 ? M.riceSugar : M.rice[st], D = T("dish")[veg ? "v" : "n"];
    var items = [];
    if (st === "t1" || st === "plan") items.push(0);
    for (var i = 1; i <= 5; i++) items.push(i);
    if (st === "t2" || st === "t3" || st === "bf") items.push(6);
    var full = function (i) { var t = i === 0 ? M.early[veg ? "v" : "n"][0] : i === 6 ? M.bed : base[i].replace("{rice}", rice); return t.charAt(0).toUpperCase() + t.slice(1); };
    h += '<h2 class="cap">' + esc(T("menuT")) + '</h2><div class="mealStrip">' + items.map(function (i) {
      var tag = i === 3 ? '<span class="mtag">' + esc(T("riceAmt", { rice: rice })) + "</span>" : i === 0 ? '<span class="mtag">' + esc(T("early")) + "</span>" : "";
      return '<div class="mealCard">' + ph(MEAL_IMG[i], D[i]) + tag + '<p class="mealt">' + esc(T("meals")[i]) + '</p><p class="b">' + esc(D[i]) + "</p></div>"; }).join("") + "</div>";
    h += '<details class="card more"><summary>' + esc(T("more")) + '</summary><ul class="meals">' + items.map(function (i) {
      return '<li><span class="mealt">' + esc(T("meals")[i]) + "</span><span>" + esc(full(i)) + "</span></li>"; }).join("") + "</ul></details>";
    // most important now
    var FS = T("focusS")[st], FL = T("focus")[st];
    h += '<h2 class="cap">' + esc(T("focusT")) + '</h2><div class="focusList">' + FS.map(function (f, i) {
      return '<details class="card focusPh"><summary>' + ph(FOCUS_IMG[st][i], f[0], "round") + '<span class="grow"><span class="b">' + esc(f[0]) + '</span><span class="small muted">' + esc(f[1]) + '</span></span></summary><p class="small">' + esc(FL[i][1]) + "</p></details>"; }).join("") + "</div>";
    // avoid: photo tiles with a red cross
    if (st !== "bf") {
      h += '<h2 class="cap redcap">' + esc(T("avoidT")) + '</h2><div class="avoidGrid">' + T("avoidS").map(function (x, i) {
        return '<div class="avoidTile">' + ph(AVOID_IMG[i], x) + '<span class="nox" aria-hidden="true"></span><p>' + esc(x) + "</p></div>"; }).join("") + "</div>";
      h += '<details class="card more danger"><summary>' + esc(T("more")) + '</summary><ul class="plainlist">' + T("avoid").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>";
    }
    return h + '<p class="muted small">' + esc(T("photoNote")) + " " + esc(T("draft")) + "</p></div>";
  }
  function dietRowHtml() { return '<a class="card row" href="#diet">' + icon("heart", 24, "ic teal") + '<div class="grow"><p class="b">' + esc(T("dietRow")) + '</p><p class="muted small">' + esc(T("stageLbl")[stage()]) + '</p></div><span class="chev" aria-hidden="true">›</span></a>'; }

  // ---------- taps ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-grow]"); if (!b) return;
    var a = b.getAttribute("data-grow"), s = S();
    if (a === "veg") { s.veg = !s.veg; X.save(); X.render(); }
    if (a === "ivfUse") {
      var f = b.closest("form") || document, tr = f.querySelector("[name=ivfpDate]"), dy = f.querySelector("[name=ivfpDay]");
      if (!tr || !tr.value) return;
      var edd = ivfEdd(tr.value, dy.value), di = f.querySelector("input[name=date]"), rd = f.querySelector("input[name=dateType][value=edd]");
      if (di) di.value = edd; if (rd) rd.checked = true;
      s.ivf = { transfer: tr.value, day: dy.value }; var out = document.getElementById("ivfOut"); if (out) out.textContent = T("ivfDue", { d: X.fmt(X.parseDate(edd)) });
    }
  });

  return { T: T, ivfEdd: ivfEdd, ivfFields: ivfFields, ivfProfile: ivfProfile, sizeCard: sizeCard, dietRow: dietRowHtml,
    views: { diet: diet, size: sizeChart } };
};
