// Phone number login (Firebase Authentication, SMS one-time code).
// Turned on only when js/firebase-config.js sets window.AMMA_FIREBASE.
//
// SMS limits, to keep costs down (Firebase bills each SMS past 10 a day):
//  - mothers stay signed in on their phone, so they verify only once per phone
//  - Sri Lankan mobile numbers only (+94 7X XXX XXXX)
//  - 60 seconds before a code can be sent again
//  - at most 3 codes per phone (device) in 24 hours
// Also set the SMS region policy in the Firebase console to allow only Sri Lanka.
(function () {
  "use strict";
  var SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
  var LIMIT_KEY = "amma_sms_log", SIGNED_KEY = "amma_signed_in";
  var MAX_PER_DAY = 3, COOLDOWN = 60, DAY = 86400000;

  var S = {
    en: {
      title: "Sign in with your phone", sub: "We will send a 6-digit code by SMS to check it's your number.",
      phone: "Mobile number", send: "Send code", sending: "Sending…",
      codeTitle: "Enter the code", codeSent: "We sent a 6-digit code to {p}.", code: "6-digit code",
      verify: "Verify and continue", verifying: "Checking…", resendIn: "Send again in {s}s", resend: "Send code again", change: "Change number",
      badPhone: "Enter a Sri Lankan mobile number, for example 77 123 4567.",
      badCode: "That code is not right. Please check the SMS and try again.", expired: "That code has expired. Please send a new one.",
      daily: "You have asked for 3 codes today. Please try again tomorrow.", tooMany: "Too many tries. Please wait a while and try again.",
      network: "No connection. Check your internet and try again.", failed: "Something went wrong. Please try again.",
      loading: "Loading…", signedAs: "Signed in as", signOut: "Sign out", signOutSure: "Tap again to sign out",
      note: "We use your number only to sign you in. Your health details stay on this phone."
    },
    si: {
      title: "දුරකථන අංකයෙන් ඇතුල් වන්න", sub: "මෙය ඔබගේ අංකය බව තහවුරු කිරීමට අපි ඉලක්කම් 6ක කේතයක් SMS මගින් එවන්නෙමු.",
      phone: "ජංගම දුරකථන අංකය", send: "කේතය එවන්න", sending: "එවමින්…",
      codeTitle: "කේතය ඇතුළත් කරන්න", codeSent: "{p} අංකයට ඉලක්කම් 6ක කේතයක් එවා ඇත.", code: "ඉලක්කම් 6ක කේතය",
      verify: "තහවුරු කර ඉදිරියට යන්න", verifying: "පරීක්ෂා කරමින්…", resendIn: "තත්පර {s}කින් නැවත එවිය හැක", resend: "කේතය නැවත එවන්න", change: "අංකය වෙනස් කරන්න",
      badPhone: "ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න, උදා: 77 123 4567.",
      badCode: "කේතය වැරදියි. SMS එක පරීක්ෂා කර නැවත උත්සාහ කරන්න.", expired: "කේතය කල් ඉකුත් වී ඇත. අලුත් කේතයක් ඉල්ලන්න.",
      daily: "අද ඔබ කේත 3ක් ඉල්ලා ඇත. කරුණාකර හෙට නැවත උත්සාහ කරන්න.", tooMany: "උත්සාහයන් වැඩියි. ටික වේලාවකින් නැවත උත්සාහ කරන්න.",
      network: "අන්තර්ජාල සම්බන්ධතාවය නැත. පරීක්ෂා කර නැවත උත්සාහ කරන්න.", failed: "යම් දෝෂයක් ඇති විය. නැවත උත්සාහ කරන්න.",
      loading: "පූරණය වෙමින්…", signedAs: "ඇතුල් වී ඇත්තේ", signOut: "ඉවත් වන්න", signOutSure: "ඉවත් වීමට නැවත ඔබන්න",
      note: "ඔබගේ අංකය භාවිතා කරන්නේ ඇතුල් වීමට පමණි. ඔබගේ සෞඛ්‍ය තොරතුරු මෙම දුරකථනයේ පමණක් රැඳේ."
    },
    ta: {
      title: "உங்கள் தொலைபேசி எண்ணுடன் உள்நுழையவும்", sub: "இது உங்கள் எண் என உறுதிப்படுத்த 6 இலக்க குறியீட்டை SMS மூலம் அனுப்புவோம்.",
      phone: "கைபேசி எண்", send: "குறியீட்டை அனுப்பு", sending: "அனுப்புகிறது…",
      codeTitle: "குறியீட்டை உள்ளிடவும்", codeSent: "{p} எண்ணுக்கு 6 இலக்க குறியீடு அனுப்பப்பட்டது.", code: "6 இலக்க குறியீடு",
      verify: "உறுதிசெய்து தொடரவும்", verifying: "சரிபார்க்கிறது…", resendIn: "{s} வினாடிகளில் மீண்டும் அனுப்பலாம்", resend: "மீண்டும் அனுப்பு", change: "எண்ணை மாற்று",
      badPhone: "இலங்கை கைபேசி எண்ணை உள்ளிடவும், உதா: 77 123 4567.",
      badCode: "குறியீடு தவறு. SMS ஐச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.", expired: "குறியீடு காலாவதியானது. புதிய குறியீட்டைக் கேட்கவும்.",
      daily: "இன்று 3 குறியீடுகளைக் கேட்டுவிட்டீர்கள். நாளை மீண்டும் முயற்சிக்கவும்.", tooMany: "அதிக முயற்சிகள். சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
      network: "இணைய இணைப்பு இல்லை. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.", failed: "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
      loading: "ஏற்றுகிறது…", signedAs: "உள்நுழைந்த எண்", signOut: "வெளியேறு", signOutSure: "வெளியேற மீண்டும் அழுத்தவும்",
      note: "உங்கள் எண் உள்நுழைவுக்கு மட்டுமே. உங்கள் சுகாதார விவரங்கள் இந்தத் தொலைபேசியில் மட்டுமே இருக்கும்."
    }
  };

  var A = window.AMMA_AUTH = {
    on: !!window.AMMA_FIREBASE, ready: false, user: null,
    step: "phone", phone: "", msg: "", busy: false
  };
  var listeners = [], auth = null, confirmation = null, verifier = null, timer = null;
  function emit() { listeners.forEach(function (f) { f(); }); }
  A.onChange = function (f) { listeners.push(f); };
  function s(lang, k) { return (S[lang] || S.en)[k] || S.en[k]; }
  A.s = s;
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // ---- SMS limits (per device) ----
  function log() { try { return JSON.parse(localStorage.getItem(LIMIT_KEY) || "[]").filter(function (t) { return Date.now() - t < DAY; }); } catch (e) { return []; } }
  function wait() { var l = log(); return l.length ? Math.max(0, Math.ceil((l[l.length - 1] + COOLDOWN * 1000 - Date.now()) / 1000)) : 0; }
  function record() { var l = log(); l.push(Date.now()); try { localStorage.setItem(LIMIT_KEY, JSON.stringify(l)); } catch (e) {} }
  A._limits = { log: log, wait: wait };

  // "0771234567", "771234567", "+94 77 123 4567" -> "+94771234567"
  function normalise(v) {
    var d = String(v || "").replace(/[^\d]/g, "");
    if (d.indexOf("94") === 0 && d.length === 11) d = d.slice(2);
    if (d.charAt(0) === "0") d = d.slice(1);
    return /^7\d{8}$/.test(d) ? "+94" + d : null;
  }
  A._normalise = normalise;
  function pretty(p) { return p ? p.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, "+94 $1 $2 $3") : ""; }
  A.pretty = pretty;

  // ---- load Firebase ----
  function loadScript(src) { return new Promise(function (ok, bad) { var el = document.createElement("script"); el.src = src; el.onload = ok; el.onerror = bad; document.head.appendChild(el); }); }
  function done(user) {
    A.ready = true; A.user = user;
    try { if (user) localStorage.setItem(SIGNED_KEY, user.phoneNumber || "1"); else localStorage.removeItem(SIGNED_KEY); } catch (e) {}
    emit();
  }
  A.start = function () {
    if (!A.on) { A.ready = true; return; }
    var p = window.firebase ? Promise.resolve() : loadScript(SDK + "firebase-app-compat.js").then(function () { return loadScript(SDK + "firebase-auth-compat.js"); });
    p.then(function () {
      if (!firebase.apps.length) firebase.initializeApp(window.AMMA_FIREBASE);
      auth = firebase.auth();
      auth.onAuthStateChanged(function (u) { done(u ? { phoneNumber: u.phoneNumber, uid: u.uid } : null); });
    }).catch(function () {
      // Offline and the login code could not load: let a mother who signed in before keep using the app.
      var prev = null; try { prev = localStorage.getItem(SIGNED_KEY); } catch (e) {}
      done(prev ? { phoneNumber: prev === "1" ? "" : prev, offline: true } : null);
      if (!prev) { A.msg = "network"; emit(); }
    });
  };

  // ---- view ----
  A.view = function (lang, langPicker) {
    var h = '<div class="pad stack"><div class="hero"><p class="logo">Amma <span>අම්මා · அம்மா</span></p></div>' +
      '<div class="field">' + langPicker + "</div>";
    if (!A.ready) return h + '<p class="muted center">' + s(lang, "loading") + "</p></div>";
    var err = A.msg ? '<p class="redtext" role="alert">' + esc(s(lang, A.msg)) + "</p>" : "";
    if (A.step === "phone") {
      h += '<form id="authPhone" class="stack"><h1 class="big">' + s(lang, "title") + '</h1><p class="muted">' + s(lang, "sub") + "</p>" +
        '<label class="field">' + s(lang, "phone") + '<span class="phonein"><span class="cc">+94</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="77 123 4567" required value="' + esc(A.phone.replace(/^\+94/, "")) + '"></span></label>' +
        err + '<button class="btn primary" type="submit"' + (A.busy ? " disabled" : "") + ">" + s(lang, A.busy ? "sending" : "send") + "</button>";
    } else {
      var w = wait();
      h += '<form id="authCode" class="stack"><h1 class="big">' + s(lang, "codeTitle") + '</h1><p class="muted">' + esc(s(lang, "codeSent").replace("{p}", pretty(A.phone))) + "</p>" +
        '<label class="field">' + s(lang, "code") + '<input name="code" class="codein" inputmode="numeric" autocomplete="one-time-code" pattern="\\d{6}" maxlength="6" required></label>' +
        err + '<button class="btn primary" type="submit"' + (A.busy ? " disabled" : "") + ">" + s(lang, A.busy ? "verifying" : "verify") + "</button>" +
        '<button class="btn ghost" type="button" id="authResend"' + (w ? " disabled" : "") + ">" + (w ? s(lang, "resendIn").replace("{s}", w) : s(lang, "resend")) + "</button>" +
        '<button class="btn ghost" type="button" id="authChange">' + s(lang, "change") + "</button>";
    }
    return h + '<p class="muted small">' + s(lang, "note") + "</p></form></div>";
  };

  function errKey(e) {
    var c = (e && e.code) || "";
    if (c === "auth/invalid-verification-code" || c === "auth/missing-verification-code") return "badCode";
    if (c === "auth/code-expired") return "expired";
    if (c === "auth/invalid-phone-number") return "badPhone";
    if (c === "auth/too-many-requests" || c === "auth/quota-exceeded") return "tooMany";
    if (c === "auth/network-request-failed") return "network";
    return "failed";
  }

  function send() {
    if (log().length >= MAX_PER_DAY) { A.msg = "daily"; emit(); return; }
    if (wait()) { emit(); return; }
    A.busy = true; A.msg = ""; emit();
    try { if (verifier) verifier.clear(); } catch (e) {}
    var box = document.getElementById("recaptcha-box");
    if (!box) { box = document.createElement("div"); box.id = "recaptcha-box"; document.body.appendChild(box); }
    box.innerHTML = '<div id="recaptcha-' + Date.now() + '"></div>';
    verifier = new firebase.auth.RecaptchaVerifier(box.firstChild, { size: "invisible" });
    auth.signInWithPhoneNumber(A.phone, verifier).then(function (c) {
      confirmation = c; record(); A.step = "code"; A.busy = false; emit(); tick();
    }).catch(function (e) { A.busy = false; A.msg = errKey(e); emit(); });
  }
  function tick() {
    clearInterval(timer);
    timer = setInterval(function () {
      var b = document.getElementById("authResend"); if (!b) return clearInterval(timer);
      var w = wait(), lang = document.documentElement.lang || "en";
      b.disabled = !!w; b.textContent = w ? s(lang, "resendIn").replace("{s}", w) : s(lang, "resend");
      if (!w) clearInterval(timer);
    }, 1000);
  }

  A.wire = function () {
    var fp = document.getElementById("authPhone");
    if (fp) fp.addEventListener("submit", function (e) {
      e.preventDefault(); var p = normalise(fp.phone.value);
      if (!p) { A.phone = ""; A.msg = "badPhone"; emit(); return; }
      A.phone = p; send();
    });
    var fc = document.getElementById("authCode");
    if (fc) fc.addEventListener("submit", function (e) {
      e.preventDefault(); var code = fc.code.value.replace(/\D/g, "");
      if (code.length !== 6 || !confirmation) { A.msg = "badCode"; emit(); return; }
      A.busy = true; A.msg = ""; emit();
      confirmation.confirm(code).then(function () { A.busy = false; A.step = "phone"; A.msg = ""; })
        .catch(function (err) { A.busy = false; A.msg = errKey(err); emit(); });
    });
    var r = document.getElementById("authResend"); if (r) r.addEventListener("click", send);
    var ch = document.getElementById("authChange"); if (ch) ch.addEventListener("click", function () { A.step = "phone"; A.msg = ""; confirmation = null; emit(); });
    var code = document.querySelector("#authCode input[name=code]"); if (code && !A.busy) code.focus();
  };

  A.signOut = function () { A.step = "phone"; A.msg = ""; if (auth) return auth.signOut(); done(null); };
})();
