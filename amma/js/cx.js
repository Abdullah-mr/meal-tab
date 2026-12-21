// Illustrated complication guides (Guide > Complications explained > one page each).
// Layout idea: big title, short "what is it", numbered early-sign tiles with drawings,
// a red "go to hospital now" strip, "who is at higher risk" chips and "what helps".
// Drawings are tiny inline SVGs (objects and shapes only: no faces or people, Mohamed's rule),
// so the whole feature adds no images and works offline. Text lives in js/cx_text.js.
window.AmmaCX = function (X) {
  "use strict";
  var esc = X.esc;

  // 48x48 two-tone drawings: lines use the tile's ink colour, ".fl" parts get its soft fill.
  var I = {
    bp: '<rect class="fl" x="4" y="9" width="25" height="30" rx="5"/><rect x="8.5" y="13" width="16" height="11" rx="2"/><path d="M12 17h9M12 20.5h6"/><circle cx="16.5" cy="31.5" r="3"/><path d="M29 30c6 0 5 6 10 6"/><rect class="fl" x="37" y="28" width="8" height="14" rx="3"/>',
    bolt: '<path class="fl" d="M27 4 12 26h10l-4 18 18-24H26z"/><path d="M6 12l4 3M4 22h5M42 9l-4 3M44 19h-5"/>',
    vision: '<circle class="fl" cx="14" cy="27" r="8"/><circle class="fl" cx="34" cy="27" r="8"/><path d="M22 26c1-2 3-2 4 0M6 25l-3-6M42 25l3-6M10 27h4M30 26h5"/><path d="M36 5l1.6 3.4L41 10l-3.4 1.6L36 15l-1.6-3.4L31 10l3.4-1.6z"/><path d="M13 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
    ring: '<circle class="fl" cx="24" cy="29" r="12"/><circle cx="24" cy="29" r="7"/><path class="fl" d="M19.5 17 24 9l4.5 8z"/><path d="M5 20l5 3M43 20l-5 3M6 40l5-3M42 40l-5-3"/>',
    pain: '<circle class="fl" cx="24" cy="24" r="10"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M10 38l4-4"/><path d="M18.5 25l3-4 3 5 3-5 2 3"/>',
    nausea: '<path d="M5 12c4-4 8 4 12 0s8 4 12 0 8 4 12 0M5 21c4-4 8 4 12 0s8 4 12 0 8 4 12 0"/><path class="fl" d="M24 27c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11z"/>',
    lungs: '<path d="M24 5v15M24 19c-2 2-4 3-6 3M24 19c2 2 4 3 6 3"/><path class="fl" d="M17 13c-6 1-11 10-11 20 0 5 3 8 7 7 4-1 7-3 7-8V15c0-1-1-2-3-2zM31 13c6 1 11 10 11 20 0 5-3 8-7 7-4-1-7-3-7-8V15c0-1 1-2 3-2z"/>',
    jar: '<rect class="fl" x="12" y="5" width="24" height="8" rx="2"/><path d="M15 13v25a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V13"/><path class="fl" d="M16.5 25h15v13a2.5 2.5 0 0 1-2.5 2.5H19a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M20 31h8"/>',
    move: '<circle class="fl" cx="24" cy="24" r="8"/><path d="M13 16a12 12 0 0 0 0 16M35 16a12 12 0 0 1 0 16M7 11a19 19 0 0 0 0 26M41 11a19 19 0 0 1 0 26"/>',
    moveless: '<circle class="fl" cx="19" cy="25" r="8"/><path d="M8 17a12 12 0 0 0 0 16"/><path d="M38 9v24M31 26l7 7 7-7"/>',
    drop: '<path class="fl" d="M24 5C16 16 11 23 11 30a13 13 0 0 0 26 0c0-7-5-14-13-25z"/><path d="M18 31a6 6 0 0 0 6 6"/>',
    drops: '<path class="fl" d="M14 6c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12zM34 6c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12zM24 24c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/>',
    pad: '<rect class="fl" x="12" y="4" width="24" height="40" rx="12"/><path d="M24 14c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/><path d="M8 18h4M8 30h4M36 18h4M36 30h4"/>',
    clots: '<circle class="fl" cx="18" cy="19" r="9"/><circle class="fl" cx="31" cy="31" r="10"/><circle cx="14" cy="37" r="4"/><circle cx="36" cy="11" r="3"/>',
    dizzy: '<circle class="fl" cx="24" cy="24" r="20"/><path d="M24 24a3 3 0 1 1 3-3 6 6 0 1 1-6-6 9 9 0 1 1-9 9 12 12 0 1 1 12 12"/>',
    heart: '<path class="fl" d="M24 41S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z"/><path d="M9 24h8l3-6 4 11 3-5h12"/>',
    thermo: '<path class="fl" d="M18 8a5 5 0 0 1 10 0v19a9 9 0 1 1-10 0z"/><circle cx="23" cy="34" r="3.5"/><path d="M23 30V15M34 10h7M34 16h5M34 22h7"/>',
    glass: '<path class="fl" d="M11 8h26l-3.5 34h-19z"/><path d="M12.5 19h23"/><path d="M24 25c-2.5 3-3.5 4.5-3.5 6a3.5 3.5 0 0 0 7 0c0-1.5-1-3-3.5-6z"/>',
    battery: '<rect class="fl" x="4" y="14" width="35" height="20" rx="4"/><path d="M43 21v6"/><rect x="8" y="18" width="7" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
    pale: '<path d="M24 5C16 16 11 23 11 30a13 13 0 0 0 26 0c0-7-5-14-13-25z" stroke-dasharray="4 3.5"/><path class="fl" d="M24 22c-3 4-5 7-5 9a5 5 0 0 0 10 0c0-2-2-5-5-9z"/>',
    ice: '<path class="fl" d="M9 16l15-8 15 8v17l-15 8-15-8z"/><path d="M9 16l15 8 15-8M24 24v17M15 22l4 2"/>',
    scale: '<rect class="fl" x="5" y="8" width="38" height="34" rx="8"/><path d="M14 21a13 13 0 0 1 20 0M24 23l4-6"/>',
    target: '<circle class="fl" cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2.5" fill="currentColor"/><path d="M24 2v6M24 40v6M2 24h6M40 24h6"/>',
    cramp: '<rect class="fl" x="4" y="12" width="40" height="24" rx="12"/><path d="M8 27l5-7 5 10 5-12 5 11 5-8 4 5 3-2"/>',
    squeeze: '<circle class="fl" cx="24" cy="24" r="9"/><path d="M3 24h9M8 20l4 4-4 4M45 24h-9M40 20l-4 4 4 4M24 3v9M20 8l4 4 4-4M24 45v-9M20 40l4-4 4 4"/>',
    spine: '<rect class="fl" x="17" y="3" width="14" height="8" rx="3"/><rect class="fl" x="17" y="14" width="14" height="8" rx="3"/><rect class="fl" x="17" y="25" width="14" height="8" rx="3"/><rect class="fl" x="17" y="36" width="14" height="9" rx="3"/><path d="M6 25l5 3-5 3M42 25l-5 3 5 3"/>',
    down: '<path class="fl" d="M15 5h18v17h9L24 43 6 22h9z"/>',
    clock: '<circle class="fl" cx="24" cy="25" r="18"/><path d="M24 14v11l7 5M18 3h12"/>',
    cloud: '<path class="fl" d="M14 30a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13z"/><path d="M16 36l-2 6M24 36l-2 6M32 36l-2 6"/>',
    heartoff: '<path class="fl" d="M24 41S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z"/><path d="M24 15l-4 8 6 5-4 9"/>',
    moon: '<path class="fl" d="M37 31A15 15 0 1 1 19 9a12 12 0 0 0 18 22z"/><path d="M33 6h7l-7 7h7"/>',
    knot: '<path class="fl" d="M6 24c0-9 12-9 18 0s18 9 18 0-12-9-18 0-18 9-18 0z"/>',
    home: '<path class="fl" d="M6 22 24 7l18 15v19H6z"/><path d="M19 41V29h10v12"/>',
    phone: '<rect class="fl" x="13" y="4" width="22" height="40" rx="5"/><path d="M21 9h6M21 38h6"/>',
    hosp: '<path class="fl" d="M8 14h32v28H8z"/><path d="M18 4h12v10H18zM24 21v12M18 27h12M4 42h40"/>',
    pill: '<g transform="rotate(-35 24 24)"><rect class="fl" x="5" y="17" width="38" height="14" rx="7"/><path d="M24 17v14"/></g>',
    leaf: '<path class="fl" d="M8 40C8 18 20 8 42 6c0 22-12 34-34 34z"/><path d="M8 40 30 18M20 28h7M26 22v-6"/>',
    bowl: '<path class="fl" d="M5 22h38a19 19 0 0 1-38 0z"/><path d="M16 15c0-3 3-3 3-7M24 15c0-3 3-3 3-7M32 15c0-3 3-3 3-7M18 41h12"/>',
    cal: '<rect class="fl" x="6" y="10" width="36" height="32" rx="5"/><path d="M6 19h36M16 5v9M32 5v9M14 27h4M22 27h4M30 27h4M14 34h4M22 34h4"/>',
    one: '<circle class="fl" cx="24" cy="24" r="18"/><path d="M19 17l6-4v22M18 35h13"/>',
    two: '<circle class="fl" cx="17" cy="24" r="11"/><circle class="fl" cx="31" cy="24" r="11"/>',
    history: '<circle class="fl" cx="24" cy="24" r="16"/><path d="M8 24a16 16 0 1 0 5-11.5"/><path d="M7 7v7h7"/><path d="M24 15v10l6 4"/>',
    cake: '<rect class="fl" x="7" y="24" width="34" height="17" rx="3"/><path d="M7 31c4 3 8-3 12 0s8 3 12 0 7-2 10 0M18 24v-7M30 24v-7"/><path d="M18 9c-2 3 0 4.5 0 4.5s2-1.5 0-4.5zM30 9c-2 3 0 4.5 0 4.5s2-1.5 0-4.5z"/>',
    sugar: '<rect class="fl" x="7" y="12" width="23" height="31" rx="5"/><rect x="11" y="16" width="15" height="9" rx="2"/><path d="M30 22l9-9"/><path d="M40 4c-2.5 3.5-3.5 5-3.5 6.5a3.5 3.5 0 0 0 7 0c0-1.5-1-3-3.5-6.5z"/>',
    tree: '<circle class="fl" cx="24" cy="18" r="14"/><path d="M24 22v20M17 42h14M24 29l-6-5M24 26l6-5"/>',
    iud: '<path class="fl" d="M8 9c5 6 27 6 32 0"/><path d="M24 11v26"/><circle class="fl" cx="24" cy="40" r="4"/>',
    needle: '<path class="fl" d="M29 9l10 10-19 19-10-10z"/><path d="M35 4l9 9M10 38l-6 6M17 23l4 4M22 18l4 4"/>',
    shoe: '<path class="fl" d="M5 31c0-8 2-17 6-21 3 3 8 4 12 4 2 6 8 9 16 11 3 1 4 3 4 5v4H5z"/><path d="M5 38h38"/>',
    amb: '<path class="fl" d="M3 13h25v23H3zM28 19h9l8 9v8H28z"/><circle cx="11" cy="38" r="4"/><circle cx="36" cy="38" r="4"/><path d="M15.5 18v12M9.5 24h12"/>',
    talk: '<path class="fl" d="M5 9h27v19H16l-8 7v-7H5z"/><path d="M36 17h7v17h-3v6l-7-6H20v-3"/>',
    womb: '<path class="fl" d="M8 10c4 0 8 3 10 6h12c2-3 6-6 10-6M18 16c-2 8 0 16 6 18 6-2 8-10 6-18"/><path d="M24 34v10M20 44h8"/>',
    seed: '<path class="fl" d="M24 6c8 6 12 14 12 21a12 12 0 0 1-24 0c0-7 4-15 12-21z"/><path d="M24 18v22M24 28l-5-4M24 34l5-4"/>'
  };
  var TONES = ["t1", "t2", "t3", "t4", "t5"]; // soft theme tints; red is kept for the urgent strip only
  function svg(n, size) { return '<svg class="cxsvg" width="' + (size || 44) + '" height="' + (size || 44) + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || I.target) + "</svg>"; }

  // Order and drawings. Text for each language (same order) is in window.CX_TEXT.
  var LIST = [
    { id: "preeclampsia", ic: "bp", tone: "t1", signs: ["bp", "bolt", "vision", "ring", "pain", "nausea", "lungs", "jar"], urgent: ["bolt", "vision", "pain", "ring", "dizzy", "moveless"], risks: ["one", "history", "bp", "sugar", "two", "cake", "scale"] },
    { id: "anaemia", ic: "pale", tone: "t2", signs: ["battery", "pale", "lungs", "heart", "dizzy", "ice"], urgent: ["lungs", "dizzy", "pain", "heart"], risks: ["cal", "drop", "two", "seed", "bowl", "tree"] },
    { id: "gdm", ic: "sugar", tone: "t3", signs: ["glass", "drops", "battery", "history", "vision", "scale"], urgent: ["sugar", "dizzy", "moveless", "nausea"], risks: ["scale", "history", "cake", "tree", "womb", "sugar"] },
    { id: "earlybleed", ic: "drop", tone: "t4", signs: ["drop", "pain", "target", "dizzy", "clots", "cramp"], urgent: ["pad", "pain", "target", "dizzy"], risks: ["history", "womb", "iud", "needle", "cal", "cake"] },
    { id: "latebleed", ic: "drops", tone: "t5", signs: ["drop", "pain", "squeeze", "moveless", "spine", "dizzy"], urgent: ["drop", "pain", "squeeze", "moveless"], risks: ["womb", "history", "bp", "down", "two", "cal"] },
    { id: "preterm", ic: "clock", tone: "t1", signs: ["squeeze", "spine", "down", "drops", "drop", "cramp"], urgent: ["drops", "clock", "drop", "moveless"], risks: ["history", "two", "womb", "jar", "drop", "cal"] },
    { id: "movements", ic: "move", tone: "t2", signs: ["moveless", "move", "clock", "target"], urgent: ["moveless", "clock", "hosp"], risks: ["scale", "bp", "cal", "history"] },
    { id: "hyperemesis", ic: "nausea", tone: "t3", signs: ["nausea", "glass", "jar", "scale", "dizzy", "battery"], urgent: ["jar", "drop", "glass", "dizzy"], risks: ["history", "two", "tree", "one"] },
    { id: "pph", ic: "pad", tone: "t4", signs: ["pad", "clots", "dizzy", "heart", "thermo", "pain"], urgent: ["pad", "clots", "dizzy", "heart"], risks: ["two", "clock", "womb", "history", "pale", "drop"] },
    { id: "pnd", ic: "cloud", tone: "t5", signs: ["cloud", "heartoff", "moon", "knot", "battery", "home"], urgent: ["target", "talk", "dizzy", "knot"], risks: ["history", "home", "cal", "womb", "hosp"] }
  ];
  var CARE_IC = { preeclampsia: ["hosp", "pill", "pill", "cal"], anaemia: ["pill", "glass", "leaf", "pill", "jar"], gdm: ["cal", "bowl", "shoe", "sugar", "cal"],
    earlybleed: ["pad", "hosp", "needle", "heart"], latebleed: ["womb", "hosp", "home", "drop"], preterm: ["jar", "cal", "hosp"],
    movements: ["move", "phone", "moon", "hosp"], hyperemesis: ["bowl", "leaf", "pill", "hosp"], pph: ["hosp", "drops", "heart", "amb"], pnd: ["talk", "home", "phone", "heart"] };

  function L() { var T = window.CX_TEXT, l = X.lang(); return T[l] || T.en; }
  function txt(id) { var l = L(); return (l.items && l.items[id]) || window.CX_TEXT.en.items[id]; }
  function ui(k) { var v = L()[k]; return v == null ? window.CX_TEXT.en[k] : v; }

  // Grid of all guides (Guide > Complications explained)
  function tile(c, mine) {
    var x = txt(c.id);
    return '<a class="cxtile ' + c.tone + (mine ? " mine" : "") + '" href="#cx/' + c.id + '"><span class="cxi">' + svg(c.ic, 40) + '</span><b>' + esc(x.t) + '</b><span class="small muted">' + esc(x.when) + "</span></a>";
  }
  function tiles(ids) { return '<div class="cxgrid">' + LIST.filter(function (c) { return ids.indexOf(c.id) >= 0; }).map(function (c) { return tile(c, true); }).join("") + "</div>"; }
  // mine = guide ids matching the mother's card risks (js/card.js); they come first
  function list(mine) {
    mine = mine || [];
    var h = '<p class="muted">' + esc(ui("listIntro")) + "</p>";
    if (mine.length) h += '<h2 class="cap">' + esc(window.MACARE_CARD ? window.MACARE_CARD.T("forYou") : "") + '</h2><p class="muted small">' + esc(window.MACARE_CARD ? window.MACARE_CARD.T("forYouSub") : "") + "</p>" + tiles(mine) + '<h2 class="cap" style="margin-top:6px">' + esc(ui("allT")) + "</h2>";
    return h + '<div class="cxgrid">' + LIST.filter(function (c) { return mine.indexOf(c.id) < 0; }).map(function (c) { return tile(c, false); }).join("") + "</div>";
  }

  // One illustrated guide
  function page(id) {
    var c = LIST.filter(function (o) { return o.id === id; })[0] || LIST[0], x = txt(c.id), i = LIST.indexOf(c);
    var h = X.header(esc(ui("title")), "learn/complications") + '<div class="pad stack cx">';
    h += '<section class="cxhero ' + c.tone + '"><span class="cxbig">' + svg(c.ic, 64) + '</span><div class="grow"><p class="cxkick">' + esc(ui("howSpot")) + '</p><h2 class="cxh">' + esc(x.t) + '</h2><p class="cxwhen">' + svg("cal", 16) + esc(x.when) + "</p></div></section>";
    h += '<p class="cxwhat">' + esc(x.what) + "</p>";
    h += '<h3 class="cxband">' + esc(c.id === "pnd" ? ui("signsMind") : ui("signs")) + '</h3><div class="cxsigns">' + x.signs.map(function (s, k) {
      return '<div class="cxs ' + TONES[k % 5] + '"><span class="cxn">' + (k + 1) + '</span><span class="cxi">' + svg(c.signs[k], 44) + '</span><b>' + esc(s[0]) + '</b><p class="small">' + esc(s[1]) + "</p></div>";
    }).join("") + "</div>";
    h += '<section class="cxurgent"><div class="row"><span class="cxwarn">' + X.icon("warn", 26) + '</span><div><h3>' + esc(ui("urgent")) + '</h3><p class="small">' + esc(ui("urgentSub")) + '</p></div></div><div class="cxrow">' +
      x.urgent.map(function (u, k) { return '<div class="cxchip"><span class="cxi">' + svg(c.urgent[k], 34) + "</span><span>" + esc(u) + "</span></div>"; }).join("") + "</div>" +
      '<a class="btn red" href="tel:1990">' + X.icon("phone", 20) + " " + esc(ui("call1990")) + "</a></section>";
    h += '<h3 class="cxband alt">' + esc(ui("risk")) + '</h3><div class="cxrow risks">' + x.risks.map(function (r, k) { return '<div class="cxchip"><span class="cxi">' + svg(c.risks[k], 34) + "</span><span>" + esc(r) + "</span></div>"; }).join("") + "</div>";
    h += '<section class="card cxhelp"><h3 class="cap">' + esc(ui("helps")) + '</h3><ul class="cxlist">' + x.care.map(function (r, k) { return '<li><span class="cxi">' + svg((CARE_IC[c.id] || [])[k] || "heart", 30) + "</span><span>" + esc(r) + "</span></li>"; }).join("") + "</ul>" +
      (c.id === "pnd" ? '<a class="btn primary" href="tel:1926">' + X.icon("phone", 20) + " " + esc(ui("call1926")) + "</a>" : "") + "</section>";
    var prev = LIST[(i + LIST.length - 1) % LIST.length], next = LIST[(i + 1) % LIST.length];
    h += '<div class="cxnav"><a class="card" href="#cx/' + prev.id + '"><span class="small muted">‹ ' + esc(ui("prev")) + "</span><b>" + esc(txt(prev.id).t) + '</b></a><a class="card right" href="#cx/' + next.id + '"><span class="small muted">' + esc(ui("next")) + " ›</span><b>" + esc(txt(next.id).t) + "</b></a></div>";
    return h + '<p class="muted small">' + esc(ui("draft")) + "</p></div>";
  }

  return { list: list, tiles: tiles, page: page, ids: LIST.map(function (c) { return c.id; }) };
};
