(function () {
  "use strict";
  var C = window.CONTENT;
  var KEY = "amma_state_v1";
  var DAY = 86400000;

  // ---------- state ----------
  var defaults = { name: "", stage: "", dateType: "lmp", date: "", babyDob: "", clinicDate: "", clinicPlace: "", premium: false, lang: "en", kicks: [] };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); return Object.assign({}, defaults, s); }
    catch (e) { return Object.assign({}, defaults); }
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  // ---------- labels (UI only; medical content stays in content.js) ----------
  var L = {
    en: { home: "Home", journey: "Journey", learn: "Learn", profile: "Profile", greet: "Good day", week: "Week", toGo: "weeks to go", trimester: ["1st trimester", "2nd trimester", "3rd trimester"], unwell: "Feeling unwell?", unwellSub: "Check your symptoms · Free for everyone", nextClinic: "Next clinic", noClinic: "Add your next clinic date", seeWeek: "See this week →", premium: "Premium" },
    si: { home: "මුල් පිටුව", journey: "ගමන", learn: "ඉගෙනුම", profile: "පැතිකඩ", greet: "සුභ දවසක්", week: "සතිය", toGo: "සති ඉතිරියි", trimester: ["පළමු ත්‍රෛමාසිකය", "දෙවන ත්‍රෛමාසිකය", "තෙවන ත්‍රෛමාසිකය"], unwell: "අසනීප ද?", unwellSub: "රෝග ලක්ෂණ පරීක්ෂා කරන්න · නොමිලේ", nextClinic: "ඊළඟ සායනය", noClinic: "ඊළඟ සායන දිනය එක් කරන්න", seeWeek: "මෙම සතිය බලන්න →", premium: "Premium" }
  };
  function t(k) { return (L[state.lang] || L.en)[k]; }

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function parseDate(s) { if (!s) return null; var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dkey(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fmt(d) { return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function lmp() {
    var d = parseDate(state.date); if (!d) return null;
    return state.dateType === "edd" ? new Date(d.getTime() - 280 * DAY) : d;
  }
  function preg() {
    var l = lmp(); if (!l) return null;
    var days = Math.round((today() - l) / DAY);
    var w = Math.floor(days / 7);
    return { days: days, week: w, dayOfWeek: days % 7, edd: new Date(l.getTime() + 280 * DAY), tri: w < 14 ? 0 : w < 28 ? 1 : 2 };
  }
  function weekInfo(w) {
    for (var i = 0; i < C.weeks.length; i++) if (w >= C.weeks[i].from && w <= C.weeks[i].to) return C.weeks[i];
    return null;
  }
  var ICON = {
    back: '<path d="M15 18l-6-6 6-6"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', scan: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    run: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-3 8M12 13l3 8M8 10h8"/>', pill: '<rect x="7" y="2" width="10" height="20" rx="5"/><path d="M7 12h10"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    baby: '<circle cx="12" cy="8" r="5"/><path d="M5 21a7 7 0 0 1 14 0"/>', phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>'
  };
  function icon(n, size, cls) { return '<svg class="' + (cls || "ic") + '" width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + "</svg>"; }
  function header(title, backTo, extra) {
    return '<header class="bar">' + (backTo ? '<a class="round" href="#' + backTo + '" aria-label="Back">' + icon("back", 20) + "</a>" : "") + "<h1>" + title + "</h1>" + (extra || "") + "</header>";
  }
  function locked(title) {
    return '<a class="card lockcard" href="#premium">' + icon("lock", 22) + '<div><p class="b">' + esc(title) + '</p><p class="muted">Unlock full access for LKR 999 · one time</p></div></a>';
  }

  // ---------- views ----------
  var views = {};

  views.onboarding = function () {
    return '<div class="pad stack">' +
      '<div class="hero"><p class="logo">Amma <span>අම්මා</span></p><p>Your guide from planning a baby to life with your newborn.</p></div>' +
      '<form id="ob" class="stack">' +
      '<label class="field">Your name<input name="name" required autocomplete="given-name" value="' + esc(state.name) + '"></label>' +
      '<fieldset class="field"><legend>Where are you now?</legend>' +
      radio("stage", "planning", "Planning a pregnancy") + radio("stage", "pregnant", "Pregnant") + radio("stage", "postpartum", "I have had my baby") + "</fieldset>" +
      '<div id="pregFields" class="stack" hidden><fieldset class="field"><legend>Which date do you know?</legend>' +
      radio("dateType", "lmp", "First day of my last period") + radio("dateType", "edd", "My due date (EDD)") + "</fieldset>" +
      '<label class="field">Date<input type="date" name="date" value="' + esc(state.date) + '"></label></div>' +
      '<label id="dobField" class="field" hidden>Baby\'s date of birth<input type="date" name="babyDob" value="' + esc(state.babyDob) + '"></label>' +
      '<p id="obmsg" class="redtext" hidden>Please choose where you are now.</p><button class="btn primary" type="submit">Continue</button>' +
      '<p class="muted small">Your details stay on this phone. This app is for awareness and does not replace your clinic.</p>' +
      "</form></div>";
  };
  function radio(name, val, label) {
    var cur = state[name] || (name === "dateType" ? "lmp" : "");
    return '<label class="opt"><input type="radio" name="' + name + '" value="' + val + '"' + (cur === val ? " checked" : "") + "> " + label + "</label>";
  }

  views.home = function () {
    var p = state.stage === "pregnant" ? preg() : null;
    var h = '<div class="pad stack">' +
      '<div class="row between"><div><p class="muted">' + t("greet") + '</p><h1 class="big">' + esc(state.name || "Amma") + '</h1></div>' +
      '<a class="round" href="#profile" aria-label="Profile">' + icon("baby", 20) + "</a></div>";

    if (p && p.week >= 0 && p.week <= 42) {
      var pct = Math.min(100, Math.round(p.days / 280 * 100));
      var toGo = Math.max(0, 40 - p.week);
      h += '<a class="weekcard" href="#week/' + Math.max(4, p.week) + '">' +
        '<div class="row between"><span class="tag">' + t("trimester")[p.tri] + '</span><span class="soft">' + toGo + " " + t("toGo") + "</span></div>" +
        '<p class="wk">' + t("week") + " " + p.week + ' <small>+' + p.dayOfWeek + "d</small></p>" +
        (C.sizes[p.week] ? "<p>Your baby is about the size of " + C.sizes[p.week] + ".</p>" : "<p>Your pregnancy is just beginning.</p>") +
        '<div class="prog"><div style="width:' + pct + '%"></div></div>' +
        '<p class="soft">Due date: ' + fmt(p.edd) + "</p><p class=\"b\">" + t("seeWeek") + "</p></a>";
    } else if (state.stage === "pregnant") {
      h += '<a class="card" href="#profile"><p class="b">Add your dates</p><p class="muted">Enter your last period or due date to see your week.</p></a>';
    } else if (state.stage === "planning") {
      h += '<a class="weekcard" href="#learn/prepregnancy"><span class="tag">PLANNING</span><p class="wk">Getting ready</p><p>8 steps to prepare your body for a healthy pregnancy.</p><p class="b">Start here →</p></a>';
    } else if (state.stage === "postpartum") {
      var dob = parseDate(state.babyDob), age = dob ? Math.floor((today() - dob) / DAY / 7) : null;
      h += '<a class="weekcard" href="#learn/postpartum"><span class="tag">AFTER BIRTH</span><p class="wk">' + (age != null && age >= 0 ? "Baby is " + age + " weeks old" : "Life with your baby") + '</p><p>Feeding, recovery, and newborn danger signs.</p><p class="b">Open guide →</p></a>';
    }

    var cd = parseDate(state.clinicDate);
    h += '<a class="card row" href="#profile"><span class="iconbox orange">' + icon("cal") + "</span><div>" +
      (cd && cd >= today() ? '<p class="b">' + t("nextClinic") + ": " + fmt(cd) + '</p><p class="muted">' + esc(state.clinicPlace || "Clinic") + " · Bring your pregnancy record</p>" : '<p class="b">' + t("noClinic") + '</p><p class="muted">We will show it here</p>') + "</div></a>";

    h += '<a class="card row danger" href="#symptoms">' + icon("warn", 24) + '<div class="grow"><p class="b">' + t("unwell") + "</p><p>" + t("unwellSub") + "</p></div><span aria-hidden=\"true\">›</span></a>";

    h += '<div class="grid2">' +
      tile("#journey", "clock", "My journey", "Week by week") +
      tile("#learn/scans", "scan", "Scans & tests", "What each one means") +
      tile("#learn/exercises", "run", "Safe exercises", "By trimester") +
      tile("#learn/tablets", "pill", "My tablets", "Why and how to take") +
      (state.stage === "pregnant" && p && p.week >= 28 ? tile("#kicks", "heart", "Kick counter", "Know baby's pattern") : tile("#learn/complications", "alert", "Complications", "Explained simply")) +
      tile("#learn/postpartum", "baby", "After birth", "You and your baby") +
      "</div></div>";
    return h;
  };
  function tile(href, ic, title, sub) { return '<a class="card tile" href="' + href + '">' + icon(ic, 24, "ic teal") + '<p class="b">' + title + '</p><p class="muted small">' + sub + "</p></a>"; }

  views.journey = function () {
    var p = preg(), cur = p ? p.week : -1;
    var h = header(t("journey")) + '<div class="pad stack"><a class="card" href="#learn/prepregnancy"><p class="b">Before pregnancy</p><p class="muted">Preparing your body</p></a>';
    C.weeks.forEach(function (r) {
      var on = cur >= r.from && cur <= r.to;
      h += '<a class="card' + (on ? " current" : "") + '" href="#week/' + r.from + '"><p class="b">Weeks ' + r.from + "–" + r.to + (on ? " · You are here" : "") + '</p><p class="muted">' + esc(r.todo) + "</p></a>";
    });
    return h + '<a class="card" href="#learn/postpartum"><p class="b">After birth</p><p class="muted">Recovery, feeding and newborn care</p></a></div>';
  };

  views.week = function (arg) {
    var w = Math.max(4, Math.min(42, parseInt(arg, 10) || 4));
    var info = weekInfo(w);
    var chips = "";
    for (var i = Math.max(4, w - 2); i <= Math.min(42, w + 2); i++) chips += '<a class="chip' + (i === w ? " on" : "") + '" href="#week/' + i + '">' + i + "</a>";
    return header(t("week") + " " + w, "journey", '<span class="muted">සති ' + w + "</span>") +
      '<div class="pad stack"><nav class="chips" aria-label="Choose week">' + chips + "</nav>" +
      (C.sizes[w] ? '<section class="card"><h2 class="cap">Your baby</h2><p>About the size of ' + C.sizes[w] + ". " + esc(info.baby) + "</p></section>" : "") +
      '<section class="card"><h2 class="cap">Your body, simply explained</h2><p>' + esc(info.body) + "</p></section>" +
      '<section class="card note"><h2 class="cap">To do now</h2><p>' + esc(info.todo) + "</p></section>" +
      '<div class="grid2"><section class="card ok"><h2 class="b">Usually normal</h2><p class="small">' + C.symptoms.green.slice(0, 3).join(", ") + '</p></section>' +
      '<a class="card danger" href="#symptoms"><h2 class="b">See a doctor</h2><p class="small">Bleeding, fewer baby movements, bad headache, leaking fluid</p></a></div>' +
      (state.premium ? '<a class="card row" href="#learn/exercises">' + icon("run", 24, "ic teal") + '<div><p class="b">Exercises for this stage</p><p class="muted">Safe moves by trimester</p></div></a>' : locked("Exercises and videos for this week")) +
      "</div>";
  };

  var SECTIONS = {
    prepregnancy: { title: "Before pregnancy", free: true },
    scans: { title: "Scans & tests", free: false },
    tablets: { title: "Tablets & vaccines", free: false },
    exercises: { title: "Safe exercises", free: false },
    complications: { title: "Complications explained", free: false },
    postpartum: { title: "After birth", free: false }
  };

  views.learn = function (arg) {
    if (arg && SECTIONS[arg]) return section(arg);
    var h = header(t("learn")) + '<div class="pad stack">';
    Object.keys(SECTIONS).forEach(function (k) {
      var s = SECTIONS[k], open = s.free || state.premium;
      h += '<a class="card row" href="#learn/' + k + '">' + icon(open ? "book" : "lock", 22, "ic teal") + '<div class="grow"><p class="b">' + s.title + '</p></div>' + (s.free ? '<span class="pill free">FREE</span>' : open ? "" : '<span class="pill">' + t("premium") + "</span>") + "</a>";
    });
    h += '<a class="card row" href="#symptoms">' + icon("warn", 22, "ic red") + '<div class="grow"><p class="b">Symptom checker</p></div><span class="pill free">FREE</span></a>';
    return h + '<p class="muted small">Content reviewed by ' + esc(C.reviewer) + ".</p></div>";
  };

  function section(k) {
    var s = SECTIONS[k], h = header(s.title, "learn") + '<div class="pad stack">';
    var items = [];
    if (k === "prepregnancy") items = C.prePregnancy.map(function (x) { return [x.t, "<p>" + esc(x.d) + "</p>"]; });
    if (k === "scans") items = C.scans.map(function (x) { return [x.t, '<p class="muted">When: ' + esc(x.when) + "</p><p>" + esc(x.why) + '</p><p class="small"><b>Before you go:</b> ' + esc(x.prep) + "</p>"]; });
    if (k === "tablets") items = C.tablets.map(function (x) { return [x.t, "<p><b>Why:</b> " + esc(x.why) + "</p><p><b>How:</b> " + esc(x.how) + "</p>" + (x.note ? '<p class="small">' + esc(x.note) + "</p>" : "")]; });
    if (k === "exercises") items = C.exercises.map(function (x) { return [x.tri, "<ul>" + x.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul><div class="video">' + icon("lock", 18) + " Video coming soon</div>"]; });
    if (k === "complications") items = C.complications.map(function (x) { return [x.t, "<p>" + esc(x.d) + '</p><p class="redtext"><b>When to get help:</b> ' + esc(x.see) + "</p>"]; });
    if (k === "postpartum") items = C.postpartum.map(function (x) { return [x.t, "<p>" + esc(x.d) + "</p>"]; });

    var open = s.free || state.premium;
    items.forEach(function (it, i) {
      if (open || i === 0) h += '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(it[0]) + "</summary>" + it[1] + "</details>";
      else h += '<div class="card dim row">' + icon("lock", 18) + "<p class=\"b\">" + esc(it[0]) + "</p></div>";
    });
    if (!open) h += locked("Unlock all " + items.length + " topics");
    return h + "</div>";
  }

  views.symptoms = function () {
    function list(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    return header("Is this normal?", "home", '<span class="pill free">FREE</span>') + '<div class="pad stack">' +
      '<section class="card red"><h2>Go to hospital now</h2>' + list(C.symptoms.red) +
      '<a class="btn red" href="tel:1990">' + icon("phone", 20) + " Call 1990 Suwa Seriya</a></section>" +
      '<section class="card amber"><h2>Tell your doctor or midwife today</h2>' + list(C.symptoms.amber) + "</section>" +
      '<section class="card ok"><h2>Usually nothing to worry about</h2>' + list(C.symptoms.green) + "</section>" +
      '<p class="muted small">This guide is for awareness. It does not replace your clinic. If you are worried, always get checked.</p></div>';
  };

  views.kicks = function () {
    var todayKey = dkey(new Date());
    var n = state.kicks.filter(function (k) { return k.slice(0, 10) === todayKey; }).length;
    return header("Kick counter", "home") + '<div class="pad stack center">' +
      '<p class="muted">Get to know your baby\'s usual pattern of movements. Tap each time you feel a movement.</p>' +
      '<p class="count">' + n + '</p><p class="muted">movements today</p>' +
      '<button class="btn primary bigbtn" data-act="kick">Baby moved</button>' +
      '<button class="btn ghost" data-act="kickreset">Reset today</button>' +
      '<section class="card red left"><p class="b">There is no "normal" number for every baby.</p><p>If your baby is moving less than usual, or the pattern changes, go to hospital the same day. Do not wait until tomorrow.</p></section></div>';
  };

  views.premium = function () {
    if (state.premium) return header("Full access", "home") + '<div class="pad stack"><section class="card ok"><h2>You have full access</h2><p>Thank you. Everything in the app is unlocked for your whole journey.</p></section></div>';
    var perks = ["Short videos in Sinhala, Tamil and English", "Every scan, test and tablet explained", "Safe exercises for each trimester", "Complications in simple words", "Breastfeeding and newborn care"];
    return header("", "home") + '<div class="pad stack">' +
      '<h1 class="big">Your whole journey, one payment</h1><p class="muted">From planning a baby to 6 months after birth</p>' +
      '<div class="price"><span>LKR 999</span><small>one time · no monthly fees</small></div>' +
      '<ul class="perks">' + perks.map(function (p) { return "<li>" + icon("check", 20, "ic teal") + p + "</li>"; }).join("") + "</ul>" +
      '<p class="muted small">Reviewed by ' + esc(C.reviewer) + "</p>" +
      '<fieldset class="field"><legend>Pay with</legend><label class="opt"><input type="radio" name="pay" checked> Add to my mobile bill (Dialog / Mobitel)</label><label class="opt"><input type="radio" name="pay"> eZ Cash / mCash</label><label class="opt"><input type="radio" name="pay"> Debit or credit card</label></fieldset>' +
      '<button class="btn orange" data-act="unlock">Unlock for LKR 999</button>' +
      '<p class="muted small center">Demo build: payments are not connected yet, so this button unlocks for testing.</p>' +
      '<p class="oktext small center">Danger signs and the symptom checker stay free for every mother.</p></div>';
  };

  views.profile = function () {
    var p = preg();
    return header(t("profile"), "home") + '<form id="pf" class="pad stack">' +
      '<label class="field">Name<input name="name" value="' + esc(state.name) + '"></label>' +
      '<fieldset class="field"><legend>Stage</legend>' + radio("stage", "planning", "Planning") + radio("stage", "pregnant", "Pregnant") + radio("stage", "postpartum", "After birth") + "</fieldset>" +
      '<fieldset class="field"><legend>Pregnancy date</legend>' + radio("dateType", "lmp", "Last period") + radio("dateType", "edd", "Due date") + '<input type="date" name="date" value="' + esc(state.date) + '"></fieldset>' +
      (p ? '<p class="muted small">Due date: ' + fmt(p.edd) + "</p>" : "") +
      '<label class="field">Baby\'s date of birth<input type="date" name="babyDob" value="' + esc(state.babyDob) + '"></label>' +
      '<label class="field">Next clinic date<input type="date" name="clinicDate" value="' + esc(state.clinicDate) + '"></label>' +
      '<label class="field">Clinic name<input name="clinicPlace" placeholder="e.g. MOH clinic" value="' + esc(state.clinicPlace) + '"></label>' +
      '<fieldset class="field"><legend>Language / භාෂාව</legend>' + radio("lang", "en", "English") + radio("lang", "si", "සිංහල") + '<p class="muted small">Tamil coming soon. Medical content is in English until reviewed translations are ready.</p></fieldset>' +
      '<button class="btn primary" type="submit">Save</button>' +
      '<button class="btn ghost" type="button" data-act="reset">Delete my data from this phone</button></form>';
  };

  // ---------- router ----------
  var app = document.getElementById("app"), nav = document.getElementById("nav");
  function render() {
    var hash = location.hash.replace(/^#/, "") || "home";
    var parts = hash.split("/"), name = parts[0], arg = parts[1];
    if (!state.stage && name !== "onboarding") { location.replace("#onboarding"); return; }
    var v = views[name] || views.home;
    app.innerHTML = v(arg);
    document.documentElement.lang = state.lang === "si" ? "si" : "en";
    nav.hidden = name === "onboarding";
    nav.innerHTML = [["home", t("home"), "clock"], ["journey", t("journey"), "cal"], ["learn", t("learn"), "book"], ["profile", t("profile"), "baby"]].map(function (n) {
      return '<a href="#' + n[0] + '"' + (name === n[0] ? ' aria-current="page"' : "") + ">" + icon(n[2], 22) + "<span>" + n[1] + "</span></a>";
    }).join("");
    window.scrollTo(0, 0);
    wire(name);
  }

  function formData(f) { var o = {}; new FormData(f).forEach(function (v, k) { o[k] = v; }); return o; }
  function wire(name) {
    var ob = document.getElementById("ob");
    if (ob) {
      var sync = function () {
        var st = (ob.querySelector("input[name=stage]:checked") || {}).value;
        document.getElementById("pregFields").hidden = st !== "pregnant";
        document.getElementById("dobField").hidden = st !== "postpartum";
      };
      ob.addEventListener("change", sync); sync();
      ob.addEventListener("submit", function (e) {
        e.preventDefault(); var d = formData(ob);
        if (!d.stage) { var m = document.getElementById("obmsg"); m.hidden = false; return; }
        Object.assign(state, d); save(); location.hash = "#home";
      });
    }
    var pf = document.getElementById("pf");
    if (pf) pf.addEventListener("submit", function (e) { e.preventDefault(); Object.assign(state, formData(pf)); save(); location.hash = "#home"; });
    app.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "unlock") { state.premium = true; save(); render(); }
        if (a === "kick") { state.kicks.push(dkey(new Date()) + "T" + new Date().toTimeString().slice(0, 8)); state.kicks = state.kicks.slice(-500); save(); render(); }
        if (a === "kickreset") { var k = dkey(new Date()); state.kicks = state.kicks.filter(function (x) { return x.slice(0, 10) !== k; }); save(); render(); }
        if (a === "reset" && b.getAttribute("data-sure") !== "1") { b.setAttribute("data-sure", "1"); b.textContent = "Tap again to delete everything"; return; }
        if (a === "reset") { try { localStorage.removeItem(KEY); } catch (e) {} state = Object.assign({}, defaults); location.hash = "#onboarding"; }
      });
    });
  }

  window.addEventListener("hashchange", render);
  render();
  try { if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) {}
})();
