(function () {
  "use strict";
  var C = window.CONTENT;
  var KEY = "amma_state_v1";
  // Everything is free for now. Set PAID = true later to bring back the LKR 999 paywall.
  var PAID = false;
  var DAY = 86400000;

  // ---------- state ----------
  var defaults = { name: "", stage: "", dateType: "lmp", date: "", babyDob: "", clinicDate: "", clinicPlace: "", premium: false, lang: "en", kicks: [], familyPhone: "", midwifePhone: "", firstBaby: "", quickening: "", babySex: "", role: "mother", herName: "", linkCode: "" };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); return Object.assign({}, defaults, s); }
    catch (e) { return Object.assign({}, defaults); }
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  // ---------- labels (UI only; medical content stays in content.js) ----------
  var I = window.I18N, L = I.L;
  function t(k) { var d = L[state.lang] || L.en; return d[k] != null ? d[k] : L.en[k]; }
  // Partner / family mode (js/partner.js): same app, his own text, linked to her dates by a code.
  var PT = window.MACARE_PARTNER;
  function pt(k, o) { return PT.t(state.lang, k, o); }
  function isMom() { return !state.role || state.role === "mother"; }
  function errText(k) { var v = t(k); return v != null ? v : pt(k); }
  var pendingLink = null; // a "#link/CODE/Name" opened before setup
  function applyLink(r, herName) {
    state.stage = r.stage; state.linkCode = r.code;
    if (r.stage === "pregnant") { state.dateType = "edd"; state.date = r.edd; state.admitDate = r.admit || ""; }
    else state.babyDob = r.babyDob;
    if (herName != null && String(herName).trim()) state.herName = String(herName).trim();
  }
  function help(key) { var h = I.HELP[key]; if (!h) return ""; var txt = h[state.lang] || h.en;
    return '<button type="button" class="helpbtn" data-help="' + key + '" aria-expanded="false" aria-controls="h-' + key + '">' + icon("q", 18) + "<span>" + t("help") + "</span></button>" +
      '<div class="helptext" id="h-' + key + '" hidden>' + esc(txt) + "</div>"; }
  function langPicker() { return '<div class="langs" role="group" aria-label="Language">' + I.langs.map(function (l) {
    return '<button type="button" class="langbtn" data-act="lang" data-v="' + l[0] + '" aria-pressed="' + (state.lang === l[0]) + '">' + l[1] + "</button>"; }).join("") + "</div>"; }

  // Top bar on the four main tabs: logo, name, language switch, profile.
  var LOGO = '<svg width="40" height="40" viewBox="0 0 100 100" aria-hidden="true">  <defs><linearGradient id="mcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#267D85"/><stop offset="1" stop-color="#5EC4B6"/></linearGradient></defs>  <rect width="100" height="100" rx="22" fill="url(#mcg)"/>  <path d="M50 37.5C45 31.5 39.5 29 33.5 29 23.5 29 16 37 16 47.5 16 63.5 31.5 74.5 50 83.5 68.5 74.5 84 63.5 84 47.5 84 37 76.5 29 66.5 29 60.5 29 55 31.5 50 37.5z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>  <circle cx="50" cy="24" r="9.5" fill="none" stroke="#fff" stroke-width="6"/>  <circle cx="42" cy="57.5" r="12" fill="#fff"/>  <path d="M30.5 60C30.5 70.5 39.5 76.5 50 76 57.5 75.6 62.5 72 64 67.6 64.6 65.6 62.8 64.2 61 65.2 56.5 67.6 50 67 46.5 62.5z" fill="#fff"/>  <path d="M61.5 65.5c5-3 7.6-8.4 6-13-1.2-3.4-5.6-3.6-6.6-.9-.7 1.9.6 3.6 2.4 3.4" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/></svg>';
  function langSwitch() {
    return '<div class="lsw" role="group" aria-label="Language">' + [["en", "EN"], ["si", "සිං"], ["ta", "தமி"]].map(function (l) { return '<button type="button" data-act="lang" data-v="' + l[0] + '" aria-pressed="' + (state.lang === l[0]) + '">' + l[1] + "</button>"; }).join("") + "</div>" +
      '<a class="round sm" href="#profile" aria-label="' + t("profile") + '">' + icon("baby", 20) + "</a>";
  }
  function appbar() {
    return '<header class="appbar"><span class="logo-ic">' + LOGO + '</span><div class="grow"><p class="brand">MaCare</p><p class="brandsub">අම්මා · அம்மா</p></div>' +
      langSwitch() + "</header>";
  }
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
    var W = CL().weeks; for (var i = 0; i < W.length; i++) if (w >= W[i].from && w <= W[i].to) return W[i];
    return null;
  }
  var ICON = {
    back: '<path d="M15 18l-6-6 6-6"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/><path d="M9 12h.01M13 12h.01M17 12h.01"/>', send: '<path d="M12 20V5M5 12l7-7 7 7"/>',
    home: '<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>', pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', scan: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    run: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-3 8M12 13l3 8M8 10h8"/>', pill: '<rect x="7" y="2" width="10" height="20" rx="5"/><path d="M7 12h10"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    baby: '<circle cx="12" cy="8" r="5"/><path d="M5 21a7 7 0 0 1 14 0"/>', phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    food: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 20h8"/><path d="M12 11c0-5 2-7 6-7 0 4-2 6-6 7zM12 10c-1-3-3-4-6-4 0 3 2 5 5 5"/>', bag: '<path d="M4 9h16l1 10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', check: '<path d="M20 6 9 17l-5-5"/>', q: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>'
  };
  function icon(n, size, cls) { return '<svg class="' + (cls || "ic") + '" width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + "</svg>"; }
  function header(title, backTo, extra) {
    return '<header class="bar">' + (backTo ? '<a class="round" href="#' + backTo + '" aria-label="Back">' + icon("back", 20) + "</a>" : "") + "<h1>" + title + "</h1>" + (extra || "") + "</header>";
  }
  function CL() { return (state.lang === "si" && window.CONTENT_SI) || (state.lang === "ta" && window.CONTENT_TA) || C; }
  function tf(k, o) { var v = t(k); for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  function note() { var n = t("contentNote"); return n ? '<p class="langnote">' + n + "</p>" : ""; }
  function locked(title) {
    return '<a class="card lockcard" href="#premium">' + icon("lock", 22) + '<div><p class="b">' + esc(title) + '</p><p class="muted">Unlock full access for LKR 999 · one time</p></div></a>';
  }

  // ---------- views ----------
  var views = {};

  // ---------- first-time setup, one question per screen ----------
  var draft = null;
  function obSteps(d) {
    var st = ["lang"];
    if (!d.known) st.push("who");
    if (d.role && d.role !== "mother") {
      if (!d.known) st.push("name");
      st.push("link");
      if (d.noCode) st.push("due", "admit");
      return st;
    }
    if (!d.known) st.push("name", "stage");
    if (d.stage === "pregnant") st.push("due", "admit");
    if (d.stage === "postpartum") st.push("dob");
    if (!d.stage) st.push("date"); // not chosen yet: count a date step so "Step x of y" doesn't jump
    return st;
  }
  function startDraft() {
    var known = !!(state.name && state.stage);
    draft = { i: 0, known: known, name: state.name, stage: state.stage, dateType: state.date ? state.dateType : "", date: state.date, babyDob: state.babyDob, admitDate: state.admitDate || "", err: "",
      role: known ? (state.role || "mother") : "", code: "", herName: state.herName || "", noCode: false };
    if (pendingLink) { draft.code = pendingLink.code; draft.herName = pendingLink.herName || draft.herName; }
  }
  function bg(k, o) { var L = window.BAG_TEXT, v = (L[state.lang] || L.en)[k]; if (v == null) v = L.en[k]; for (var x in o) v = v.replace("{" + x + "}", o[x]); return v; }
  function dateLimits(kind) {
    var n = today().getTime();
    if (kind === "edd") return [dkey(new Date(n - 14 * DAY)), dkey(new Date(n + 300 * DAY))];
    if (kind === "admit") return [dkey(new Date(n - DAY)), dkey(new Date(n + 300 * DAY))];
    if (kind === "lmp") return [dkey(new Date(n - 300 * DAY)), dkey(new Date(n))];
    return [dkey(new Date(n - 730 * DAY)), dkey(new Date(n))];
  }
  function dateOk(kind, v) { if (!v) return false; var l = dateLimits(kind); return v >= l[0] && v <= l[1]; }
  function stageCard(val, ic, sub) {
    return '<button type="button" class="choice' + (draft.stage === val ? " on" : "") + '" data-ob="stage" data-v="' + val + '"><span class="choiceic">' + icon(ic, 26) + '</span><span><span class="b">' + t(val) + '</span><span class="muted small block">' + t(sub) + "</span></span></button>";
  }
  // Welcome screen: a short silent clip of a mother's hands on her bump (side view, no face). On slow or
  // data-saving connections, offline, or with "reduce motion" on, only the still picture shows.
  function welcomeVideo() {
    if (look() !== "glass") return "";
    var c = navigator.connection || {}, still = c.saveData || /2g|3g/.test(c.effectiveType || "") || navigator.onLine === false || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    return '<div class="wvid" aria-hidden="true">' + (still ? '<img src="img/welcome/bump.webp" alt="">' : '<video src="img/welcome/bump.mp4" poster="img/welcome/bump.webp" autoplay muted loop playsinline disablepictureinpicture></video>') + "</div>";
  }
  views.onboarding = function () {
    if (!draft) startDraft();
    var steps = obSteps(draft), step = steps[draft.i] || "lang", n = draft.i + 1, m = steps.length;
    var top = draft.i > 0 ? '<div class="obtop"><button type="button" class="round" data-ob="back" aria-label="' + t("back") + '">' + icon("back", 20) + '</button><span class="muted small">' + tf("stepOf", { n: n, m: m }) + '</span></div><div class="dots">' + steps.map(function (x, i) { return "<span" + (i <= draft.i ? ' class="on"' : "") + "></span>"; }).join("") + "</div>" : "";
    var err = draft.err ? '<p class="redtext" role="alert">' + errText(draft.err) + "</p>" : "";
    var last = draft.i === m - 1, nextBtn = '<button class="btn primary" type="submit">' + (last ? t("finish") : t("next")) + "</button>";
    var h = '<form id="ob" class="pad stack obform" novalidate>' + top;
    if (step === "lang") {
      h += '<div class="welcome">' + welcomeVideo() + '<div class="biglogo">' + LOGO.replace('width="40" height="40"', 'width="96" height="96"') + '</div><p class="logo">MaCare <span>අම්මා · அம்மா</span></p><h1 class="big">' + t("welcome") + '</h1><p class="muted">' + t("welcomeSub") + "</p></div>" +
        '<div class="field"><p>' + t("chooseLang") + " · භාෂාව · மொழி</p>" + langPicker() + "</div>" + err +
        '<button class="btn primary" type="submit">' + (m === 1 ? t("finish") : t("start")) + "</button>" +
        '<p class="muted small center">' + t("privacy") + "</p>";
    } else if (step === "who") {
      h += '<h1 class="big">' + pt("whoQ") + '</h1><div class="stack">' + [["mother", "heart", "whoMom"], ["partner", "baby", "whoPartner"], ["family", "home", "whoFamily"]].map(function (r) {
        return '<button type="button" class="choice' + (draft.role === r[0] ? " on" : "") + '" data-ob="role" data-v="' + r[0] + '"><span class="choiceic">' + icon(r[1], 26) + '</span><span><span class="b">' + pt(r[2]) + '</span><span class="muted small block">' + pt(r[2] + "Sub") + "</span></span></button>";
      }).join("") + "</div>" + err;
    } else if (step === "link") {
      h += '<h1 class="big">' + pt("linkT") + '</h1><div class="hint">' + icon("alert", 22) + "<p>" + pt("linkSub") + "</p></div>" + linkFields(draft.code, draft.herName) + err +
        '<button class="btn primary" type="submit">' + pt("linkBtn") + "</button>" +
        '<button type="button" class="btn ghost" data-ob="nocode">' + pt("noCode") + "</button>";
    } else if (step === "name") {
      h += '<h1 class="big">' + t("askName") + '</h1><label class="field"><span class="sr">' + t("yourName") + '</span><input name="name" class="bigin" autocomplete="given-name" placeholder="' + t("namePh") + '" value="' + esc(draft.name) + '"></label>' + err + nextBtn;
    } else if (step === "stage") {
      h += '<h1 class="big">' + t("whereNow") + "</h1>" + help("stage") + '<div class="stack">' + stageCard("planning", "cal", "planningSub") + stageCard("pregnant", "heart", "pregnantSub") + stageCard("postpartum", "baby", "postpartumSub") + "</div>" + err;
    } else if (step === "due") {
      h += '<h1 class="big">' + t("askDue") + '</h1><div class="hint">' + icon("alert", 22) + "<p>" + t("eddHint") + "</p></div>" +
        '<div class="stack"><button type="button" class="choice' + (draft.dateType === "edd" ? " on" : "") + '" data-ob="dt" data-v="edd"><span class="choiceic">' + icon("check", 24) + '</span><span class="b">' + t("yesEdd") + "</span></button>" +
        '<button type="button" class="choice' + (draft.dateType === "lmp" ? " on" : "") + '" data-ob="dt" data-v="lmp"><span class="choiceic">' + icon("cal", 24) + '</span><span class="b">' + t("noEdd") + "</span></button>" +
        (GROW ? '<button type="button" class="choice' + (draft.dateType === "ivf" ? " on" : "") + '" data-ob="dt" data-v="ivf"><span class="choiceic">' + icon("heart", 24) + '</span><span class="b">' + esc(GROW.T("ivfBtn")) + "</span></button>" : "") + "</div>";
      if (draft.dateType === "ivf" && GROW) {
        h += '<div class="stack">' + GROW.ivfFields(draft.ivfDate, draft.ivfDay, "ivf") + '</div><div id="preview" aria-live="polite">' + previewHtml() + "</div>" + err + nextBtn;
      } else if (draft.dateType) {
        var lim = dateLimits(draft.dateType);
        h += '<label class="field">' + t(draft.dateType === "edd" ? "enterEdd" : "enterLmp") + '<input type="date" name="date" class="bigin" min="' + lim[0] + '" max="' + lim[1] + '" value="' + esc(draft.date) + '"></label>' + help(draft.dateType) +
          '<div id="preview" aria-live="polite">' + previewHtml() + "</div>" + err + nextBtn;
      } else h += err;
    } else if (step === "admit") {
      var la = dateLimits("admit");
      h += '<h1 class="big">' + bg("admitT") + '</h1><div class="hint">' + icon("alert", 22) + "<p>" + bg("admitHelp") + "</p></div>" +
        '<label class="field"><span class="sr">' + bg("admitT") + '</span><input type="date" name="admitDate" class="bigin" min="' + la[0] + '" max="' + la[1] + '" value="' + esc(draft.admitDate) + '"></label>' + err + nextBtn +
        '<button type="button" class="btn ghost" data-ob="skip">' + bg("admitLater") + "</button>";
    } else if (step === "dob") {
      var l2 = dateLimits("dob");
      h += '<h1 class="big">' + t("enterDob") + '</h1><label class="field"><span class="sr">' + t("babyDob") + '</span><input type="date" name="babyDob" class="bigin" min="' + l2[0] + '" max="' + l2[1] + '" value="' + esc(draft.babyDob) + '"></label>' + err + nextBtn;
    }
    return h + "</form>";
  };
  function linkFields(code, her) {
    return '<label class="field">' + pt("codeLbl") + '<input name="code" class="bigin codein" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="10" placeholder="' + pt("codePh") + '" value="' + esc(code) + '"></label>' +
      '<label class="field">' + pt("herName") + '<input name="herName" autocomplete="off" value="' + esc(her) + '"></label>';
  }
  function previewHtml() {
    var dt = draft.dateType === "ivf" ? "edd" : draft.dateType;
    if (!dateOk(dt, draft.date)) return "";
    var d = parseDate(draft.date), l = dt === "edd" ? new Date(d.getTime() - 280 * DAY) : d;
    var days = Math.round((today() - l) / DAY);
    return '<div class="card ok"><p class="b">' + (days >= 0 ? tf("preview", { w: Math.floor(days / 7), d: days % 7 }) : "") + "</p><p>" + tf("previewDue", { date: fmt(new Date(l.getTime() + 280 * DAY)) }) + "</p></div>";
  }
  function obNext() {
    var steps = obSteps(draft), step = steps[draft.i];
    draft.err = "";
    if (step === "who" && !draft.role) draft.err = "chooseStage";
    if (step === "link" && !draft.noCode) { draft.linkInfo = PT.readCode(draft.code); if (!draft.linkInfo) draft.err = "badCode"; }
    if (step === "name" && !String(draft.name || "").trim()) draft.err = "needName";
    if (step === "stage" && !draft.stage) draft.err = "chooseStage";
    if (step === "due") { if (!draft.dateType || !draft.date) draft.err = "needDate"; else if (!dateOk(draft.dateType === "ivf" ? "edd" : draft.dateType, draft.date)) draft.err = "badDate"; }
    if (step === "admit" && draft.admitDate && !dateOk("admit", draft.admitDate)) draft.err = "badDate";
    if (step === "dob") { if (!draft.babyDob) draft.err = "needDate"; else if (!dateOk("dob", draft.babyDob)) draft.err = "badDate"; }
    if (draft.err) return render();
    if (draft.i < steps.length - 1) { draft.i++; return render(); }
    state.name = String(draft.name || "").trim(); state.stage = draft.stage; state.role = draft.role || "mother";
    if (draft.stage === "pregnant") {
      state.dateType = draft.dateType === "ivf" ? "edd" : draft.dateType; state.date = draft.date; state.admitDate = draft.admitDate || "";
      if (draft.dateType === "ivf") state.ivf = { transfer: draft.ivfDate, day: draft.ivfDay || "5" };
    }
    if (draft.stage === "postpartum") state.babyDob = draft.babyDob;
    if (state.role !== "mother") { state.herName = String(draft.herName || "").trim(); if (!draft.noCode && draft.linkInfo) applyLink(draft.linkInfo); else state.linkCode = ""; }
    pendingLink = null;
    save(); draft = null; location.hash = "#home";
  }
  function wireOb(ob) {
    ob.addEventListener("submit", function (e) { e.preventDefault(); obNext(); });
    ob.addEventListener("input", function (e) {
      var el = e.target; if (!el.name) return;
      draft[el.name] = el.value; draft.err = "";
      var al = ob.querySelector("[role=alert]"); if (al) al.remove();
      if ((el.name === "ivfDate" || el.name === "ivfDay") && GROW) { var dq = ob.querySelector("[name=ivfDay]"); draft.ivfDay = dq ? dq.value : "5"; draft.date = draft.ivfDate ? GROW.ivfEdd(draft.ivfDate, draft.ivfDay) : ""; }
      var pv = document.getElementById("preview"); if (pv && (el.name === "date" || el.name === "ivfDate" || el.name === "ivfDay")) pv.innerHTML = previewHtml();
    });
    ob.querySelectorAll("[data-ob]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-ob"), v = b.getAttribute("data-v"); draft.err = "";
        if (k === "back") { draft.i = Math.max(0, draft.i - 1); return render(); }
        if (k === "stage") { draft.stage = v; return obNext(); }
        if (k === "role") { draft.role = v; draft.noCode = false; draft.stage = v === "mother" ? (draft.known ? draft.stage : "") : ""; return obNext(); }
        if (k === "nocode") { draft.noCode = true; draft.stage = "pregnant"; draft.i++; return render(); }
        if (k === "skip") { draft.admitDate = ""; return obNext(); }
        if (k === "dt") { if (draft.dateType !== v) draft.date = ""; draft.dateType = v; render(); var di = document.querySelector("#ob input[name=date]"); if (di) di.focus(); }
      });
    });
  }

  function radio(name, val, label) {
    var cur = state[name] || (name === "dateType" ? "lmp" : name === "role" ? "mother" : "");
    return '<label class="opt"><input type="radio" name="' + name + '" value="' + val + '"' + (cur === val ? " checked" : "") + "> " + label + "</label>";
  }

  // Home (curved look, 2026-12-22): greeting, search + danger signs, week card with the fruit in a soft blob whose
  // outline is the progress line, then cards whose object pops out of the top. Still fits one phone screen.
  var BLOB = "M102 10C152 8 190 50 190 104 190 158 156 190 102 190 46 190 10 160 10 110 10 54 50 12 102 10z";
  function blob(art, pct) {
    return '<span class="blob"><svg viewBox="-12 -12 224 224" aria-hidden="true"><path class="bfill" d="' + BLOB + '"/><g transform="rotate(-9 100 100) translate(100 100) scale(1.09) translate(-100 -100)"><path class="btrack" d="' + BLOB + '"/>' +
      (pct ? '<path class="bprog" pathLength="100" stroke-dasharray="' + pct + ' 100" d="' + BLOB + '"/>' : "") + "</g></svg>" + art + "</span>";
  }
  var WAVE = '<svg class="wave" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H160V100C156 86 142 82 118 82H46C16 82 0 74 0 56z"/></svg>';
  function objCard(x) { return '<a class="cc" href="' + x[0] + '"><span class="cctop">' + WAVE + '</span><span class="ccobj">' + window.MACARE_OBJ.forHref(x[0]) + '</span><span class="ccrow"><span class="cct">' + x[1] + '</span><span class="ccgo" aria-hidden="true">›</span></span></a>'; }
  var homeSet = 0;
  // Card groups on Home. Each tool still shows only in its own weeks (TOOLS.quickList decides).
  function homeSets(p, focus) {
    var q = TOOLS.quickList(p).filter(function (x) { return x[0] !== "#symptoms" && !(x[0] === "#feeds" && focus.indexOf("#feeds") > 0); }), tt = TOOLS.tt;
    if (!isMom() || state.stage !== "pregnant" || !p) return [["", q.slice(0, 4)]];
    var has = function (h) { return q.some(function (x) { return x[0] === h; }); }, pick = function (h) { return q.filter(function (x) { return x[0] === h; }); };
    var now = pick("#contractions").concat(p.week >= 28 ? pick("#kicks") : [], pick("#quick"), p.week < 28 ? pick("#kicks") : [], [["#learn/scans", tt("qaScans")], ["#learn/tablets", tt("qaTabs")], ["#reminders", tt("qaRem")], ["#journey", tt("weeksT")]]);
    var body = [["#learn/exercises", tt("qaEx")], ["#learn/complications", secTitle("complications")]];
    if (CARD) body.splice(1, 0, ["#card", CARD.T("hubT")]);
    if (GROW) body.unshift(["#diet", GROW.T("dietRow")]);
    var birth = [];
    if (has("#born")) birth.push(["#born", tt("qaBorn")]);
    if (p.week >= 28 || state.admitDate) birth.push(["#bag", bg("qa")]);
    if (CARD) birth.push(["#plan", CARD.T("planT")]);
    birth.push(["#link", pt("careLinkMom")], ["#learn/postpartum", secTitle("postpartum")]);
    if (birth.length < 4) birth.push(["#journey", tt("weeksT")]);
    return [[t("setNow"), now.slice(0, 4)], [t("setBody"), body.slice(0, 4)], [t("setBirth"), birth.slice(0, 4)]];
  }
  // Glass look (second option, 2026-12-22, from a smart-home design Mohamed sent): blurred room behind, frosted panels,
  // big light heading, pill filters, round icon buttons and a slider that shows how far along she is.
  var GI = { "#kicks": "baby", "#quick": "heart", "#contractions": "clock", "#learn/scans": "scan", "#learn/tablets": "pill", "#reminders": "bell", "#diet": "food", "#learn/exercises": "run", "#card": "book", "#learn/complications": "pulse", "#bag": "bag", "#plan": "check", "#link": "phone", "#learn/postpartum": "baby", "#pphelp": "heart", "#born": "baby", "#fp": "cal", "#journey": "cal", "#feeds": "clock", "#learn/prepregnancy": "book" };
  function homeGlass(p, hi) {
    var on = p && p.week >= 0 && p.week <= 42, dob = parseDate(state.babyDob), age = dob ? Math.floor((today() - dob) / DAY / 7) : null, big, sub, href;
    if (on) { big = CL().sizes[p.week] ? tf("sizeHome", { x: CL().sizes[p.week] }) : t("justBegin"); href = "#week/" + Math.max(4, p.week); }
    else if (state.stage === "pregnant") { big = t("addDates"); sub = t("addDatesSub"); href = "#profile"; }
    else if (state.stage === "postpartum") { big = age != null && age >= 0 ? tf(age === 1 ? "babyAge1" : "babyAge", { n: age }) : t("lifeBaby"); sub = TOOLS.msText() || t("afterSub"); href = "#learn/postpartum"; }
    else { big = t("gettingReady"); sub = t("gettingReadySub"); href = "#learn/prepregnancy"; }
    var h = '<header class="ctop"><a class="round sm" href="#profile" aria-label="' + t("profile") + '">' + icon("baby", 20) + '</a><div class="grow chi"><h1>' + esc(state.name || "MaCare") + '</h1><p class="muted">' + hi + "</p></div>" + langSwitch().split("</div>")[0] + "</div></header>" +
      '<div class="pad stack home glass"><div class="gtop"><a class="gbig" href="' + href + '">' + esc(big) + '</a><span class="gbtns">' + (ASK ? '<a class="gsearch gask" href="#ask" aria-label="' + esc(ASK.T().title) + '">' + icon("chat", 24) + "</a>" : "") + '<a class="gsearch" href="#search" aria-label="' + t("searchT") + '">' + icon("search", 24) + "</a></span></div>" + (sub ? '<p class="gsub">' + esc(sub) + "</p>" : "");
    var focus = TOOLS.homeFocus(p), fh = (focus.match(/href="([^"]+)"/) || [])[1], sets = homeSets(p, focus), si = Math.min(homeSet, sets.length - 1);
    if (on) {
      var pct = Math.min(100, Math.round(p.days / 280 * 100)), ticks = ""; for (var i = 0; i <= 20; i++) ticks += "<i" + (i % 5 ? "" : ' class="l"') + "></i>";
      h += '<a class="gpanel gweek" href="' + href + '"><span class="gfruit">' + window.AMMA_FRUIT(p.week, 72) + '</span><span class="grow"><span class="gwk">' + t("week") + " " + p.week + " <small>+" + p.dayOfWeek + 'd</small></span><span class="block small">' + t("trimester")[p.tri] + " · " + TOOLS.tt("weeksLeft", { n: Math.max(0, 40 - p.week) }) + '</span></span><b class="gpct">' + pct + '%</b><span class="gslide" aria-hidden="true"><span class="gticks">' + ticks + '</span><span class="gfill" style="width:' + Math.max(12, pct) + '%"></span></span><span class="gdue">' +
        (!isMom() && state.herName ? esc(pt("dueFor", { n: state.herName })) : t("dueDate")) + ": <b>" + fmt(p.edd).replace(/^\w+, /, "") + "</b></span></a>";
    }
    if (sets[0][1].map(function (x) { return x[0]; }).indexOf(fh) < 0 || state.stage === "postpartum") h += focus;
    if (sets.length > 1) h += '<div class="gpills" role="group">' + sets.map(function (s, i) { return '<button type="button" data-set="' + i + '" aria-pressed="' + (i === si) + '">' + s[0] + "</button>"; }).join("") + "</div>";
    h += '<nav class="gpanel gicons" aria-label="' + TOOLS.tt("tools") + '">' + sets[si][1].map(function (x) { return '<a href="' + x[0] + '"><span class="gic">' + icon(GI[x[0]] || (x[0].indexOf("#week/") ? "book" : "cal"), 26) + "</span><span>" + x[1] + "</span></a>"; }).join("") + "</nav>";
    h += '<a class="gdanger" href="#symptoms"><span>' + TOOLS.tt("qaDanger") + '</span><span class="garr" aria-hidden="true">› › ›</span><span class="gwarn">' + icon("warn", 22) + "</span></a>";
    return h + TOOLS.todayStrip() + installBanner() + testBanner() + "</div>";
  }
  function look() { return document.documentElement.getAttribute("data-look") || "curve"; }
  views.home = function () {
    var p = state.stage === "pregnant" ? preg() : null;
    var hr = new Date().getHours(), hi = t(["gm", "ga", "ge"][hr < 12 ? 0 : hr < 17 ? 1 : 2]);
    if (look() === "glass") return homeGlass(p, hi);
    var h = '<header class="ctop"><span class="logo-ic">' + LOGO + '</span><div class="grow chi"><p class="muted">' + (state.name ? hi : "MaCare") + '</p><h1>' + esc(state.name || hi) + "</h1></div>" + langSwitch() + "</header>";
    h += '<div class="pad stack home"><div class="crow"><a class="csearch" href="#search">' + icon("search", 20) + "<span>" + t("searchPh") + '</span></a><a class="cdanger" href="#symptoms">' + icon("warn", 20) + "<span>" + TOOLS.tt("qaDanger") + "</span></a></div>";
    if (p && p.week >= 0 && p.week <= 42) {
      var pct = Math.min(100, Math.round(p.days / 280 * 100)), toGo = Math.max(0, 40 - p.week);
      h += '<a class="chero" href="#week/' + Math.max(4, p.week) + '"><div class="ctext"><span class="cchip">' + t("trimester")[p.tri] + '</span><p class="cwk">' + t("week") + " " + p.week + " <small>+" + p.dayOfWeek + 'd</small></p><p class="csize">' +
        esc(CL().sizes[p.week] ? tf("sizeHome", { x: CL().sizes[p.week] }) : t("justBegin")) + '</p><p class="cdue">' + TOOLS.tt("weeksLeft", { n: toGo }) + "<br><b>" + (!isMom() && state.herName ? esc(pt("dueFor", { n: state.herName })) : t("dueDate")) + ": " + fmt(p.edd).replace(/^\w+, /, "") + "</b></p></div>" +
        blob('<span class="bart">' + window.AMMA_FRUIT(p.week, 120) + '</span><span class="bpct">' + pct + "%</span>", pct) + "</a>";
    } else if (state.stage === "pregnant") {
      h += '<a class="chero" href="#profile"><div class="ctext"><p class="cwk">' + t("addDates") + '</p><p class="csize">' + t("addDatesSub") + "</p></div>" + blob('<span class="bart">' + window.AMMA_SPROUT(110) + "</span>") + "</a>";
    } else if (state.stage === "planning") {
      h += '<a class="chero" href="#learn/prepregnancy"><div class="ctext"><p class="cwk">' + t("gettingReady") + '</p><p class="csize">' + t("gettingReadySub") + "</p></div>" + blob('<span class="bart">' + window.AMMA_SPROUT(110) + "</span>") + "</a>";
    } else if (state.stage === "postpartum") {
      var dob = parseDate(state.babyDob), age = dob ? Math.floor((today() - dob) / DAY / 7) : null;
      h += '<a class="chero" href="#learn/postpartum"><div class="ctext"><p class="cwk">' + (age != null && age >= 0 ? tf(age === 1 ? "babyAge1" : "babyAge", { n: age }) : t("lifeBaby")) + '</p><p class="csize">' + esc(TOOLS.msText() || t("afterSub")) + "</p></div>" + blob('<span class="bart">' + window.AMMA_LILY(120) + "</span>") + "</a>";
    }
    var focus = TOOLS.homeFocus(p), fh = (focus.match(/href="([^"]+)"/) || [])[1];
    var sets = homeSets(p, focus), si = Math.min(homeSet, sets.length - 1), first = sets[0][1].map(function (x) { return x[0]; });
    if (first.indexOf(fh) < 0 || state.stage === "postpartum") h += focus; // already the first card: don't show it twice
    if (sets.length > 1) h += '<div class="ctabs" role="group">' + sets.map(function (s, i) { return '<button type="button" data-set="' + i + '" aria-pressed="' + (i === si) + '">' + s[0] + "</button>"; }).join("") + "</div>";
    h += '<nav class="cgrid" aria-label="' + TOOLS.tt("tools") + '">' + sets[si][1].map(objCard).join("") + "</nav>" + TOOLS.todayStrip();
    h += installBanner() + testBanner();
    return h + "</div>";
  };
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-set]"); if (b) { homeSet = +b.getAttribute("data-set"); render(); var n = app.querySelector('[data-set="' + homeSet + '"]'); if (n) n.focus({ preventScroll: true }); } });

  // Search: weeks, tools, topics, scans, tablets and complications by title, in the chosen language. Nothing leaves the phone.
  var searchQ = "";
  function searchIndex() {
    var out = [], D = CL(), tt = TOOLS.tt, p = preg(), add = function (title, href, kind) { if (title) out.push([String(title), href, kind || ""]); };
    add(tt("qaDanger"), "#symptoms"); add(t("symChecker"), "#symptoms");
    TOOLS.quickList(p).forEach(function (x) { if (x[0] !== "#symptoms") add(x[1], x[0]); });
    if (GROW) add(GROW.T("dietT"), "#diet"); if (CARD) { add(CARD.T("hubT"), "#card"); add(CARD.T("planT"), "#plan"); }
    add(tt("weeksT"), "#journey"); add(t("profile"), "#profile"); add(isMom() ? pt("careLinkMom") : pt("linkT"), "#link");
    Object.keys(SECTIONS).forEach(function (k) { add(secTitle(k), "#learn/" + k); });
    var cx = (window.CX_TEXT[state.lang] || window.CX_TEXT.en).items; Object.keys(cx).forEach(function (k) { add(cx[k].t, "#cx/" + k, secTitle("complications")); });
    D.scans.forEach(function (x) { add(x.t, "#learn/scans", secTitle("scans")); }); D.tablets.forEach(function (x) { add(x.t, "#learn/tablets", secTitle("tablets")); });
    for (var w = 4; w <= 42; w++) add(t("week") + " " + w, "#week/" + w, D.sizes[w] || "");
    var seen = {}; return out.filter(function (x) { var k = x[0] + x[1]; if (seen[k]) return false; seen[k] = 1; return true; });
  }
  function searchResults() {
    var q = searchQ.trim().toLowerCase(), all = searchIndex();
    var hit = q ? all.filter(function (x) { return (x[0] + " " + x[2]).toLowerCase().indexOf(q) >= 0; }) : all.filter(function (x) { return x[1].indexOf("#week/") < 0 && !x[2]; });
    var chat = ASK ? '<a class="card srow" href="#ask"><span class="grow"><span class="b block">' + esc(ASK.T().title) + '</span><span class="muted small block">' + esc(ASK.T().sub) + '</span></span><span class="chev" aria-hidden="true">›</span></a>' : "";
    if (!hit.length) return '<p class="card dim">' + t("searchNone") + "</p>" + chat;
    return hit.slice(0, 30).map(function (x) { return '<a class="card srow" href="' + x[1] + '"><span class="grow"><span class="b block">' + esc(x[0]) + "</span>" + (x[2] ? '<span class="muted small block">' + esc(x[2]) + "</span>" : "") + '</span><span class="chev" aria-hidden="true">›</span></a>'; }).join("");
  }
  views.search = function () {
    return header(t("searchT"), "home") + '<div class="pad stack"><label class="csearch big1">' + icon("search", 20) + '<span class="sr">' + t("searchT") + '</span><input id="q" type="search" autocomplete="off" placeholder="' + t("searchPh") + '" value="' + esc(searchQ) + '"></label><div id="qres" class="stack" aria-live="polite">' + searchResults() + "</div></div>";
  };
  document.addEventListener("input", function (e) { if (e.target.id !== "q") return; searchQ = e.target.value; document.getElementById("qres").innerHTML = searchResults(); });
  function tile(href, ic, x) { var title = esc(x[0]), sub = esc(x[1]); return '<a class="card tile" href="' + href + '">' + icon(ic, 24, "ic teal") + '<p class="b">' + title + '</p><p class="muted small">' + sub + "</p></a>"; }

  views.journey = function () {
    var p = preg(), cur = p ? p.week : -1;
    var h = header(TOOLS.tt("weeksT"), "learn") + '<div class="pad stack">' + note() + '<a class="card" href="#learn/prepregnancy"><p class="b">' + t("beforePreg") + '</p><p class="muted">' + t("beforePregSub") + '</p></a>';
    CL().weeks.forEach(function (r) {
      var on = cur >= r.from && cur <= r.to;
      h += '<a class="card' + (on ? " current" : "") + '" href="#week/' + r.from + '"><p class="b">' + t("weeksLbl") + " " + r.from + "–" + r.to + (on ? " · " + t("youHere") : "") + '</p><p class="muted">' + esc(r.todo) + "</p></a>";
    });
    return h + '<a class="card" href="#learn/postpartum"><p class="b">' + t("afterBirth") + '</p><p class="muted">' + t("afterBirthSub") + '</p></a></div>';
  };

  views.week = function (arg) {
    var w = Math.max(4, Math.min(42, parseInt(arg, 10) || 4));
    var info = weekInfo(w);
    var chips = "";
    for (var i = Math.max(4, w - 2); i <= Math.min(42, w + 2); i++) chips += '<a class="chip' + (i === w ? " on" : "") + '" href="#week/' + i + '">' + i + "</a>";
    if (!isMom()) {
      var pw = PT.week(state.lang, w) || {};
      return header(t("week") + " " + w, "journey") +
        '<div class="pad stack"><nav class="chips" aria-label="' + t("chooseWeek") + '">' + chips + '</nav><div class="wkhero">' + blob('<span class="bart">' + window.AMMA_FRUIT(w, 200) + "</span>", Math.min(100, Math.round(w / 40 * 100))) + "</div>" + note() +
        '<section class="card note"><h2 class="cap">' + pt("howHelp") + "</h2><p>" + esc(pw.help) + "</p></section>" +
        '<section class="card"><h2 class="cap">' + pt("herBody") + "</h2><p>" + esc(pw.her) + "</p></section>" +
        (CL().sizes[w] ? '<section class="card"><h2 class="cap">' + t("yourBaby") + "</h2><p>" + esc(tf("sizeWeek", { x: CL().sizes[w] })) + " " + esc(info.baby) + "</p></section>" : "") + (GROW ? GROW.sizeCard(w) : "") +
        '<section class="card"><h2 class="cap">' + pt("atClinic") + "</h2><p>" + esc(info.todo) + "</p></section>" +
        '<a class="card danger" href="#symptoms"><h2 class="b">' + t("seeDoctor") + '</h2><p class="small">' + t("seeDoctorText") + "</p></a>" +
        TOOLS.weekCards(w) + '<p class="muted small">' + pt("draft") + "</p></div>";
    }
    return header(t("week") + " " + w, "journey") +
      '<div class="pad stack"><nav class="chips" aria-label="' + t("chooseWeek") + '">' + chips + '</nav><div class="wkhero">' + blob('<span class="bart">' + window.AMMA_FRUIT(w, 200) + "</span>", Math.min(100, Math.round(w / 40 * 100))) + "</div>" + note() +
      (CL().sizes[w] ? '<section class="card"><h2 class="cap">' + t("yourBaby") + "</h2><p>" + esc(tf("sizeWeek", { x: CL().sizes[w] })) + " " + esc(info.baby) + "</p></section>" : "") + (GROW ? GROW.sizeCard(w) : "") +
      '<section class="card"><h2 class="cap">' + t("yourBody") + '</h2><p>' + esc(info.body) + "</p></section>" +
      '<section class="card note"><h2 class="cap">' + t("todoNow") + '</h2><p>' + esc(info.todo) + "</p></section>" + (GROW ? GROW.dietRow() : "") +
      '<div class="grid2"><section class="card ok"><h2 class="b">' + t("usuallyNormal") + '</h2><p class="small">' + esc((I.SYMPTOMS[state.lang] || C.symptoms).green.slice(0, 3).join(", ")) + '</p></section>' +
      '<a class="card danger" href="#symptoms"><h2 class="b">' + t("seeDoctor") + '</h2><p class="small">' + t("seeDoctorText") + '</p></a></div>' +
      (!PAID || state.premium ? '<a class="card row" href="#learn/exercises">' + icon("run", 24, "ic teal") + '<div><p class="b">' + t("exStage") + '</p><p class="muted">' + t("exStageSub") + '</p></div></a>' : locked("Exercises and videos for this week")) +
      TOOLS.weekCards(w) + "</div>";
  };

  var SECTIONS = {
    prepregnancy: { title: "Before pregnancy", free: true },
    scans: { title: "Scans & tests", free: false },
    tablets: { title: "Tablets & vaccines", free: false },
    exercises: { title: "Safe exercises", free: false },
    complications: { title: "Complications explained", free: false },
    postpartum: { title: "After birth", free: false }
  };

  function secTitle(k) { return t("secs")[Object.keys(SECTIONS).indexOf(k)]; }
  views.learn = function (arg) {
    if (arg && SECTIONS[arg]) return section(arg);
    var h = appbar() + header(TOOLS.tt("navGuide")) + '<div class="pad stack">' + note();
    if (state.stage !== "planning") h += '<a class="card row guidehero" href="#journey">' + icon("cal", 22, "ic teal") + '<div class="grow"><p class="b">' + TOOLS.tt("weeksT") + '</p><p class="muted small">' + TOOLS.tt("weeksSub") + '</p></div><span class="chev" aria-hidden="true">›</span></a>';
    if (CARD) h += CARD.guideRow();
    if (GROW) h += GROW.dietRow();
    Object.keys(SECTIONS).forEach(function (k) {
      var s = SECTIONS[k], open = !PAID || s.free || state.premium;
      h += '<a class="card row" href="#learn/' + k + '">' + icon(open ? "book" : "lock", 22, "ic teal") + '<div class="grow"><p class="b">' + secTitle(k) + '</p></div>' + (!PAID ? "" : s.free ? '<span class="pill free">FREE</span>' : open ? "" : '<span class="pill">' + t("premium") + "</span>") + "</a>";
    });
    h += '<a class="card row" href="#symptoms">' + icon("warn", 22, "ic red") + '<div class="grow"><p class="b">' + t("symChecker") + '</p></div></a>';
    return h + (C.reviewer ? '<p class="muted small">' + t("reviewed") + " " + esc(C.reviewer) + ".</p>" : "") + '<p class="muted small">' + t("disc") + ' <a href="#privacy">' + t("pvLink") + "</a></p></div>";
  };

  // ---------- YouTube video cards (open on YouTube; nothing loads until tapped) ----------
  ICON.play = '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>';
  function videoCards(list) {
    if (!list || !list.length) return "";
    var L = state.lang || "en";
    list = list.slice().sort(function (a, b) { return (b.lang === L) - (a.lang === L); });
    return '<div class="vlist">' + list.map(function (v) {
      return '<div class="vcard"><span class="vthumb" aria-hidden="true">' + icon("play", 26) + "</span><div class=\"grow\">" +
        '<p class="b">' + esc(v.t[L] || v.t.en) + '</p><p class="small muted">' + esc(v.d[L] || v.d.en) + "</p>" +
        '<p class="vmeta"><span class="pill">' + t("vLang")[v.lang] + "</span> " + esc(v.src) + "</p>" +
        '<a class="btn vbtn" href="' + esc(v.url) + '" target="_blank" rel="noopener">' + (v.playlist ? t("watchList") : t("watch")) + (navigator.onLine === false ? " · " + t("vNet") : "") + "</a></div></div>";
    }).join("") + '<p class="muted small">' + t("vData") + "</p></div>";
  }
  function videoBlock(list) { return list && list.length ? '<section class="stack"><h2 class="cap">' + t("videos") + "</h2>" + videoCards(list) + "</section>" : ""; }

  function section(k) {
    var s = SECTIONS[k], D = CL(), h = header(secTitle(k), "learn") + '<div class="pad stack">' + note();
    var items = [];
    if (k === "prepregnancy") items = D.prePregnancy.map(function (x) { return [x.t, "<p>" + esc(x.d) + "</p>"]; });
    if (k === "scans") items = D.scans.map(function (x) { return [x.t, '<p class="muted">' + t("when") + " " + esc(x.when) + "</p><p>" + esc(x.why) + '</p><p class="small"><b>' + t("prep") + "</b> " + esc(x.prep) + "</p>"]; });
    if (k === "tablets") items = D.tablets.map(function (x) { return [x.t, "<p><b>" + t("why") + "</b> " + esc(x.why) + "</p><p><b>" + t("how") + "</b> " + esc(x.how) + "</p>" + (x.note ? '<p class="small">' + esc(x.note) + "</p>" : "")]; });
    if (k === "exercises") items = D.exercises.map(function (x) { return [x.tri, "<ul>" + x.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" + videoCards((window.VIDEOS.exercises || [])[D.exercises.indexOf(x)])]; });
    if (k === "exercises") h += '<div class="hint">' + icon("alert", 22) + "<p>" + t("vSafety") + "</p></div>";
    // Complications: illustrated one-page guides (js/cx.js); the old text list stays in content*.js as a fallback
    if (k === "complications" && CX) h += CX.list(CARD ? CARD.forYou() : []);
    else if (k === "complications") items = D.complications.map(function (x) { return [x.t, "<p>" + esc(x.d) + '</p><p class="redtext"><b>' + t("getHelp") + "</b> " + esc(x.see) + "</p>"]; });
    if (k === "postpartum") items = D.postpartum.map(function (x) { return [x.t, "<p>" + esc(x.d) + "</p>"]; });

    var open = !PAID || s.free || state.premium;
    items.forEach(function (it, i) {
      if (open || i === 0) h += '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(it[0]) + "</summary>" + it[1] + "</details>";
      else h += '<div class="card dim row">' + icon("lock", 18) + "<p class=\"b\">" + esc(it[0]) + "</p></div>";
    });
    if (!open) h += locked("Unlock all " + items.length + " topics");
    if (open && k !== "exercises" && window.VIDEOS) h += videoBlock(window.VIDEOS[k]);
    return h + "</div>";
  }

  // Week-by-week tools (js/tools.js): kick counter, contraction timer, danger signs, reminders
  var TOOLS = window.AmmaTools({
    state: function () { return state; }, appbar: function () { return appbar(); }, save: save, t: t, esc: esc, icon: icon, header: header, render: function () { render(); },
    preg: preg, fmt: fmt, today: today, dkey: dkey, parseDate: parseDate, C: C
  });
  Object.assign(views, TOOLS.views);
  var CX = window.AmmaCX && window.CX_TEXT ? window.AmmaCX({ lang: function () { return state.lang || "en"; }, esc: esc, icon: icon, header: header }) : null;
  views.cx = function (arg) { return CX ? CX.page(arg) : views.learn("complications"); };
  window.MACARE_CX = CX;
  // "My pregnancy card" companion (js/card.js): explain the FHB card, card colour + risks, birth plan
  var CARD = window.AmmaCard && window.CARD_TEXT ? window.AmmaCard({ state: function () { return state; }, save: save, render: function () { render(); }, esc: esc, icon: icon, header: header, preg: preg, fmt: fmt, dkey: dkey, parseDate: parseDate }) : null;
  window.MACARE_CARD = CARD;
  if (CARD) Object.assign(views, CARD.views);
  // IVF due date, baby size by week, food plan (js/grow.js)
  var GROW = window.AmmaGrow && window.GROW_TEXT ? window.AmmaGrow({ state: function () { return state; }, save: save, render: function () { render(); }, esc: esc, icon: icon, header: header, preg: preg, fmt: fmt, dkey: dkey, parseDate: parseDate }) : null;
  if (GROW) Object.assign(views, GROW.views);

  // Ask MaCare, the AI chat (js/ask.js). Hidden until chatUrl is set in js/config.js.
  var ASK = window.AmmaAsk && window.ASK_TEXT ? window.AmmaAsk({ state: function () { return state; }, save: save, render: function () { render(); }, esc: esc, icon: icon, header: header }) : null;
  if (ASK && !ASK.on()) ASK = null;
  window.MACARE_ASK = ASK;
  if (ASK) Object.assign(views, ASK.views);

  views.premium = function () {
    if (state.premium) return header("Full access", "home") + '<div class="pad stack"><section class="card ok"><h2>You have full access</h2><p>Thank you. Everything in the app is unlocked for your whole journey.</p></section></div>';
    var perks = ["Short videos in Sinhala, Tamil and English", "Every scan, test and tablet explained", "Safe exercises for each trimester", "Complications in simple words", "Breastfeeding and newborn care"];
    return header("", "home") + '<div class="pad stack">' +
      '<h1 class="big">Your whole journey, one payment</h1><p class="muted">From planning a baby to 6 months after birth</p>' +
      '<div class="price"><span>LKR 999</span><small>one time · no monthly fees</small></div>' +
      '<ul class="perks">' + perks.map(function (p) { return "<li>" + icon("check", 20, "ic teal") + p + "</li>"; }).join("") + "</ul>" +
      (C.reviewer ? '<p class="muted small">Reviewed by ' + esc(C.reviewer) + "</p>" : "") +
      '<fieldset class="field"><legend>Pay with</legend><label class="opt"><input type="radio" name="pay" checked> Add to my mobile bill (Dialog / Mobitel)</label><label class="opt"><input type="radio" name="pay"> eZ Cash / mCash</label><label class="opt"><input type="radio" name="pay"> Debit or credit card</label></fieldset>' +
      '<button class="btn orange" data-act="unlock">Unlock for LKR 999</button>' +
      '<p class="muted small center">Demo build: payments are not connected yet, so this button unlocks for testing.</p>' +
      '<p class="oktext small center">Danger signs and the symptom checker stay free for every mother.</p></div>';
  };

  // Link: the mother shares her code; the husband or family enters it.
  var linkMsg = "", linkErr = "";
  views.link = function (arg, nameArg) {
    var h = header(isMom() ? pt("shareT") : pt("linkT"), "care") + '<div class="pad stack">';
    if (isMom()) {
      var p = preg(), code = PT.makeCode({ stage: state.stage, edd: p ? dkey(p.edd) : "", admit: state.admitDate || "", babyDob: state.babyDob });
      h += '<p class="muted">' + pt("shareSub") + "</p>";
      if (!code || (state.stage !== "pregnant" && state.stage !== "postpartum")) return h + '<a class="card" href="#profile"><p>' + pt("needDates") + "</p></a></div>";
      var url = location.href.split("#")[0] + "#link/" + code + (state.name ? "/" + encodeURIComponent(state.name) : "");
      h += '<section class="card center"><p class="cap">' + pt("yourCode") + '</p><p class="bigcode">' + code + "</p></section>" +
        '<a class="btn primary" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(pt("waMsg", { c: code, u: url })) + '">' + icon("phone", 20) + " " + pt("shareWa") + "</a>" +
        '<button class="btn ghost" type="button" data-copy="' + code + '">' + pt("copy") + "</button>" +
        '<p class="muted small">' + pt("codeChange") + "</p>";
      return h + "</div>";
    }
    // husband / family: a link like #link/CODE/Name fills the code in for them
    var pre = arg ? String(arg) : "", her = nameArg ? decodeURIComponent(nameArg) : (state.herName || "");
    if (pre && !linkMsg && !linkErr) { var r0 = PT.readCode(pre); if (r0 && r0.code !== state.linkCode) { applyLink(r0, her); save(); linkMsg = r0.stage === "pregnant" ? pt("linkDone", { w: Math.max(0, (preg() || {}).week || 0) }) : pt("linkDoneBaby"); } }
    if (state.linkCode) h += '<section class="card ok"><p class="b">' + (state.herName ? esc(pt("linked", { n: state.herName })) : pt("linkedNoName")) + '</p><p class="muted small">' + state.linkCode + "</p></section>";
    if (linkMsg) h += '<p class="oktext" role="status">' + esc(linkMsg) + "</p>";
    h += '<form id="lk" class="stack"><p class="b">' + (state.linkCode ? pt("relink") : pt("linkSub")) + "</p>" + linkFields(pre && !state.linkCode ? pre : "", her) +
      (linkErr ? '<p class="redtext" role="alert">' + pt(linkErr) + "</p>" : "") + '<button class="btn primary" type="submit">' + pt("linkBtn") + "</button></form>" +
      '<p class="muted small">' + pt("partnerChanged") + "</p>";
    linkMsg = ""; linkErr = "";
    return h + "</div>";
  };
  views.pphelp = function () {
    return header(pt("ppT"), "home") + '<div class="pad stack"><section class="card"><ul class="fplist">' + PT.after(state.lang).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>" +
      '<a class="card danger" href="#symptoms"><h2 class="b">' + t("seeDoctor") + "</h2></a>" + '<p class="muted small">' + pt("draft") + "</p></div>";
  };

  views.profile = function () {
    var p = preg();
    return header(t("profile"), "home") + '<div class="pad stack"><div class="field"><p>' + t("language") + " · භාෂාව · மொழி</p>" + langPicker() + "</div></div>" +
      '<form id="pf" class="pad stack" style="padding-top:0">' +
      '<label class="field">' + t("yourName") + '<input name="name" value="' + esc(state.name) + '"></label>' +
      '<fieldset class="field"><legend>' + pt("roleLbl") + "</legend>" + radio("role", "mother", pt("whoMom")) + radio("role", "partner", pt("whoPartner")) + radio("role", "family", pt("whoFamily")) + "</fieldset>" +
      (!isMom() ? '<label class="field">' + pt("herName") + '<input name="herName" value="' + esc(state.herName || "") + '"></label>' : "") +
      '<fieldset class="field"><legend>' + t("stage") + "</legend>" + radio("stage", "planning", t("planning")) + radio("stage", "pregnant", t("pregnant")) + radio("stage", "postpartum", t("postpartum")) + "</fieldset>" +
      '<fieldset class="field"><legend>' + t("pregDate") + "</legend>" + radio("dateType", "edd", t("edd")) + help("edd") + radio("dateType", "lmp", t("lmp")) + help("lmp") + '<p class="hint small">' + t("eddHint") + '</p><input type="date" name="date" aria-label="' + t("date") + '" value="' + esc(state.date) + '"></fieldset>' + (GROW ? GROW.ivfProfile() : "") +
      (p ? '<p class="muted small">' + t("dueDate") + ": " + fmt(p.edd) + "</p>" : "") +
      '<div class="field"><label class="field">' + t("babyDob") + '<input type="date" name="babyDob" value="' + esc(state.babyDob) + '"></label></div>' +
      '<div class="field"><label class="field">' + t("clinicDate") + '<input type="date" name="clinicDate" value="' + esc(state.clinicDate) + '"></label></div>' +
      '<label class="field">' + t("clinicName") + '<input name="clinicPlace" placeholder="' + t("clinicPh") + '" value="' + esc(state.clinicPlace) + '"></label>' + TOOLS.profileFields() +
      '<button class="btn primary" type="submit">' + t("save") + "</button>" +
      '<button class="btn ghost" type="button" data-act="reset">' + t("deleteData") + "</button></form>" + account() +
      '<div class="pad stack" style="padding-top:0"><a class="card row" href="#feedback">' + icon("q", 22, "ic teal") + '<p class="b grow">' + t("fbTitle") + '</p><span aria-hidden="true">›</span></a>' +
      '<a class="card row" href="#privacy">' + icon("book", 22, "ic teal") + '<p class="b grow">' + t("pvLink") + '</p><span aria-hidden="true">›</span></a><p class="muted small">' + t("disc") + "</p></div>";
  };

  function account() {
    var AU = window.AMMA_AUTH; if (!AU || !AU.on || !AU.user) return "";
    return '<div class="pad" style="padding-top:0"><section class="card signedin"><div><p class="muted small">' + AU.s(state.lang, "signedAs") + '</p><p class="b">' + esc(AU.pretty(AU.user.phoneNumber)) + '</p></div>' +
      '<button class="btn ghost" style="width:auto" type="button" data-act="signout">' + AU.s(state.lang, "signOut") + "</button></section></div>";
  }

  // Pink for a girl, blue for a boy, pink and blue together until then.
  function applyTheme() {
    var th = state.babySex === "girl" || state.babySex === "boy" ? state.babySex : "both";
    document.documentElement.setAttribute("data-theme", th);
    if (!document.documentElement.hasAttribute("data-look")) document.documentElement.setAttribute("data-look", CFG.look || "curve");
    if (!document.documentElement.hasAttribute("data-tint")) document.documentElement.setAttribute("data-tint", CFG.tint || "ocean");
    var m = document.querySelector("meta[name=theme-color]"); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue("--deep").trim();
  }

  // ---------- test launch: feedback, install prompt, privacy ----------
  var CFG = window.AMMA_CONFIG || {}, fbRate = "";
  views.feedback = function () {
    var r = ["fbEasy", "fbOk", "fbHard"].map(function (k) { return '<button type="button" class="langbtn" data-fb="' + k + '" aria-pressed="' + (fbRate === k) + '">' + t(k) + "</button>"; }).join("");
    return header(t("fbTitle"), "profile") + '<div class="pad stack"><p class="b">' + t("fbHow") + '</p><div class="langs">' + r + "</div>" +
      '<label class="field">' + t("fbAsk") + '<textarea id="fbText" rows="5"></textarea></label>' +
      (CFG.feedbackWhatsApp ? '<button class="btn primary" data-fbsend="wa">' + t("fbSendWa") + "</button>" : "") +
      (CFG.feedbackForm ? '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(CFG.feedbackForm) + '">' + t("fbSendForm") + "</a>" : "") +
      (!CFG.feedbackWhatsApp ? '<button class="btn primary" data-fbsend="share">' + t("fbShare") + "</button>" : "") +
      '<p id="fbDone" class="oktext" hidden>' + t("fbThanks") + '</p><p class="muted small">' + t("fbNote") + "</p></div>";
  };
  function fbMessage() {
    var p = preg(), txt = (document.getElementById("fbText") || {}).value || "";
    var ctx = "MaCare " + (CFG.version || "") + " · " + state.lang + " · " + (state.stage === "pregnant" && p ? "week " + p.week : state.stage);
    return "MaCare feedback\n" + (fbRate ? t(fbRate) + "\n" : "") + txt + "\n\n(" + ctx + ")";
  }
  document.addEventListener("click", function (e) {
    var r = e.target.closest && e.target.closest("[data-fb]");
    if (r) { fbRate = r.getAttribute("data-fb"); document.querySelectorAll("[data-fb]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === r)); }); return; }
    var sb = e.target.closest && e.target.closest("[data-fbsend]"); if (!sb) return;
    var msg = fbMessage();
    if (sb.getAttribute("data-fbsend") === "wa") window.open("https://wa.me/" + String(CFG.feedbackWhatsApp).replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank");
    else if (navigator.share) navigator.share({ text: msg }).catch(function () {});
    else window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank");
    var d = document.getElementById("fbDone"); if (d) d.hidden = false;
  });
  views.privacy = function () {
    return header(t("pvTitle"), "profile") + '<div class="pad stack"><section class="card red"><p class="b">' + t("disc") + '</p></section><section class="card"><ul class="fplist">' +
      t("pv").concat([pt("pvLine")], ASK ? [ASK.T().pv] : []).map(function (x) { return "<li>" + esc(x.replace("{del}", t("deleteData"))) + "</li>"; }).join("") + "</ul>" +
      (CFG.contactEmail ? '<p style="margin-top:10px">' + t("pvContact") + ' <a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(CFG.contactEmail) + "</a></p>" : "") + "</section></div>";
  };
  // "Install app" prompt: Android Chrome gives an install event; iPhone needs Share > Add to Home Screen.
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; if ((location.hash || "#home") === "#home") render(); });
  function standalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone; }
  function installBanner() {
    var off = false; try { off = localStorage.getItem("amma_install_off") === "1"; } catch (e) {}
    if (off || standalone()) return "";
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) installEvt = null; // iPhone/iPad never install from a button: show the steps
    if (!installEvt && !ios) return "";
    return '<div class="banner"><span class="toolic">' + icon("baby", 20) + '</span><div class="grow"><p class="b">' + t("inTitle") + '</p><p class="muted small">' + (installEvt ? t("inSub") : t("inIos")) + "</p></div>" +
      (installEvt ? '<button class="btn primary sm" data-act="install">' + t("inBtn") + "</button>" : '<a class="btn primary sm" href="#install">' + IOS[state.lang === "si" || state.lang === "ta" ? state.lang : "en"].btn + "</a>") + '<button class="x" data-act="installOff" aria-label="' + t("inLater") + '">×</button></div>';
  }
  // iPhone: Apple lets no website install itself with a button, so show the steps instead.
  var IOS = {
    en: { btn: "Show me how", title: "Install on iPhone", steps: ["Open this page in Safari. If you opened it from WhatsApp or Facebook, tap ⋯ or the compass, then \"Open in Safari\".", "Tap the Share button {s} at the bottom of the screen. In Chrome it is at the top, in the address bar.", "Scroll down and tap \"Add to Home Screen\".", "Tap \"Add\". MaCare is now on your home screen like an app, and works with no internet."] },
    si: { btn: "කොහොමද බලන්න", title: "iPhone හි ස්ථාපනය", steps: ["මෙම පිටුව Safari හි විවෘත කරන්න. WhatsApp හෝ Facebook තුළින් විවෘත කළා නම්, ⋯ ඔබා \"Open in Safari\" තෝරන්න.", "තිරයේ පහළ ඇති Share බොත්තම {s} ඔබන්න. Chrome හි එය ඉහළ, ලිපින තීරුවේ ඇත.", "පහළට අනුචලනය කර \"Add to Home Screen\" ඔබන්න.", "\"Add\" ඔබන්න. දැන් MaCare ඇප් එකක් ලෙස ඔබේ මුල් තිරයේ ඇති අතර, අන්තර්ජාලය නැතිවද ක්‍රියා කරයි."] },
    ta: { btn: "எப்படி என்று காட்டு", title: "iPhone-இல் நிறுவுதல்", steps: ["இந்தப் பக்கத்தை Safari-இல் திறக்கவும். WhatsApp அல்லது Facebook வழியாகத் திறந்திருந்தால், ⋯ அழுத்தி \"Open in Safari\" என்பதைத் தேர்ந்தெடுக்கவும்.", "திரையின் கீழே உள்ள Share பொத்தானை {s} அழுத்தவும். Chrome-இல் இது மேலே, முகவரிப் பட்டியில் இருக்கும்.", "கீழே உருட்டி \"Add to Home Screen\" அழுத்தவும்.", "\"Add\" அழுத்தவும். இப்போது MaCare செயலி போல உங்கள் முகப்புத் திரையில் இருக்கும், இணையம் இல்லாமலும் இயங்கும்."] }
  };
  var SHARE_IC = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Share" style="vertical-align:-4px"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  views.install = function () {
    var x = IOS[state.lang === "si" || state.lang === "ta" ? state.lang : "en"];
    return header(x.title, "home") + '<div class="pad stack"><section class="card"><ol class="fplist">' + x.steps.map(function (st) { return "<li>" + esc(st).replace("{s}", SHARE_IC) + "</li>"; }).join("") + "</ol></section></div>";
  };
  function testBanner() { return CFG.testMode ? '<a class="testbar" href="#feedback">' + icon("q", 18) + " " + t("fbBanner") + " ›</a>" : ""; }

  // ---------- router ----------
  var app = document.getElementById("app"), nav = document.getElementById("nav");
  // Which bottom tab each screen belongs to: Home, Track, Guide (learn), Care.
  var TAB_OF = { track: "track", kicks: "track", contractions: "track", quick: "track", feeds: "track", bag: "track",
    learn: "learn", journey: "learn", week: "learn", cx: "learn", card: "learn", plan: "care", diet: "learn", size: "learn",
    care: "care", ask: "care", link: "care", pphelp: "care", symptoms: "care", reminders: "care", fp: "care", born: "care", profile: "care", feedback: "care", privacy: "care", premium: "care" };
  var lastHash = null, enterT = 0, lastTap = null;
  // the week ring's % counts up as the ring fills
  function countUp() {
    var b = app.querySelector(".ring2 .ringtxt b"); if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var to = parseInt(b.textContent, 10), t0 = performance.now(); if (!(to > 0)) return;
    (function step(t) { var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(to * e) + "%"; if (k < 1 && b.isConnected) requestAnimationFrame(step); })(t0);
  }
  // remember what was tapped, so the new copy of it (after the screen redraws) can play its little "done" animation
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-tool],[data-sign]"); if (!el) return;
    var sel = el.hasAttribute("data-sign") ? '[data-sign="' + el.getAttribute("data-sign") + '"]' : '[data-tool="' + el.getAttribute("data-tool") + '"]' + (el.hasAttribute("data-v") ? '[data-v="' + el.getAttribute("data-v") + '"]' : "");
    setTimeout(function () {
      var n = document.querySelector(sel); if (n) { n.classList.remove("just"); void n.offsetWidth; n.classList.add("just"); }
      if (sel.indexOf('"kick"]') > 0) { var c = document.querySelector(".count"); if (c) c.classList.add("just"); }
    }, 0);
  }, true);
  function render() {
    var hash = location.hash.replace(/^#/, "") || "home";
    var parts = hash.split("/"), name = parts[0], arg = parts[1];
    var AU = window.AMMA_AUTH;
    if (AU && AU.on && !AU.user) {
      app.innerHTML = AU.view(state.lang, { langPicker: langPicker(), stages: [["planning", t("planning")], ["pregnant", t("pregnant")], ["postpartum", t("postpartum")]] }); nav.hidden = true; nav.innerHTML = "";
      document.documentElement.lang = state.lang || "en"; AU.wire(); wire("login"); return;
    }
    if (!state.stage && name === "link" && arg) { pendingLink = { code: arg, herName: parts[2] ? decodeURIComponent(parts[2]) : "" }; draft = null; }
    if (!state.stage && name !== "onboarding") { location.replace("#onboarding"); return; }
    if (name === "premium" && !PAID) name = "home";
    applyTheme();
    var v = views[name] || views.home;
    app.innerHTML = v(arg, parts[2]);
    // tall coloured curve behind the top of the main screens; other screens get a coloured header band
    app.classList.toggle("deep", ["track", "care", "week", "journey"].indexOf(name) >= 0 || (name === "learn" && !arg));
    if (window.MACARE_PHOTOS) window.MACARE_PHOTOS.apply(app);
    var wv = app.querySelector(".wvid video"); if (wv) { wv.muted = true; var pl = wv.play(); if (pl && pl.catch) pl.catch(function () {}); }
    document.documentElement.lang = state.lang || "en";
    nav.hidden = name === "onboarding";
    var tab = TAB_OF[name] || "home";
    nav.innerHTML = [["home", t("home"), "home"], ["track", TOOLS.tt("navTrack"), "pulse"], ["learn", TOOLS.tt("navGuide"), "book"], ["care", TOOLS.tt("navCare"), "heart"]].map(function (n) {
      return '<a href="#' + n[0] + '"' + (tab === n[0] ? ' aria-current="page"' : "") + ">" + icon(n[2], 22) + "<span>" + n[1] + "</span></a>";
    }).join("");
    // a new screen scrolls to the top and plays its gentle entry; a tick on the same screen keeps its place
    var entering = hash !== lastHash; lastHash = hash;
    if (entering) { window.scrollTo(0, 0); app.classList.add("enter"); clearTimeout(enterT); enterT = setTimeout(function () { app.classList.remove("enter"); }, 1600); countUp(); }
    else app.classList.remove("enter");
    app.classList.toggle("homefit", name === "home");
    if (name === "home") fitHome();
    netNote();
    wire(name);
    if (CARD) CARD.after();
  }

  // Home should fit one screen with no scrolling: step down to .tight, then .tighter, if a short phone needs it.
  function fitHome() {
    var home = app.querySelector(".home"); if (!home) return;
    function fits() { var top = nav.hidden ? window.innerHeight : nav.getBoundingClientRect().top - 14; return home.getBoundingClientRect().bottom + 4 <= top; }
    if (!fits()) home.classList.add("tight");
    if (!fits()) home.classList.add("tighter");
    if (!fits()) home.classList.add("tightest");
    if (!fits()) app.classList.remove("homefit"); // very small screen: let it scroll rather than hide anything under the tabs
  }
  window.addEventListener("resize", function () { if ((location.hash || "#home").replace("#", "") === "home") { var hm = app.querySelector(".home"); if (hm) { hm.classList.remove("tight", "tighter", "tightest"); app.classList.add("homefit"); fitHome(); } } });

  function formData(f) { var o = {}; new FormData(f).forEach(function (v, k) { o[k] = v; }); return o; }
  function wire(name) {
    var ob = document.getElementById("ob");
    if (ob) wireOb(ob);
    var lk = document.getElementById("lk");
    if (lk) lk.addEventListener("submit", function (e) {
      e.preventDefault(); var f = formData(lk), r = PT.readCode(f.code);
      if (!r) { linkErr = "badCode"; return render(); }
      applyLink(r, f.herName); save();
      linkMsg = r.stage === "pregnant" ? pt("linkDone", { w: Math.max(0, (preg() || {}).week || 0) }) : pt("linkDoneBaby");
      if (location.hash !== "#link") location.hash = "#link"; else render();
    });
    app.querySelectorAll("[data-copy]").forEach(function (b) { b.addEventListener("click", function () {
      var c = b.getAttribute("data-copy"); try { navigator.clipboard.writeText(c).then(function () { b.textContent = pt("copied"); }); } catch (e) {} }); });
    var pf = document.getElementById("pf");
    if (pf) pf.addEventListener("submit", function (e) { e.preventDefault(); Object.assign(state, formData(pf)); delete state.ivfpDate; delete state.ivfpDay; save(); location.hash = "#home"; });
    app.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "lang") { if (window.AMMA_AUTH && window.AMMA_AUTH.keep) window.AMMA_AUTH.keep(); var f = document.getElementById("pf"); if (f) Object.assign(state, formData(f)); state.lang = b.getAttribute("data-v"); save(); render(); return; }
        if (a === "install" && installEvt) { installEvt.prompt(); installEvt = null; return; }
        if (a === "installOff") { try { localStorage.setItem("amma_install_off", "1"); } catch (e) {} render(); return; }
        if (a === "unlock") { state.premium = true; save(); render(); }
        if (a === "kick") { state.kicks.push(dkey(new Date()) + "T" + new Date().toTimeString().slice(0, 8)); state.kicks = state.kicks.slice(-500); save(); render(); }
        if (a === "kickreset") { var k = dkey(new Date()); state.kicks = state.kicks.filter(function (x) { return x.slice(0, 10) !== k; }); save(); render(); }
        if (a === "signout" && b.getAttribute("data-sure") !== "1") { b.setAttribute("data-sure", "1"); b.textContent = window.AMMA_AUTH.s(state.lang, "signOutSure"); return; }
        if (a === "signout") { window.AMMA_AUTH.signOut(); return; }
        if (a === "reset" && b.getAttribute("data-sure") !== "1") { b.setAttribute("data-sure", "1"); b.textContent = t("tapAgain"); return; }
        if (a === "reset") { try { localStorage.removeItem(KEY); } catch (e) {} state = Object.assign({}, defaults); draft = null; location.hash = "#onboarding"; }
      });
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-help]"); if (!b) return;
    var box = document.getElementById("h-" + b.getAttribute("data-help")), open = box.hidden;
    box.hidden = !open; b.setAttribute("aria-expanded", String(open));
    b.querySelector("span").textContent = open ? t("hideHelp") : t("help");
  });
  // Small notice when there is no internet; the app keeps working from the phone.
  function netNote() { var o = document.getElementById("offline"); if (!o) return; o.textContent = t("offline"); o.hidden = navigator.onLine !== false; }
  window.addEventListener("online", netNote); window.addEventListener("offline", netNote);
  window.addEventListener("hashchange", render);
  if (window.AMMA_AUTH) {
    // After sign-up, keep the name and stage and ask for the dates next.
    window.AMMA_AUTH.onSignup(function (u) { state.name = u.name; state.stage = u.stage; save(); draft = null; location.hash = "#onboarding"; });
    window.AMMA_AUTH.onChange(function () { var u = window.AMMA_AUTH.user; if (u && u.name && !state.name) { state.name = u.name; save(); } render(); }); window.AMMA_AUTH.start(); }
  document.addEventListener("macare-look", render); // the preview switches looks without a reload
  render();
  // User count only (no personal data): one tiny ping per phone per day, plus one "new phone" ping the first time.
  // GoatCounter counts visitors without cookies. If offline, it simply tries again next time the app opens.
  function countUse() {
    var code = String(CFG.statsCode || "").replace(/[^a-z0-9-]/gi, ""); if (!code || navigator.onLine === false) return;
    var day = new Date().toISOString().slice(0, 10), seen = {}; try { seen = JSON.parse(localStorage.getItem("amma_ping") || "{}"); } catch (e) {}
    function ping(path, done) { var i = new Image(); i.onload = done; i.src = "https://" + code + ".goatcounter.com/count?p=" + encodeURIComponent(path) + "&t=MaCare&rnd=" + Math.random().toString(36).slice(2); }
    function keep() { try { localStorage.setItem("amma_ping", JSON.stringify(seen)); } catch (e) {} }
    if (!seen.first) ping("/new-phone", function () { seen.first = 1; keep(); });
    if (seen.day !== day) ping("/daily-open", function () { seen.day = day; keep(); });
  }
  setTimeout(countUse, 3000);
  // Service worker: offline copy. When a new version has been saved on the phone, show "Update ready, tap to refresh".
  try {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      var hadSW = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (r) {
        r.update(); document.addEventListener("visibilitychange", function () { if (!document.hidden) r.update(); });
      }).catch(function () {});
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadSW) return; var u = document.getElementById("updbar"); if (!u) return;
        u.textContent = t("updReady"); u.hidden = false; u.onclick = function () { location.reload(); };
      });
    }
  } catch (e) {}
})();
