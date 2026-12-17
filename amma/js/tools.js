// Week-by-week tools: quickening, kick counter, contraction timer, danger sign checker, reminders.
// Each tool appears only in the weeks it is useful. Everything works offline and is saved on the phone.
// Rules follow the Sri Lanka Family Health Bureau maternal care package (clinic and PHM visit weeks,
// TT doses, iron at night and calcium in the morning). The reviewing doctor should check them.
window.AmmaTools = function (X) {
  "use strict";
  var DAY = 86400000, MIN = 60000;
  var S = function () { return X.state(); };
  function tt(k, o) { var L = window.TOOLS_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  var esc = X.esc, icon = X.icon;
  function now() { return Date.now(); }
  function mmss(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function telBtn(num, label, cls) { return num ? '<a class="btn ' + (cls || "ghost") + '" href="tel:' + esc(String(num).replace(/[^\d+]/g, "")) + '">' + icon("phone", 20) + " " + label + "</a>" : ""; }
  function callButtons() {
    var s = S();
    return '<a class="btn red" href="tel:1990">' + icon("phone", 20) + " " + tt("d1990") + "</a>" +
      telBtn(s.familyPhone, tt("dFamily")) + telBtn(s.midwifePhone, tt("dMidwife")) +
      (!s.familyPhone || !s.midwifePhone ? '<a class="small linkish" href="#profile">' + tt("dAddNums") + "</a>" : "");
  }

  // ---------- quickening ----------
  function qWindow() { var f = S().firstBaby; return f === "no" ? { from: 13, late: 22 } : { from: 15, late: 24 }; }
  function quickCard(week) {
    var s = S(), w = qWindow();
    if (s.quickening) return '<div class="card ok row">' + icon("heart", 22, "ic") + '<p class="b">' + esc(tt("qDone", { d: X.fmt(X.parseDate(s.quickening)) })) + "</p></div>";
    if (week < w.from) return "";
    var h = '<section class="card toolcard quick"><div class="row"><span class="toolic rose">' + icon("heart", 24) + '</span><h2 class="b">' + tt("qTitle") + "</h2></div>";
    if (!s.firstBaby) h += '<p class="b" style="margin-top:12px">' + tt("qFirst") + '</p><div class="row2"><button class="btn ghost" data-tool="first" data-v="yes">' + tt("yes") + '</button><button class="btn ghost" data-tool="first" data-v="no">' + tt("no") + "</button></div>";
    h += "<p>" + tt("qBody1") + "</p><p>" + tt("qBody2") + "</p>";
    if (week >= w.late) h += '<p class="hint small">' + tt("qLate") + "</p>";
    h += '<button class="btn primary" data-tool="felt">' + icon("heart", 20) + " " + tt("qFelt") + "</button>" +
      '<details class="mini"><summary>' + tt("qOther") + '</summary><div class="row2"><input type="date" id="qDate" max="' + X.dkey(new Date()) + '"><button class="btn ghost" data-tool="feltOn">' + tt("qSave") + "</button></div></details>";
    return h + "</section>";
  }

  // ---------- kick counter ----------
  var KICK_WINDOW = 2 * 60 * MIN;
  function kickOpen(week) { return !!S().quickening || week >= 24; }
  function kickHome() {
    return '<a class="card row toolcard" href="#kicks"><span class="toolic rose">' + icon("heart", 24) + '</span><div class="grow"><p class="b">' + tt("kHome") + '</p><p class="muted small">' + tt("kHomeSub") + '</p></div><span aria-hidden="true">›</span></a>';
  }
  function kickFinish(low) {
    var s = S(), k = s.kickSession; if (!k) return;
    s.kickLog = (s.kickLog || []).concat([{ s: k.s, e: now(), n: k.n, low: !!low }]).slice(-60);
    s.kickSession = null; s.kickResult = { n: k.n, m: Math.max(1, Math.round((now() - k.s) / MIN)), low: !!low }; X.save();
  }
  function kickCheck() { var k = S().kickSession; if (k && k.n < 10 && now() - k.s >= KICK_WINDOW) { kickFinish(true); return true; } return false; }
  function kicks() {
    kickCheck();
    var s = S(), k = s.kickSession, r = s.kickResult, p = X.preg();
    var h = X.header(tt("kTitle"), "home") + '<div class="pad stack"><p class="muted">' + tt("kWhy") + "</p>";
    if (k) {
      h += '<div class="center stack"><p class="count">' + k.n + '</p><p class="muted">' + tt("kOf") + '</p><p class="timer">' + tt("kTime") + ' <span data-tick="kick">' + mmss(now() - k.s) + "</span> / 2:00:00</p>" +
        '<button class="btn primary bigbtn" data-tool="kick">' + icon("heart", 26) + " " + tt("kMoved") + '</button><button class="btn ghost" data-tool="kickStop">' + tt("kStop") + "</button></div>";
    } else {
      if (r) h += r.low ? '<section class="card red"><h2>' + tt("kLow") + "</h2>" + callButtons() + "</section>" : '<section class="card ok"><p class="b">' + tt("kGood", { n: r.n, m: r.m }) + "</p></section>";
      h += '<button class="btn primary bigbtn" data-tool="kickStart">' + tt("kStart") + "</button>";
    }
    h += '<section class="card amber"><p class="b">' + tt("kAlways") + "</p></section>";
    if (p && p.week >= 34) h += '<p class="muted small">' + tt("kChart") + "</p>";
    var log = (s.kickLog || []).slice(-10).reverse();
    if (log.length) h += '<section class="card"><h2 class="cap">' + tt("kHistory") + '</h2><ul class="plain">' + log.map(function (x) {
      var d = new Date(x.s); return "<li><span>" + X.fmt(d) + " " + d.toTimeString().slice(0, 5) + "</span><span>" + x.n + " · " + tt("kMins", { m: Math.max(1, Math.round((x.e - x.s) / MIN)) }) + (x.low ? ' <b class="redtext">' + tt("kLowTag") + "</b>" : "") + "</span></li>";
    }).join("") + "</ul></section>";
    return h + "</div>";
  }

  // ---------- contraction timer ----------
  function ctrHome() {
    return '<a class="card row toolcard" href="#contractions"><span class="toolic violet">' + icon("clock", 24) + '</span><div class="grow"><p class="b">' + tt("cHome") + '</p><p class="muted small">' + tt("cHomeSub") + '</p></div><span aria-hidden="true">›</span></a>';
  }
  function ctrAdvice() {
    var list = (S().ctr || []).filter(function (c) { return c.e; }), t0 = now() - 60 * MIN;
    var hour = list.filter(function (c) { return c.s >= t0; });
    var p = X.preg(), wk = p ? p.week : 40;
    if (hour.length >= 2) {
      var ints = [], durs = hour.map(function (c) { return c.e - c.s; });
      for (var i = 1; i < hour.length; i++) ints.push(hour[i].s - hour[i - 1].s);
      var avgD = durs.reduce(function (a, b) { return a + b; }, 0) / durs.length;
      var regular5 = ints.length >= 5 && ints.every(function (x) { return x <= 5.5 * MIN; }) && hour[hour.length - 1].s - hour[0].s >= 45 * MIN;
      if (regular5 && avgD >= 45000) return ["red", tt("cGo")];
      if (wk < 37 && hour.length >= 4) return ["red", tt("cEarly")];
      var last3 = ints.slice(-3);
      if (last3.length >= 2 && last3.every(function (x) { return x <= 10 * MIN; })) return ["amber", tt("cSoon")];
    }
    return null;
  }
  function contractions() {
    var s = S(), list = s.ctr || [], open = list.length && !list[list.length - 1].e ? list[list.length - 1] : null;
    var h = X.header(tt("cTitle"), "home") + '<div class="pad stack"><ol class="steps"><li>' + tt("cStep1") + "</li><li>" + tt("cStep2") + "</li><li>" + tt("cStep3") + "</li></ol>";
    var adv = ctrAdvice();
    if (adv) h += '<section class="card ' + adv[0] + '"><h2>' + adv[1] + "</h2>" + (adv[0] === "red" ? callButtons() : "") + "</section>";
    if (open) h += '<p class="timer center">' + tt("cNow") + ' <b data-tick="ctr">' + mmss(now() - open.s) + '</b></p><p class="redtext center" data-forgot ' + (now() - open.s > 150000 ? "" : "hidden") + ">" + tt("cForgot") + "</p>" +
      '<button class="btn bigbtn stopbtn" data-tool="ctrStop">' + tt("cStopBtn") + "</button>";
    else h += '<button class="btn primary bigbtn" data-tool="ctrStart">' + tt("cStart") + "</button>";
    var done = list.filter(function (c) { return c.e; }).slice(-8);
    if (done.length) {
      h += '<section class="card"><h2 class="cap">' + tt("cLast") + '</h2><ul class="plain">' + done.slice().reverse().map(function (c) {
        var i = list.indexOf(c), prev = i > 0 ? list[i - 1] : null;
        return "<li><span>" + new Date(c.s).toTimeString().slice(0, 5) + "</span><span>" + tt("cLasts", { s: mmss(c.e - c.s) }) + (prev ? " · " + tt("cApart", { m: mmss(c.s - prev.s) }) : "") + "</span></li>";
      }).join("") + '</ul><div class="row2"><button class="btn ghost" data-tool="ctrUndo">' + tt("cUndo") + '</button><button class="btn ghost" data-tool="ctrClear">' + tt("cClear") + "</button></div></section>";
    }
    return h + '<section class="card red"><p class="b">' + tt("cAlways") + "</p></section></div>";
  }

  // ---------- danger sign checker ----------
  var picked = {};
  function symptoms() {
    var L = S().lang, Sy = (window.I18N.SYMPTOMS[L] || X.C.symptoms);
    function btns(kind) { return Sy[kind].map(function (x, i) { var id = kind + i; return '<button type="button" class="sign ' + kind + '" data-sign="' + id + '" aria-pressed="' + !!picked[id] + '"><span class="tick">' + icon("check", 18) + "</span>" + esc(x) + "</button>"; }).join(""); }
    return X.header(tt("dTitle"), "home") + '<div class="pad stack"><p class="b">' + tt("dHow") + "</p>" +
      '<div class="signs">' + btns("red") + btns("amber") + '</div><div id="dResult" aria-live="polite">' + dResult() + "</div>" +
      '<details class="card ok"><summary>' + tt("dNormal") + "</summary><ul>" + Sy.green.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>" +
      '<p class="muted small">' + tt("dNote") + " " + X.t("awareness") + "</p></div>";
  }
  function dResult() {
    var red = Object.keys(picked).some(function (k) { return picked[k] && k.indexOf("red") === 0; });
    var amber = Object.keys(picked).some(function (k) { return picked[k] && k.indexOf("amber") === 0; });
    if (red) return '<section class="card red"><h2>' + icon("warn", 22) + " " + tt("dRed") + "</h2><p>" + tt("dRedSub") + "</p>" + callButtons() + "</section>";
    if (amber) return '<section class="card amber"><h2>' + tt("dAmber") + "</h2><p>" + tt("dAmberSub") + "</p>" + telBtn(S().midwifePhone, tt("dMidwife")) + "</section>";
    return '<p class="muted center">' + tt("dNone") + "</p>";
  }

  // ---------- reminders ----------
  // Visit weeks: FHB maternal care package (low-risk mothers).
  var PREG = [
    ["booking", "rBooking", 6, 8], ["c12", "rClinic", 12, 14], ["tt1", "rTT1", 12, 14], ["c18", "rClinic", 18, 20], ["tt2", "rTT2", 18, 20, "first"],
    ["c22", "rClinic", 22, 24], ["c26", "rClinic", 26, 28], ["c32", "rClinic", 32, 34], ["c36", "rClinic", 36, 36], ["kick", "rKick", 36, 36],
    ["c38", "rClinic", 38, 38], ["c40", "rClinic", 40, 40], ["p6", "rPhm", 6, 12], ["p22", "rPhm", 22, 24], ["p36", "rPhm", 36, 38]
  ];
  var POST = [["pp1", "rPhmPost", 0, 5], ["pp2", "rPhmPost", 5, 10], ["pp3", "rPhmPost", 14, 21], ["pp4", "rPhmPost", 42, 49]]; // days after birth
  function schedule() {
    var s = S(), out = [];
    if (s.stage === "pregnant") {
      var p = X.preg(); if (!p) return out; var l = p.edd.getTime() - 280 * DAY;
      PREG.forEach(function (r) {
        if (r[4] === "first" && s.firstBaby === "no") return;
        out.push({ id: r[0], k: r[1], from: new Date(l + r[2] * 7 * DAY), to: new Date(l + (r[3] * 7 + 6) * DAY), when: r[2] === r[3] ? tt("rWeek", { a: r[2] }) : tt("rWeeks", { a: r[2], b: r[3] }) });
      });
    } else if (s.stage === "postpartum" && s.babyDob) {
      var b = X.parseDate(s.babyDob).getTime();
      POST.forEach(function (r) { out.push({ id: r[0], k: r[1], from: new Date(b + r[2] * DAY), to: new Date(b + r[3] * DAY), when: "" }); });
    }
    out.forEach(function (x) { if (!x.when) x.when = X.fmt(x.from).replace(/^\w+, /, "") + " – " + X.fmt(x.to).replace(/^\w+, /, ""); });
    return out.sort(function (a, b) { return a.from - b.from; });
  }
  function upcoming() { var t = X.today(), d = S().done || {}; return schedule().filter(function (x) { return x.to >= t && !d[x.id]; }); }
  function tablets() {
    var s = S(), p = X.preg();
    if (s.stage === "planning") return ["f"];
    if (s.stage === "pregnant") return p && p.week >= 12 ? ["f", "c", "i"] : ["f"];
    if (s.stage === "postpartum") { var b = X.parseDate(s.babyDob); return !b || X.today() - b < 182 * DAY ? ["f", "c", "i"] : []; }
    return [];
  }
  var TAB = { f: "rFolic", c: "rCalcium", i: "rIron" };
  function takenToday() { var s = S(), k = X.dkey(new Date()); if (!s.tabs || s.tabs.d !== k) s.tabs = { d: k }; return s.tabs; }
  function tabList() {
    var tk = takenToday(), list = tablets(); if (!list.length) return "";
    return '<div class="checks">' + list.map(function (x) { return '<button type="button" class="checkrow" data-tool="tab" data-v="' + x + '" aria-pressed="' + !!tk[x] + '"><span class="tick">' + icon("check", 18) + "</span>" + tt(TAB[x]) + "</button>"; }).join("") + "</div>" +
      (list.length > 1 ? '<p class="muted small">' + tt("rApart") + "</p>" : "");
  }
  function todayCard() {
    var tl = tabList(), up = upcoming().slice(0, 2);
    if (!tl && !up.length) return "";
    return '<section class="card toolcard"><div class="row between"><h2 class="b">' + tt("rHome") + '</h2><a class="small" href="#reminders">' + tt("rAll") + " ›</a></div>" + tl +
      (up.length ? '<p class="cap" style="margin-top:14px">' + tt("rNext") + "</p>" + up.map(function (x) { return '<p class="nextrow">' + icon("cal", 18) + " <span><b>" + tt(x.k) + '</b> <span class="muted">' + x.when + "</span></span></p>"; }).join("") : "") + "</section>";
  }
  // calendar links: the phone's own calendar then reminds her with no data
  function ymd(d) { return X.dkey(d).replace(/-/g, ""); }
  function gcal(text, start, end, extra) { return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(text) + "&dates=" + start + "/" + end + (extra || ""); }
  function tabEnd() { var s = S(), p = X.preg(); var e = p ? new Date(p.edd.getTime() + 182 * DAY) : new Date(X.today().getTime() + 182 * DAY); if (s.stage === "postpartum" && s.babyDob) e = new Date(X.parseDate(s.babyDob).getTime() + 182 * DAY); return ymd(e); }
  function ics() {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Amma//EN"], d0 = ymd(X.today()), stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    function ev(id, sum, start, end, rule, trig) { lines.push("BEGIN:VEVENT", "UID:amma-" + id + "@amma", "DTSTAMP:" + stamp, "SUMMARY:" + sum, start, end); if (rule) lines.push(rule); lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + sum, "TRIGGER:" + trig, "END:VALARM", "END:VEVENT"); }
    var tl = tablets();
    if (tl.indexOf("c") >= 0 || tl.indexOf("f") >= 0) ev("am", "Amma: " + tl.filter(function (x) { return x !== "i"; }).map(function (x) { return tt(TAB[x]); }).join(", "), "DTSTART:" + d0 + "T080000", "DTEND:" + d0 + "T081000", "RRULE:FREQ=DAILY;UNTIL=" + tabEnd(), "PT0M");
    if (tl.indexOf("i") >= 0) ev("pm", "Amma: " + tt("rIron"), "DTSTART:" + d0 + "T200000", "DTEND:" + d0 + "T201000", "RRULE:FREQ=DAILY;UNTIL=" + tabEnd(), "PT0M");
    upcoming().forEach(function (x) { ev(x.id, "Amma: " + tt(x.k), "DTSTART;VALUE=DATE:" + ymd(x.from), "DTEND;VALUE=DATE:" + ymd(new Date(x.from.getTime() + DAY)), "", "-PT15H"); });
    lines.push("END:VCALENDAR");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  }
  function reminders() {
    var s = S(), d = s.done || {}, tl = tablets(), t = X.today(), d0 = ymd(t), rec = "&recur=" + encodeURIComponent("RRULE:FREQ=DAILY;UNTIL=" + tabEnd());
    var h = X.header(tt("rTitle"), "home") + '<div class="pad stack">';
    if (tl.length) h += '<section class="card"><h2 class="b">' + tt("rTablets") + "</h2>" + tabList() + (s.stage === "pregnant" ? '<p class="muted small">' + tt("rAfter") + "</p>" : "") + "</section>";
    var all = schedule();
    if (all.length) h += '<section class="card"><ul class="plain rem">' + all.map(function (x) {
      var past = x.to < t, dn = !!d[x.id];
      return '<li class="' + (dn ? "done" : past ? "past" : "") + '"><span><b>' + tt(x.k) + '</b><br><span class="muted small">' + x.when + (x.id.indexOf("tt") === 0 ? " · " + tt("rTTnote") : "") + "</span></span>" +
        '<span class="remact">' + (!dn && !past ? '<a class="round sm" aria-label="' + tt("rCal") + '" target="_blank" rel="noopener" href="' + esc(gcal("Amma: " + tt(x.k), ymd(x.from), ymd(new Date(x.from.getTime() + DAY)))) + '">' + icon("cal", 18) + "</a>" : "") +
        '<button type="button" class="checkbtn" data-tool="done" data-v="' + x.id + '" aria-pressed="' + dn + '" aria-label="' + tt("rMark") + '">' + icon("check", 18) + "</button></span></li>";
    }).join("") + '</ul><p class="muted small">' + tt("rUseClinic") + "</p></section>";
    if (tl.length || all.length) {
      h += '<section class="card"><h2 class="b">' + tt("rCal") + '</h2><p class="muted small">' + tt("rCalSub") + "</p><div class=\"stack\" style=\"margin-top:10px\">";
      var am = tl.filter(function (x) { return x !== "i"; });
      if (am.length) h += '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(gcal("Amma: " + am.map(function (x) { return tt(TAB[x]); }).join(", "), d0 + "T080000", d0 + "T081000", rec)) + '">' + icon("bell", 20) + " " + tt("rCalTabs") + " · 8:00</a>";
      if (tl.indexOf("i") >= 0) h += '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(gcal("Amma: " + tt("rIron"), d0 + "T200000", d0 + "T201000", rec)) + '">' + icon("bell", 20) + " " + tt("rCalTabs") + " · 20:00</a>";
      h += '<a class="btn ghost" download="amma-reminders.ics" href="' + ics() + '">' + icon("cal", 20) + " " + tt("rIcs") + "</a></div></section>";
    }
    return h + "</div>";
  }

  // ---------- which tools show in which weeks ----------
  function homeCards(p) {
    var s = S(), h = "";
    if (s.stage === "pregnant" && p) {
      if (p.week >= 36) h += ctrHome();
      if (p.week >= 28 && kickOpen(p.week)) h += kickHome();
      if (!s.quickening && p.week < 28) h += quickCard(p.week);
    }
    return h + todayCard();
  }
  function weekCards(w) {
    var s = S(), h = "";
    if (s.stage !== "pregnant") return "";
    if (w >= 13 && w <= 26) h += quickCard(Math.max(w, qWindow().from));
    if (w >= 28) h += kickHome();
    if (w >= 36) h += ctrHome();
    return h;
  }
  function profileFields() {
    var s = S();
    return '<label class="field">' + tt("pFamily") + '<input name="familyPhone" type="tel" inputmode="tel" value="' + esc(s.familyPhone || "") + '"></label>' +
      '<label class="field">' + tt("pMidwife") + '<input name="midwifePhone" type="tel" inputmode="tel" value="' + esc(s.midwifePhone || "") + '"></label>' +
      (s.stage === "pregnant" ? '<label class="field">' + tt("pQuick") + '<input type="date" name="quickening" value="' + esc(s.quickening || "") + '"></label>' : "");
  }

  // ---------- actions ----------
  function act(a, v) {
    var s = S();
    if (a === "first") s.firstBaby = v;
    if (a === "felt") s.quickening = X.dkey(new Date());
    if (a === "feltOn") { var q = document.getElementById("qDate"); if (!q || !q.value) return; s.quickening = q.value; }
    if (a === "kickStart") { s.kickSession = { s: now(), n: 0 }; s.kickResult = null; }
    if (a === "kick") { if (kickCheck()) return X.save(), X.render(); s.kickSession.n++; if (s.kickSession.n >= 10) return kickFinish(false), X.render(); if (navigator.vibrate) navigator.vibrate(30); }
    if (a === "kickStop") { var k = s.kickSession; if (k && k.n) kickFinish(false); else s.kickSession = null; }
    if (a === "ctrStart") { s.ctr = (s.ctr || []).filter(function (c) { return now() - c.s < 12 * 60 * MIN; }).concat([{ s: now() }]).slice(-60); }
    if (a === "ctrStop") { var c = (s.ctr || [])[s.ctr.length - 1]; if (c && !c.e) c.e = now(); }
    if (a === "ctrUndo") (s.ctr || []).pop();
    if (a === "ctrClear") s.ctr = [];
    if (a === "tab") { var tk = takenToday(); tk[v] = !tk[v]; }
    if (a === "done") { s.done = s.done || {}; s.done[v] = !s.done[v]; }
    X.save(); X.render();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-tool]");
    if (b) { act(b.getAttribute("data-tool"), b.getAttribute("data-v")); return; }
    var sg = e.target.closest && e.target.closest("[data-sign]");
    if (sg) { var id = sg.getAttribute("data-sign"); picked[id] = !picked[id]; sg.setAttribute("aria-pressed", String(!!picked[id])); var r = document.getElementById("dResult"); if (r) r.innerHTML = dResult(); }
  });
  // live timers (only touch the screen when a timer is showing)
  setInterval(function () {
    var s = S(), k = document.querySelector("[data-tick=kick]"), c = document.querySelector("[data-tick=ctr]");
    if (k && s.kickSession) { if (kickCheck()) return X.render(); k.textContent = mmss(now() - s.kickSession.s); }
    var open = (s.ctr || [])[(s.ctr || []).length - 1];
    if (c && open && !open.e) { c.textContent = mmss(now() - open.s); var f = document.querySelector("[data-forgot]"); if (f) f.hidden = now() - open.s <= 150000; }
  }, 1000);

  return { views: { kicks: kicks, contractions: contractions, symptoms: symptoms, reminders: reminders }, homeCards: homeCards, weekCards: weekCards, profileFields: profileFields, resetPicked: function () { picked = {}; } };
};
