// Week-by-week tools: quickening, kick counter, contraction timer, danger sign checker, reminders.
// Each tool appears only in the weeks it is useful. Everything works offline and is saved on the phone.
// Rules follow the Sri Lanka Family Health Bureau maternal care package (clinic and PHM visit weeks,
// TT doses, iron at night and calcium in the morning). The reviewing doctor should check them.
window.AmmaTools = function (X) {
  "use strict";
  var DAY = 86400000, MIN = 60000;
  var S = function () { return X.state(); };
  function tt(k, o) { var L = window.TOOLS_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  function bt(k, o) { var L = window.BABY_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; if (typeof v === "string") for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  function bg(k, o) { var L = window.BAG_TEXT, v = (L[S().lang] || L.en)[k]; if (v == null) v = L.en[k]; if (typeof v === "string") for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  var esc = X.esc, icon = X.icon;
  function now() { return Date.now(); }
  // Husband / family mode: her own trackers (kick counter, quickening, tablets, feeding log) are left out.
  function mom() { var r = S().role; return !r || r === "mother"; }
  function pt(k, o) { return window.MACARE_PARTNER.t(S().lang, k, o); }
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
    if (s.quickening) return '<div class="card ok row">' + icon("heart", 22, "ic") + '<div><p class="b">' + esc(tt("qDone", { d: X.fmt(X.parseDate(s.quickening)) })) + "</p>" + (window.MACARE_CARD ? '<p class="small">' + esc(window.MACARE_CARD.T("wbQuick")) + "</p>" : "") + "</div></div>";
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
  function kickOpen(week) { return mom() && (!!S().quickening || week >= 24); }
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
  var picked = {}, who = "me";
  function signLists() {
    var L = S().lang;
    if (S().stage === "postpartum") return who === "baby" ? bt("babySigns") : bt("momSigns");
    return window.I18N.SYMPTOMS[L] || X.C.symptoms;
  }
  function symptoms() {
    var Sy = signLists(), pp = S().stage === "postpartum";
    function btns(kind) { return Sy[kind].map(function (x, i) { var id = kind + i; return '<button type="button" class="sign ' + kind + '" data-sign="' + id + '" aria-pressed="' + !!picked[id] + '"><span class="tick">' + icon("check", 18) + "</span>" + esc(x) + "</button>"; }).join(""); }
    return X.header(tt("dTitle"), "home") + '<div class="pad stack">' +
      (pp ? '<div class="langs two" role="group"><button type="button" class="langbtn" data-tool="who" data-v="me" aria-pressed="' + (who === "me") + '">' + bt("dMe") + '</button><button type="button" class="langbtn" data-tool="who" data-v="baby" aria-pressed="' + (who === "baby") + '">' + bt("dBaby") + "</button></div>" : "") +
      '<p class="b">' + (mom() ? tt("dHow") : pt("dPartner")) + "</p>" +
      '<section class="sgroup red"><p class="sgh">' + icon("warn", 18) + " " + tt("dRed") + '</p><div class="signs">' + btns("red") + '</div></section><section class="sgroup amber"><p class="sgh">' + icon("warn", 18) + " " + tt("dAmber") + '</p><div class="signs">' + btns("amber") + "</div></section>" + '<div id="dResult" aria-live="polite">' + dResult() + "</div>" +
      '<details class="card ok"><summary>' + tt("dNormal") + "</summary><ul>" + Sy.green.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>" +
      '<p class="muted small">' + tt("dNote") + " " + X.t("awareness") + "</p></div>";
  }
  function dResult() {
    var red = Object.keys(picked).some(function (k) { return picked[k] && k.indexOf("red") === 0; });
    var amber = Object.keys(picked).some(function (k) { return picked[k] && k.indexOf("amber") === 0; });
    if (red) return '<section class="card red"><h2>' + icon("warn", 22) + " " + tt("dRed") + "</h2><p>" + (S().stage === "postpartum" && who === "baby" ? bt("babyRedSub") : tt("dRedSub")) + "</p>" + callButtons() + "</section>";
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
  // After birth: PHM visits (FHB: two in the first 10 days, one at 11–28 days, one around 42 days),
  // the 6-week check, and the Sri Lanka EPI vaccine schedule from the CHDR. Days after birth / months of age.
  var POST = [["pp1", "rPhmPost", 1, 5], ["pp2", "rPhmPost", 6, 10], ["pp3", "rPhmPost", 11, 28], ["pp4", "rPhmPost", 42, 49], ["six", "r6wk", 42, 56]];
  var VAX = [["v0", "b", 0, "BCG"], ["v2", "m2", 2, "Pentavalent 1, OPV 1, fIPV 1"], ["v4", "m4", 4, "Pentavalent 2, OPV 2"], ["v6", "m6", 6, "Pentavalent 3, OPV 3, fIPV 2"],
    ["v9", "m9", 9, "MMR 1"], ["v12", "m12", 12, "Live JE"], ["v18", "m18", 18, "DTP, OPV 4"], ["v36", "y3", 36, "MMR 2"], ["v60", "y5", 60, "DT, OPV 5"]];
  function addMonths(d, m) { var x = new Date(d.getTime()); x.setMonth(x.getMonth() + m); return x; }
  function schedule() {
    var s = S(), out = [];
    if (s.stage === "pregnant") {
      var p = X.preg(); if (!p) return out; var l = p.edd.getTime() - 280 * DAY;
      PREG.forEach(function (r) {
        if (r[4] === "first" && s.firstBaby === "no") return;
        out.push({ id: r[0], k: r[1], from: new Date(l + r[2] * 7 * DAY), to: new Date(l + (r[3] * 7 + 6) * DAY), when: r[2] === r[3] ? tt("rWeek", { a: r[2] }) : tt("rWeeks", { a: r[2], b: r[3] }) });
      });
      // hospital bag: pack at 32–34 weeks, or two weeks before an earlier admission date
      var ad = admitDate(), bagFrom = new Date(l + 32 * 7 * DAY);
      if (ad && ad - 14 * DAY < bagFrom) bagFrom = new Date(ad.getTime() - 14 * DAY);
      out.push({ id: "bag", label: bg("rBag"), from: bagFrom, to: new Date(bagFrom.getTime() + 20 * DAY) });
      if (ad) out.push({ id: "admit" + X.dkey(ad), label: bg("rAdmit"), from: ad, to: ad, when: X.fmt(ad) });
      // card checklist (js/card.js): dental, classes, extra tests, mood checks; each says where it is on the card
      if (window.MACARE_CARD) window.MACARE_CARD.extra().forEach(function (c) {
        out.push({ id: c.id, label: c.label, from: new Date(l + c.from * 7 * DAY), to: new Date(l + (c.to * 7 + 6) * DAY), when: (c.from === c.to ? tt("rWeek", { a: c.from }) : tt("rWeeks", { a: c.from, b: c.to })) + " · " + c.note });
      });
    } else if (s.stage === "postpartum" && s.babyDob) {
      var bd = X.parseDate(s.babyDob), b = bd.getTime();
      POST.forEach(function (r) { out.push({ id: r[0], label: r[1] === "r6wk" ? bt("r6wk") : tt(r[1]), from: new Date(b + r[2] * DAY), to: new Date(b + r[3] * DAY), when: "" }); });
      VAX.forEach(function (r) { var f = addMonths(bd, r[2]); out.push({ id: r[0], label: bt("rVax", { v: r[3] }), from: f, to: new Date(f.getTime() + 13 * DAY), when: bt("ages")[r[1]] + " · " + X.fmt(f).replace(/^\w+, /, ""), vax: true }); });
    }
    out.forEach(function (x) { if (!x.label) x.label = tt(x.k); if (!x.when) x.when = X.fmt(x.from).replace(/^\w+, /, "") + " – " + X.fmt(x.to).replace(/^\w+, /, ""); });
    return out.sort(function (a, b) { return a.from - b.from; });
  }
  function upcoming() { var t = X.today(), d = S().done || {}; return schedule().filter(function (x) { return x.to >= t && !d[x.id]; }); }
  function tablets() {
    var s = S(), p = X.preg();
    if (!mom()) return [];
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
      (up.length ? '<p class="cap" style="margin-top:14px">' + tt("rNext") + "</p>" + up.map(function (x) { return '<p class="nextrow">' + icon("cal", 18) + " <span><b>" + x.label + '</b> <span class="muted">' + x.when + "</span></span></p>"; }).join("") : "") + "</section>";
  }
  // calendar links: the phone's own calendar then reminds her with no data
  function ymd(d) { return X.dkey(d).replace(/-/g, ""); }
  function gcal(text, start, end, extra) { return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(text) + "&dates=" + start + "/" + end + (extra || ""); }
  function tabEnd() { var s = S(), p = X.preg(); var e = p ? new Date(p.edd.getTime() + 182 * DAY) : new Date(X.today().getTime() + 182 * DAY); if (s.stage === "postpartum" && s.babyDob) e = new Date(X.parseDate(s.babyDob).getTime() + 182 * DAY); return ymd(e); }
  function ics() {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MaCare//EN"], d0 = ymd(X.today()), stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    function ev(id, sum, start, end, rule, trig) { lines.push("BEGIN:VEVENT", "UID:amma-" + id + "@amma", "DTSTAMP:" + stamp, "SUMMARY:" + sum, start, end); if (rule) lines.push(rule); lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + sum, "TRIGGER:" + trig, "END:VALARM", "END:VEVENT"); }
    var tl = tablets();
    if (tl.indexOf("c") >= 0 || tl.indexOf("f") >= 0) ev("am", "MaCare: " + tl.filter(function (x) { return x !== "i"; }).map(function (x) { return tt(TAB[x]); }).join(", "), "DTSTART:" + d0 + "T080000", "DTEND:" + d0 + "T081000", "RRULE:FREQ=DAILY;UNTIL=" + tabEnd(), "PT0M");
    if (tl.indexOf("i") >= 0) ev("pm", "MaCare: " + tt("rIron"), "DTSTART:" + d0 + "T200000", "DTEND:" + d0 + "T201000", "RRULE:FREQ=DAILY;UNTIL=" + tabEnd(), "PT0M");
    upcoming().forEach(function (x) { ev(x.id, "MaCare: " + x.label, "DTSTART;VALUE=DATE:" + ymd(x.from), "DTEND;VALUE=DATE:" + ymd(new Date(x.from.getTime() + DAY)), "", "-PT15H"); });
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
      return '<li class="' + (dn ? "done" : past ? "past" : "") + '"><span><b>' + x.label + '</b><br><span class="muted small">' + x.when + (x.id.indexOf("tt") === 0 ? " · " + tt("rTTnote") : "") + (x.id === "v0" ? " · " + bt("vaxNote") : "") + "</span></span>" +
        '<span class="remact">' + (!dn && !past ? '<a class="round sm" aria-label="' + tt("rCal") + '" target="_blank" rel="noopener" href="' + esc(gcal("MaCare: " + x.label, ymd(x.from), ymd(new Date(x.from.getTime() + DAY)))) + '">' + icon("cal", 18) + "</a>" : "") +
        '<button type="button" class="checkbtn" data-tool="done" data-v="' + x.id + '" aria-pressed="' + dn + '" aria-label="' + tt("rMark") + '">' + icon("check", 18) + "</button></span></li>";
    }).join("") + '</ul><p class="muted small">' + tt("rUseClinic") + "</p></section>";
    if (tl.length || all.length) {
      h += '<section class="card"><h2 class="b">' + tt("rCal") + '</h2><p class="muted small">' + tt("rCalSub") + "</p><div class=\"stack\" style=\"margin-top:10px\">";
      var am = tl.filter(function (x) { return x !== "i"; });
      if (am.length) h += '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(gcal("MaCare: " + am.map(function (x) { return tt(TAB[x]); }).join(", "), d0 + "T080000", d0 + "T081000", rec)) + '">' + icon("bell", 20) + " " + tt("rCalTabs") + " · 8:00</a>";
      if (tl.indexOf("i") >= 0) h += '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(gcal("MaCare: " + tt("rIron"), d0 + "T200000", d0 + "T201000", rec)) + '">' + icon("bell", 20) + " " + tt("rCalTabs") + " · 20:00</a>";
      h += '<a class="btn ghost" download="amma-reminders.ics" href="' + ics() + '">' + icon("cal", 20) + " " + tt("rIcs") + "</a></div></section>";
    }
    return h + "</div>";
  }

  // ---------- baby is born ----------
  function bornCard() {
    return '<section class="card toolcard"><div class="row"><span class="toolic">' + icon("baby", 24) + '</span><div><h2 class="b">' + bt("bornQ") + '</h2><p class="muted small">' + bt("bornSub") + "</p></div></div>" +
      '<details class="mini"><summary>' + bt("bornBtn") + '</summary><label class="field" style="margin-top:8px">' + bt("bornDate") + '<input type="date" id="bornDate" max="' + X.dkey(new Date()) + '" value="' + X.dkey(new Date()) + '"></label>' + sexPick("bornSex") +
      '<button class="btn primary" style="margin-top:10px" data-tool="born">' + bt("bornSave") + "</button></details></section>";
  }
  function sexPick(name) {
    var cur = S().babySex || "";
    return '<p class="b" style="margin-top:10px">' + bt("sexQ") + '</p><div class="sexpick">' + [["girl", bt("girl")], ["boy", bt("boy")], ["", bt("sexNone")]].map(function (o) {
      return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (cur === o[0] ? " checked" : "") + ">" + o[1] + "</label>"; }).join("") + '</div><p class="muted small" style="margin-top:6px">' + bt("sexNote") + "</p>";
  }
  function babyAgeDays() { var b = X.parseDate(S().babyDob); return b ? Math.floor((X.today() - b) / DAY) : null; }

  // ---------- feeding log ----------
  function ago(ms) { var m = Math.max(0, Math.round(ms / MIN)); return m >= 60 ? bt("fH", { h: Math.floor(m / 60), m: m % 60 }) : bt("fM", { m: m }); }
  function feedSummary() {
    var f = S().feeds || [], last = f[f.length - 1], k = X.dkey(new Date());
    var n = f.filter(function (x) { return X.dkey(new Date(x.t)) === k; }).length;
    if (!last) return '<p class="muted">' + bt("fNone") + "</p>";
    var side = last.side === "L" ? bt("fLeftW") : bt("fRightW"), other = last.side === "L" ? bt("fRightW") : bt("fLeftW");
    var long = now() - last.t > 3 * 60 * MIN && (babyAgeDays() || 0) < 28;
    return '<p class="b">' + bt("fLast", { t: ago(now() - last.t), side: side }) + '</p><p class="muted small">' + bt("fNext", { side: other }) + " · " + bt("fToday", { n: n }) + "</p>" +
      (long ? '<p class="hint small">' + bt("fLong") + "</p>" : "");
  }
  function feedButtons() { return '<div class="row2"><button class="btn feedbtn" data-tool="feed" data-v="L">' + bt("fLeft") + '</button><button class="btn feedbtn" data-tool="feed" data-v="R">' + bt("fRight") + "</button></div>"; }
  function feedCard() {
    return '<section class="card toolcard"><div class="row between"><h2 class="b">' + bt("fHome") + '</h2><a class="small" href="#feeds">' + bt("fTitle") + " ›</a></div>" + feedSummary() + feedButtons() + "</section>";
  }
  function feeds() {
    var f = (S().feeds || []).slice(-20).reverse();
    return X.header(bt("fTitle"), "home") + '<div class="pad stack"><section class="card">' + feedSummary() + feedButtons() + "</section>" +
      '<p class="muted small">' + bt("fNote") + "</p>" +
      (f.length ? '<section class="card"><ul class="plain">' + f.map(function (x) { var d = new Date(x.t); return "<li><span>" + X.fmt(d).replace(/^\w+, /, "").replace(/ \d{4}$/, "") + " " + d.toTimeString().slice(0, 5) + "</span><span>" + (x.side === "L" ? bt("fLeft") : bt("fRight")) + "</span></li>"; }).join("") +
        '</ul><button class="btn ghost" style="margin-top:10px" data-tool="feedUndo">' + bt("fUndo") + "</button></section>" : "") + "</div>";
  }

  // ---------- family planning ----------
  function fpCard() { return '<a class="card row toolcard" href="#fp"><span class="toolic violet">' + icon("cal", 24) + '</span><div class="grow"><p class="b">' + bt("fpHome") + '</p><p class="muted small">' + bt("fpHomeSub") + '</p></div><span aria-hidden="true">›</span></a>'; }
  function fp() {
    return X.header(bt("fpTitle"), "home") + '<div class="pad stack"><section class="card"><ul class="fplist">' + bt("fp").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>" +
      '<a class="btn ghost" href="#reminders">' + bt("r6wk") + "</a></div>";
  }

  // ---------- weekly milestone tip ----------
  function msCard() {
    var d = babyAgeDays(); if (d == null || d < 0) return ""; var w = Math.floor(d / 7);
    var tip = bt("ms").filter(function (r) { return w >= r[0] && w <= r[1]; })[0]; if (!tip) return "";
    return '<section class="card toolcard ms"><div class="row"><span class="toolic rose">' + icon("baby", 24) + '</span><div><p class="cap" style="margin:0">' + bt("msTitle") + '</p></div></div><p>' + esc(tip[2]) + "</p></section>";
  }

  // ---------- Track and Care tabs ----------
  // Track: only the tools that are open in her weeks now (same week rules as Home).
  function track() {
    var s = S(), p = X.preg(), out = [];
    if (s.stage === "pregnant" && p) {
      if (p.week >= 36) out.push(focusRow("#contractions", "clock", "violet", tt("cHome"), tt("cHomeSub")));
      if (kickOpen(p.week)) out.push(focusRow("#kicks", "heart", "rose", tt("kHome"), tt("kHomeSub")));
      if (mom() && p.week >= qWindow().from && (p.week < 28 || s.quickening)) out.push(focusRow("#quick", "heart", "rose", s.quickening ? tt("qaQuick") : tt("qShort"), s.quickening ? X.fmt(X.parseDate(s.quickening)) : tt("qShortSub")));
      if (p.week >= 28 || admitDate()) out.push(focusRow("#bag", "check", "", bg("title"), (admitDate() ? bg("admitOn", { d: X.fmt(admitDate()) }) + " · " : "") + bagCount()));
      else if (p.week >= 12) out.push(focusRow("#bag", "cal", "violet", bg("admitAdd"), bg("admitAddSub")));
      if (p.week >= 34) out.push(focusRow("#born", "baby", "", tt("qaBorn"), ""));
    }
    if (s.stage === "postpartum" && mom()) {
      out.push('<div class="focus"><a class="focusmain" href="#feeds"><span class="toolic rose">' + icon("baby", 22) + '</span><span class="grow">' + feedLine() + '</span><span class="chev" aria-hidden="true">›</span></a>' + feedButtons() + "</div>");
    }
    var today = todayStrip();
    return X.appbar() + X.header(tt("navTrack")) + '<div class="pad stack"><p class="muted">' + tt("trackSub") + "</p>" + out.join("") + today +
      (!out.length && !today ? '<div class="card dim">' + tt("trackNone") + "</div>" : "") + "</div>";
  }
  function careRow(href, ic, cls, title, sub) { return '<a class="card row carerow" href="' + href + '"><span class="toolic ' + cls + '">' + icon(ic, 22) + '</span><span class="grow"><span class="b block">' + title + '</span>' + (sub ? '<span class="muted small block">' + sub + "</span>" : "") + '</span><span class="chev" aria-hidden="true">›</span></a>'; }
  function care() {
    var s = S(), p = X.preg(), h = X.appbar() + X.header(tt("navCare")) + '<div class="pad stack"><p class="muted">' + tt("careSub") + "</p>";
    h += careRow("#symptoms", "warn", "red", tt("qaDanger"), "");
    h += careRow("#reminders", "bell", "", tt("qaRem"), "");
    var CD = window.MACARE_CARD;
    if (CD && s.stage === "pregnant") { h += careRow("#plan", "home", "", CD.T("planT"), esc((s.plan && s.plan.hosp) || CD.T("planSub"))); h += careRow("#card", "book", "", CD.T("hubT"), CD.T("exSub")); }
    if (mom()) { if (s.stage === "pregnant" || s.stage === "postpartum") h += careRow("#link", "heart", "rose", pt("careLinkMom"), pt("careLinkMomSub")); }
    else h += careRow("#link", "heart", "rose", s.linkCode ? (s.herName ? X.esc(pt("linked", { n: s.herName })) : pt("linkedNoName")) : pt("linkT"), s.linkCode || "");
    if (!mom() && s.stage === "postpartum") h += careRow("#pphelp", "baby", "", pt("ppT"), pt("ppSub"));
    if (s.stage === "pregnant" && p && p.week >= 34) h += careRow("#born", "baby", "rose", tt("qaBorn"), "");
    if (s.stage === "postpartum") h += careRow("#fp", "cal", "violet", tt("qaFP"), "");
    h += '<h2 class="cap" style="margin-top:8px">' + tt("setLbl") + "</h2>";
    h += careRow("#profile", "baby", "", X.t("profile"), "");
    h += careRow("#feedback", "heart", "rose", X.t("fbTitle"), "");
    h += careRow("#privacy", "lock", "violet", X.t("pvLink"), "");
    return h + '<p class="verline">MaCare ' + X.esc(((window.AMMA_CONFIG || {}).version) || "") + "</p></div>";
  }
  // ---------- admission date and hospital bag ----------
  var prevBag = null;
  function admitDate() { var s = S(); return s.stage === "pregnant" && s.admitDate ? X.parseDate(s.admitDate) : null; }
  function admitLine(dl) { return dl === 0 ? bg("admitToday") : dl === 1 ? bg("admitTom") : dl < 0 ? bg("admitPast") : bg("admitIn", { n: dl }); }
  function bagItems() { return bg("groups").reduce(function (a, g) { return a.concat(g[1]); }, []); }
  function bagCount() { var b = S().bag || {}, all = bagItems(); return bg("packed", { a: all.filter(function (x) { return b[x[0]]; }).length, b: all.length }); }
  function bag() {
    var s = S(), ad = admitDate(), b = s.bag || {}, dl = ad ? Math.round((ad - X.today()) / DAY) : null;
    var h = X.header(bg("title"), "track") + '<div class="pad stack">';
    h += '<section class="card"><h2 class="b">' + bg("admitT") + "</h2>" + (ad ? '<p class="admitbig">' + X.fmt(ad) + '</p><p class="muted">' + admitLine(dl) + "</p>" : '<p class="muted small">' + bg("admitHelp") + "</p>") +
      '<div class="row2" style="margin-top:10px"><input type="date" id="admitIn" value="' + esc(s.admitDate || "") + '"><button class="btn primary" data-tool="admitSave">' + bg("admitSave") + "</button></div>" +
      (ad && dl >= 0 ? '<a class="btn ghost" style="margin-top:10px" target="_blank" rel="noopener" href="' + esc(gcal("MaCare: " + bg("rAdmit"), ymd(ad), ymd(new Date(ad.getTime() + DAY)))) + '">' + icon("bell", 20) + " " + bg("cal") + "</a>" : "") +
      (ad ? '<button class="small linkish" style="margin-top:6px" data-tool="admitClear">' + bg("admitClear") + "</button>" : "") + "</section>";
    h += '<a class="card danger" href="#symptoms"><p class="small">' + bg("goNow") + "</p></a>";
    if (window.MACARE_CARD) h += window.MACARE_CARD.bagCard();
    var all = bagItems(), pct = Math.round(all.filter(function (x) { return b[x[0]]; }).length / all.length * 100);
    h += '<div class="row between"><h2 class="b">' + bg("title") + '</h2><span class="muted small">' + bagCount() + "</span></div>" +
      '<div class="pbar" aria-hidden="true"><i style="--from:' + (prevBag == null ? 0 : prevBag) + "%;width:" + pct + '%"></i></div>';
    prevBag = pct;
    bg("groups").forEach(function (g) {
      h += '<section class="card"><h3 class="cap">' + esc(g[0]) + '</h3><div class="checks">' + g[1].map(function (x) {
        return '<button type="button" class="checkrow" data-tool="bagItem" data-v="' + x[0] + '" aria-pressed="' + !!b[x[0]] + '"><span class="tick">' + icon("check", 18) + "</span>" + esc(x[1]) + "</button>";
      }).join("") + "</div></section>";
    });
    return h + '<p class="muted small">' + bg("draft") + '</p><button class="btn ghost" data-tool="bagClear">' + bg("clear") + "</button></div>";
  }
  // ---------- compact home ----------
  function focusRow(href, ic, cls, title, sub, extra) {
    return '<div class="focus"><a class="focusmain" href="' + href + '"><span class="toolic ' + cls + '">' + icon(ic, 22) + '</span><span class="grow"><span class="b block">' + title + '</span>' + (sub ? '<span class="muted small block">' + sub + "</span>" : "") + '</span><span class="chev" aria-hidden="true">›</span></a>' + (extra || "") + "</div>";
  }
  // The one or two things that matter most this week.
  function homeFocus(p) {
    var s = S(), out = [];
    if (!mom()) {
      var ad2 = admitDate(), dl2 = ad2 ? Math.round((ad2 - X.today()) / DAY) : null;
      if (s.stage === "pregnant" && dl2 != null && dl2 >= 0 && dl2 <= 7) out.push(focusRow("#bag", "cal", "violet", admitLine(dl2), bagCount()));
      if (s.stage === "pregnant" && p && p.week >= 0 && p.week <= 42) { var pw = window.MACARE_PARTNER.week(S().lang, p.week); if (pw) out.push(focusRow("#week/" + Math.max(4, p.week), "heart", "rose", pt("forYou"), esc(pw.help.split(". ")[0].replace(/\.?$/, ".")))); }
      if (s.stage === "postpartum") out.push(focusRow("#pphelp", "baby", "rose", pt("ppT"), pt("ppSub")));
      return out.slice(0, 1).join("");
    }
    if (s.stage === "pregnant" && p) {
      var ad = admitDate(), dl = ad ? Math.round((ad - X.today()) / DAY) : null;
      if (dl != null && dl >= 0 && dl <= 7) out.push(focusRow("#bag", "cal", "violet", admitLine(dl), bagCount()));
      if (!ad && p.week >= 12 && p.week <= 17) out.push(focusRow("#bag", "cal", "violet", bg("admitAdd"), bg("admitAddSub")));
      if (p.week >= 36) out.push(focusRow("#contractions", "clock", "violet", tt("cHome"), tt("cHomeSub")));
      if (p.week >= 28 && kickOpen(p.week)) out.push(focusRow("#kicks", "heart", "rose", tt("kHome"), tt("kHomeSub")));
      if (!s.quickening && p.week >= qWindow().from && p.week < 28) out.push(focusRow("#quick", "heart", "rose", tt("qShort"), tt("qShortSub")));
    }
    if (s.stage === "postpartum") {
      var d = babyAgeDays();
      if (d != null && d < 183) out.push('<div class="focus"><a class="focusmain" href="#feeds"><span class="toolic rose">' + icon("baby", 22) + '</span><span class="grow">' + feedLine() + '</span><span class="chev" aria-hidden="true">›</span></a>' + feedButtons() + "</div>");
      if (d != null && d >= 21 && d <= 84) out.push(focusRow("#fp", "cal", "violet", bt("fpHome"), bt("fpHomeSub")));
    }
    return out.slice(0, 1).join(""); // only the single most important thing; the rest are in the shortcuts
  }
  function feedLine() {
    var f = S().feeds || [], last = f[f.length - 1], k = X.dkey(new Date());
    var n = f.filter(function (x) { return X.dkey(new Date(x.t)) === k; }).length;
    if (!last) return '<span class="b block">' + bt("fHome") + '</span><span class="muted small block">' + bt("fNone") + "</span>";
    var long = now() - last.t > 3 * 60 * MIN && (babyAgeDays() || 0) < 28;
    return '<span class="b block">' + bt("fLast", { t: ago(now() - last.t), side: last.side === "L" ? bt("fLeftW") : bt("fRightW") }) + '</span><span class="small block ' + (long ? "redtext" : "muted") + '">' + (long ? bt("fLong") : bt("fToday", { n: n })) + "</span>";
  }
  function qa(href, ic, label, cls) { return '<a class="qa ' + (cls || "") + '" href="' + href + '"><span class="qaic">' + icon(ic, 22) + '</span><span class="qal">' + label + "</span></a>"; }
  function quickActions(p) {
    var s = S(), L = [];
    L.push(qa("#symptoms", "warn", tt("qaDanger"), "danger"));
    if (!mom()) {
      if (s.stage === "pregnant" && p) {
        L.push(qa("#week/" + Math.max(4, Math.min(42, p.week)), "clock", tt("qaWeek")));
        if (p.week >= 36) L.push(qa("#contractions", "clock", tt("qaCtr")));
        if (p.week >= 34) L.push(qa("#born", "baby", tt("qaBorn")));
        if (p.week >= 28) L.push(qa("#bag", "check", bg("qa")));
        L.push(qa("#learn/scans", "scan", tt("qaScans")));
      } else if (s.stage === "postpartum") L.push(qa("#pphelp", "heart", pt("ppT").split(":")[0]), qa("#learn/postpartum", "book", tt("qaBaby")), qa("#fp", "cal", tt("qaFP")));
      if (!s.linkCode) L.push(qa("#link", "heart", pt("linkT")));
      L.push(qa("#reminders", "bell", tt("qaRem")));
      return '<nav class="qagrid" aria-label="' + tt("tools") + '">' + L.slice(0, 6).join("") + "</nav>";
    }
    if (s.stage === "pregnant") {
      if (p) L.push(qa("#week/" + Math.max(4, Math.min(42, p.week)), "clock", tt("qaWeek")));
      if (p && p.week >= 34) L.push(qa("#born", "baby", tt("qaBorn")));
      if (p && p.week >= 36) L.push(qa("#contractions", "clock", tt("qaCtr")));
      if (p && kickOpen(p.week)) L.push(qa("#kicks", "heart", tt("qaKicks")));
      if (p && p.week >= 32) L.push(qa("#bag", "check", bg("qa")));
      if (p && !s.quickening && p.week >= 13 && p.week < 28) L.push(qa("#quick", "heart", tt("qaQuick")));
      L.push(qa("#learn/scans", "scan", tt("qaScans")), qa("#learn/tablets", "pill", tt("qaTabs")), qa("#learn/exercises", "run", tt("qaEx")));
    } else if (s.stage === "postpartum") {
      L.push(qa("#feeds", "baby", tt("qaFeed")), qa("#learn/postpartum", "book", tt("qaBaby")), qa("#fp", "cal", tt("qaFP")), qa("#learn/exercises", "run", tt("qaEx")));
    } else {
      L.push(qa("#learn/prepregnancy", "book", tt("qaPrep")), qa("#learn/tablets", "pill", tt("qaTabs")), qa("#learn/exercises", "run", tt("qaEx")));
    }
    L.push(qa("#reminders", "bell", tt("qaRem")));
    return '<nav class="qagrid" aria-label="' + tt("tools") + '">' + L.slice(0, 6).join("") + "</nav>";
  }
  var SHORT = { f: "sF", c: "sC", i: "sI" };
  function todayStrip() {
    var tk = takenToday(), list = tablets(), up = upcoming()[0], s = S();
    var cd = X.parseDate(s.clinicDate);
    var nextTxt = "";
    if (cd && cd >= X.today() && (!up || cd <= up.to)) nextTxt = X.t("nextClinic") + " · " + X.fmt(cd).replace(/ \d{4}$/, "");
    else if (up) nextTxt = up.label + " · " + up.when;
    if (!list.length && !nextTxt) return "";
    return '<section class="today"><div class="row between"><h2 class="cap" style="margin:0">' + tt("rHome") + '</h2><a class="small" href="#reminders">' + tt("rAll") + " ›</a></div>" +
      (list.length ? '<div class="pills">' + list.map(function (x) { return '<button type="button" class="tpill" data-tool="tab" data-v="' + x + '" aria-pressed="' + !!tk[x] + '">' + icon("check", 16) + " " + tt(SHORT[x]) + "</button>"; }).join("") + "</div>" : "") +
      (nextTxt ? '<a class="nextline" href="#reminders">' + icon("cal", 16) + ' <span class="b">' + tt("nextL") + ':</span> <span class="ell">' + esc(nextTxt) + "</span></a>" : "") + "</section>";
  }
  function msText() { var d = babyAgeDays(); if (d == null || d < 0) return ""; var w = Math.floor(d / 7), tip = bt("ms").filter(function (r) { return w >= r[0] && w <= r[1]; })[0]; return tip ? tip[2] : ""; }
  function born() { return X.header(bt("bornQ"), "home") + '<div class="pad stack"><p class="muted">' + bt("bornSub") + '</p><label class="field">' + bt("bornDate") + '<input type="date" id="bornDate" max="' + X.dkey(new Date()) + '" value="' + X.dkey(new Date()) + '"></label>' + sexPick("bornSex") + '<button class="btn primary" data-tool="born">' + bt("bornBtn") + "</button></div>"; }
  function quick() { var p = X.preg(); return X.header(tt("qTitle"), "home") + '<div class="pad stack">' + quickCard(p ? Math.max(p.week, qWindow().from) : 20) + "</div>"; }

  // ---------- which tools show in which weeks ----------
  function homeCards(p) {
    var s = S(), h = "";
    if (s.stage === "pregnant" && p) {
      if (p.week >= 36) h += ctrHome();
      if (p.week >= 28 && kickOpen(p.week)) h += kickHome();
      if (mom() && !s.quickening && p.week < 28) h += quickCard(p.week);
      if (p.week >= 34) h += bornCard();
    }
    if (s.stage === "postpartum") {
      var d = babyAgeDays();
      if (mom() && d != null && d < 183) h += feedCard();
      h += msCard();
      if (d != null && d >= 21 && d <= 84) h += fpCard();
    }
    return h + todayCard();
  }
  function weekCards(w) {
    var s = S(), h = "";
    if (s.stage !== "pregnant") return "";
    if (mom() && !s.quickening && w >= 13 && w <= 26) h += focusRow("#quick", "heart", "rose", tt("qShort"), tt("qShortSub"));
    if (mom() && w >= 28) h += focusRow("#kicks", "heart", "rose", tt("kHome"), tt("kHomeSub"));
    if (w >= 36) h += focusRow("#contractions", "clock", "violet", tt("cHome"), tt("cHomeSub"));
    return h;
  }
  function profileFields() {
    var s = S();
    return '<div class="field">' + sexPick("babySex") + "</div>" +'<label class="field">' + tt("pFamily") + '<input name="familyPhone" type="tel" inputmode="tel" value="' + esc(s.familyPhone || "") + '"></label>' +
      '<label class="field">' + tt("pMidwife") + '<input name="midwifePhone" type="tel" inputmode="tel" value="' + esc(s.midwifePhone || "") + '"></label>' +
      (s.stage === "pregnant" ? '<label class="field">' + bg("admitT") + '<input type="date" name="admitDate" value="' + esc(s.admitDate || "") + '"></label>' : "") +
      (s.stage === "pregnant" && mom() ? '<label class="field">' + tt("pQuick") + '<input type="date" name="quickening" value="' + esc(s.quickening || "") + '"></label>' : "");
  }

  // ---------- actions ----------
  function act(a, v) {
    var s = S();
    if (a === "first") s.firstBaby = v;
    if (a === "felt") { s.quickening = X.dkey(new Date()); if (location.hash === "#quick") location.hash = "#home"; }
    if (a === "feltOn") { var q = document.getElementById("qDate"); if (!q || !q.value) return; s.quickening = q.value; if (location.hash === "#quick") location.hash = "#home"; }
    if (a === "kickStart") { s.kickSession = { s: now(), n: 0 }; s.kickResult = null; }
    if (a === "kick") { if (kickCheck()) return X.save(), X.render(); s.kickSession.n++; if (s.kickSession.n >= 10) return kickFinish(false), X.render(); if (navigator.vibrate) navigator.vibrate(30); }
    if (a === "kickStop") { var k = s.kickSession; if (k && k.n) kickFinish(false); else s.kickSession = null; }
    if (a === "ctrStart") { s.ctr = (s.ctr || []).filter(function (c) { return now() - c.s < 12 * 60 * MIN; }).concat([{ s: now() }]).slice(-60); }
    if (a === "ctrStop") { var c = (s.ctr || [])[s.ctr.length - 1]; if (c && !c.e) c.e = now(); }
    if (a === "ctrUndo") (s.ctr || []).pop();
    if (a === "ctrClear") s.ctr = [];
    if (a === "born") { var bd = document.getElementById("bornDate"); s.stage = "postpartum"; s.babyDob = (bd && bd.value) || X.dkey(new Date()); var sx = document.querySelector("input[name=bornSex]:checked"); s.babySex = sx ? sx.value : (s.babySex || ""); X.save(); location.hash = "#home"; return X.render(); }
    if (a === "feed") { s.feeds = (s.feeds || []).concat([{ t: now(), side: v }]).slice(-300); }
    if (a === "feedUndo") (s.feeds || []).pop();
    if (a === "who") { who = v; picked = {}; }
    if (a === "tab") { var tk = takenToday(); tk[v] = !tk[v]; }
    if (a === "bagItem") { s.bag = s.bag || {}; s.bag[v] = !s.bag[v]; }
    if (a === "bagClear") s.bag = {};
    if (a === "admitSave") { var ai = document.getElementById("admitIn"); s.admitDate = ai && ai.value ? ai.value : ""; }
    if (a === "admitClear") s.admitDate = "";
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

  return { views: { kicks: kicks, contractions: contractions, symptoms: symptoms, reminders: reminders, feeds: feeds, fp: fp, bag: bag, born: born, quick: quick, track: track, care: care }, tt: tt, homeCards: homeCards, homeFocus: homeFocus, quickActions: quickActions, todayStrip: todayStrip, msText: msText, weekCards: weekCards, profileFields: profileFields, resetPicked: function () { picked = {}; } };
};
