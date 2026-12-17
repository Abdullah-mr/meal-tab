// Accounts: sign up once with an SMS code, then log in with phone number + password.
// Uses Firebase Authentication. Turned on only when js/firebase-config.js sets window.AMMA_FIREBASE.
//
// How it works:
//  - Sign up: name, mobile number, password and stage. An SMS code checks the number once.
//    The password is then attached to the same account (as <number>@amma.invalid, never emailed).
//  - Log in: mobile number + password. No SMS, so no cost.
//  - Forgot password: an SMS code checks the number again, then a new password is set.
//  - Mothers stay signed in on their phone until they sign out.
// SMS limits, to keep costs down (Firebase bills each SMS past 10 a day):
//  - Sri Lankan mobile numbers only (+94 7X XXX XXXX)
//  - 60 seconds before a code can be sent again, at most 3 codes per phone in 24 hours
// Also set the SMS region policy in the Firebase console to allow only Sri Lanka.
(function () {
  "use strict";
  var SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
  var LIMIT_KEY = "amma_sms_log", SIGNED_KEY = "amma_signed_in";
  var MAX_PER_DAY = 3, COOLDOWN = 60, DAY = 86400000, MIN_PW = 6;

  var S = {
    en: {
      loginTitle: "Log in", loginSub: "Use your mobile number and password.", phone: "Mobile number", password: "Password",
      login: "Log in", loggingIn: "Logging in…", noAccount: "New here? Create an account", forgot: "Forgot password?",
      signupTitle: "Create your account", signupSub: "We will send one SMS code to check your number. After that you log in with your password.",
      name: "Your name", newPw: "Choose a password", pwHint: "At least 6 letters or numbers", stage: "Where are you now?",
      signup: "Send code and create account", haveAccount: "Already have an account? Log in",
      resetTitle: "Reset your password", resetSub: "We will send an SMS code to your number, then you can set a new password.", resetBtn: "Send code", newPw2: "New password",
      sending: "Sending…", codeTitle: "Enter the code", codeSent: "We sent a 6-digit code to {p}.", code: "6-digit code",
      verify: "Verify", verifying: "Checking…", resendIn: "Send again in {s}s", resend: "Send code again", back: "Back",
      badPhone: "Enter a Sri Lankan mobile number, for example 77 123 4567.", badName: "Please enter your name.",
      shortPw: "Password must be at least 6 letters or numbers.", noStage: "Please choose where you are now.",
      badLogin: "Wrong number or password. Try again, or tap \"Forgot password?\".",
      exists: "This number already has an account. Please log in.",
      badCode: "That code is not right. Please check the SMS and try again.", expired: "That code has expired. Please send a new one.",
      daily: "You have asked for 3 codes today. Please try again tomorrow.", tooMany: "Too many tries. Please wait a while and try again.",
      network: "No connection. Check your internet and try again.", failed: "Something went wrong. Please try again.",
      pwChanged: "Password changed.", loading: "Loading…", signedAs: "Signed in as", signOut: "Sign out", signOutSure: "Tap again to sign out",
      note: "We use your number only for your account. Your health details stay on this phone."
    },
    si: {
      loginTitle: "ඇතුල් වන්න", loginSub: "ඔබගේ ජංගම අංකය සහ මුරපදය භාවිතා කරන්න.", phone: "ජංගම දුරකථන අංකය", password: "මුරපදය",
      login: "ඇතුල් වන්න", loggingIn: "ඇතුල් වෙමින්…", noAccount: "අලුත් ද? ගිණුමක් සාදන්න", forgot: "මුරපදය අමතක ද?",
      signupTitle: "ඔබගේ ගිණුම සාදන්න", signupSub: "ඔබගේ අංකය තහවුරු කිරීමට අපි එක් SMS කේතයක් එවන්නෙමු. ඉන්පසු මුරපදයෙන් ඇතුල් විය හැක.",
      name: "ඔබගේ නම", newPw: "මුරපදයක් තෝරන්න", pwHint: "අකුරු හෝ ඉලක්කම් අවම 6ක්", stage: "ඔබ දැන් සිටින්නේ කොහේද?",
      signup: "කේතය එවා ගිණුම සාදන්න", haveAccount: "දැනටමත් ගිණුමක් තිබේද? ඇතුල් වන්න",
      resetTitle: "මුරපදය නැවත සකසන්න", resetSub: "අපි ඔබගේ අංකයට SMS කේතයක් එවන්නෙමු. ඉන්පසු අලුත් මුරපදයක් දිය හැක.", resetBtn: "කේතය එවන්න", newPw2: "අලුත් මුරපදය",
      sending: "එවමින්…", codeTitle: "කේතය ඇතුළත් කරන්න", codeSent: "{p} අංකයට ඉලක්කම් 6ක කේතයක් එවා ඇත.", code: "ඉලක්කම් 6ක කේතය",
      verify: "තහවුරු කරන්න", verifying: "පරීක්ෂා කරමින්…", resendIn: "තත්පර {s}කින් නැවත එවිය හැක", resend: "කේතය නැවත එවන්න", back: "ආපසු",
      badPhone: "ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න, උදා: 77 123 4567.", badName: "කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.",
      shortPw: "මුරපදයේ අකුරු හෝ ඉලක්කම් අවම 6ක් තිබිය යුතුය.", noStage: "කරුණාකර ඔබ දැන් සිටින තැන තෝරන්න.",
      badLogin: "අංකය හෝ මුරපදය වැරදියි. නැවත උත්සාහ කරන්න, නැතහොත් \"මුරපදය අමතක ද?\" ඔබන්න.",
      exists: "මෙම අංකයට දැනටමත් ගිණුමක් ඇත. කරුණාකර ඇතුල් වන්න.",
      badCode: "කේතය වැරදියි. SMS එක පරීක්ෂා කර නැවත උත්සාහ කරන්න.", expired: "කේතය කල් ඉකුත් වී ඇත. අලුත් කේතයක් ඉල්ලන්න.",
      daily: "අද ඔබ කේත 3ක් ඉල්ලා ඇත. කරුණාකර හෙට නැවත උත්සාහ කරන්න.", tooMany: "උත්සාහයන් වැඩියි. ටික වේලාවකින් නැවත උත්සාහ කරන්න.",
      network: "අන්තර්ජාල සම්බන්ධතාවය නැත. පරීක්ෂා කර නැවත උත්සාහ කරන්න.", failed: "යම් දෝෂයක් ඇති විය. නැවත උත්සාහ කරන්න.",
      pwChanged: "මුරපදය වෙනස් කළා.", loading: "පූරණය වෙමින්…", signedAs: "ඇතුල් වී ඇත්තේ", signOut: "ඉවත් වන්න", signOutSure: "ඉවත් වීමට නැවත ඔබන්න",
      note: "ඔබගේ අංකය භාවිතා කරන්නේ ඔබගේ ගිණුම සඳහා පමණි. ඔබගේ සෞඛ්‍ය තොරතුරු මෙම දුරකථනයේ පමණක් රැඳේ."
    },
    ta: {
      loginTitle: "உள்நுழைக", loginSub: "உங்கள் கைபேசி எண்ணையும் கடவுச்சொல்லையும் பயன்படுத்தவும்.", phone: "கைபேசி எண்", password: "கடவுச்சொல்",
      login: "உள்நுழைக", loggingIn: "உள்நுழைகிறது…", noAccount: "புதியவரா? கணக்கை உருவாக்கவும்", forgot: "கடவுச்சொல் மறந்ததா?",
      signupTitle: "உங்கள் கணக்கை உருவாக்கவும்", signupSub: "உங்கள் எண்ணைச் சரிபார்க்க ஒரு SMS குறியீட்டை அனுப்புவோம். அதன் பிறகு கடவுச்சொல்லுடன் உள்நுழையலாம்.",
      name: "உங்கள் பெயர்", newPw: "கடவுச்சொல்லைத் தேர்ந்தெடுக்கவும்", pwHint: "குறைந்தது 6 எழுத்துகள் அல்லது இலக்கங்கள்", stage: "நீங்கள் இப்போது எந்த நிலையில் உள்ளீர்கள்?",
      signup: "குறியீட்டை அனுப்பி கணக்கை உருவாக்கு", haveAccount: "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக",
      resetTitle: "கடவுச்சொல்லை மாற்றவும்", resetSub: "உங்கள் எண்ணுக்கு SMS குறியீட்டை அனுப்புவோம், பின்னர் புதிய கடவுச்சொல்லை அமைக்கலாம்.", resetBtn: "குறியீட்டை அனுப்பு", newPw2: "புதிய கடவுச்சொல்",
      sending: "அனுப்புகிறது…", codeTitle: "குறியீட்டை உள்ளிடவும்", codeSent: "{p} எண்ணுக்கு 6 இலக்க குறியீடு அனுப்பப்பட்டது.", code: "6 இலக்க குறியீடு",
      verify: "உறுதிசெய்", verifying: "சரிபார்க்கிறது…", resendIn: "{s} வினாடிகளில் மீண்டும் அனுப்பலாம்", resend: "மீண்டும் அனுப்பு", back: "பின்செல்",
      badPhone: "இலங்கை கைபேசி எண்ணை உள்ளிடவும், உதா: 77 123 4567.", badName: "உங்கள் பெயரை உள்ளிடவும்.",
      shortPw: "கடவுச்சொல்லில் குறைந்தது 6 எழுத்துகள் அல்லது இலக்கங்கள் இருக்க வேண்டும்.", noStage: "நீங்கள் இப்போது உள்ள நிலையைத் தேர்ந்தெடுக்கவும்.",
      badLogin: "எண் அல்லது கடவுச்சொல் தவறு. மீண்டும் முயற்சிக்கவும், அல்லது \"கடவுச்சொல் மறந்ததா?\" ஐ அழுத்தவும்.",
      exists: "இந்த எண்ணுக்கு ஏற்கனவே கணக்கு உள்ளது. உள்நுழையவும்.",
      badCode: "குறியீடு தவறு. SMS ஐச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.", expired: "குறியீடு காலாவதியானது. புதிய குறியீட்டைக் கேட்கவும்.",
      daily: "இன்று 3 குறியீடுகளைக் கேட்டுவிட்டீர்கள். நாளை மீண்டும் முயற்சிக்கவும்.", tooMany: "அதிக முயற்சிகள். சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
      network: "இணைய இணைப்பு இல்லை. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.", failed: "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
      pwChanged: "கடவுச்சொல் மாற்றப்பட்டது.", loading: "ஏற்றுகிறது…", signedAs: "உள்நுழைந்த எண்", signOut: "வெளியேறு", signOutSure: "வெளியேற மீண்டும் அழுத்தவும்",
      note: "உங்கள் எண் உங்கள் கணக்கிற்கு மட்டுமே. உங்கள் சுகாதார விவரங்கள் இந்தத் தொலைபேசியில் மட்டுமே இருக்கும்."
    }
  };

  // mode: login | signup | reset | code   (purpose of "code": signup | reset)
  var A = window.AMMA_AUTH = { on: !!window.AMMA_FIREBASE, ready: false, user: null, mode: "login", purpose: "", form: {}, msg: "", busy: false };
  var listeners = [], signupCbs = [], auth = null, confirmation = null, verifier = null, timer = null, pending = null;
  function emit() { listeners.forEach(function (f) { f(); }); }
  A.onChange = function (f) { listeners.push(f); };
  A.onSignup = function (f) { signupCbs.push(f); };
  function s(lang, k) { return (S[lang] || S.en)[k] || S.en[k]; }
  A.s = s;
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // ---- SMS limits (per device) ----
  function log() { try { return JSON.parse(localStorage.getItem(LIMIT_KEY) || "[]").filter(function (t) { return Date.now() - t < DAY; }); } catch (e) { return []; } }
  function wait() { var l = log(); return l.length ? Math.max(0, Math.ceil((l[l.length - 1] + COOLDOWN * 1000 - Date.now()) / 1000)) : 0; }
  function record() { var l = log(); l.push(Date.now()); try { localStorage.setItem(LIMIT_KEY, JSON.stringify(l)); } catch (e) {} }

  // "0771234567", "771234567", "+94 77 123 4567" -> "+94771234567"
  function normalise(v) {
    var d = String(v || "").replace(/[^\d]/g, "");
    if (d.indexOf("94") === 0 && d.length === 11) d = d.slice(2);
    if (d.charAt(0) === "0") d = d.slice(1);
    return /^7\d{8}$/.test(d) ? "+94" + d : null;
  }
  function pretty(p) { return p ? p.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, "+94 $1 $2 $3") : ""; }
  A.pretty = pretty;
  // The password is stored on the account under a made-up address built from the number; no email is ever sent.
  function emailFor(phone) { return phone.replace("+", "") + "@amma.invalid"; }

  // ---- load Firebase ----
  function loadScript(src) { return new Promise(function (ok, bad) { var el = document.createElement("script"); el.src = src; el.onload = ok; el.onerror = bad; document.head.appendChild(el); }); }
  function done(user) {
    A.ready = true; A.user = user;
    try { if (user) localStorage.setItem(SIGNED_KEY, user.phoneNumber || "1"); else localStorage.removeItem(SIGNED_KEY); } catch (e) {}
    emit();
  }
  // Low data: a mother who is already signed in on this phone never downloads the login library again.
  // It is only loaded to log in, sign up, reset a password or sign out.
  function loadSdk() {
    if (auth) return Promise.resolve();
    var p = window.firebase ? Promise.resolve() : loadScript(SDK + "firebase-app-compat.js").then(function () { return loadScript(SDK + "firebase-auth-compat.js"); });
    return p.then(function () {
      if (!firebase.apps.length) firebase.initializeApp(window.AMMA_FIREBASE);
      auth = firebase.auth();
      return new Promise(function (ok) {
        var first = true;
        auth.onAuthStateChanged(function (u) {
          if (first) { first = false; ok(u); }
          if (pending) return; // a sign-up or reset is still being finished
          done(u ? { phoneNumber: u.phoneNumber, uid: u.uid, name: u.displayName || "" } : null);
        });
      });
    });
  }
  A.start = function () {
    if (!A.on) { A.ready = true; return; }
    var prev = null; try { prev = localStorage.getItem(SIGNED_KEY); } catch (e) {}
    if (prev) { A.ready = true; A.user = { phoneNumber: prev === "1" ? "" : prev, local: true }; return; }
    loadSdk().catch(function () { done(null); A.msg = "network"; emit(); });
  };
  // Called before any action that needs Firebase (the login screen buttons).
  function need() { return loadSdk().catch(function (e) { fail("network"); throw e; }); }

  // ---- views ----
  function phoneField(lang) {
    return '<label class="field">' + s(lang, "phone") + '<span class="phonein"><span class="cc">+94</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="77 123 4567" required value="' + esc((A.form.phone || "").replace(/^\+94/, "")) + '"></span></label>';
  }
  function pwField(lang, label, hint, auto) {
    return '<label class="field">' + s(lang, label) + '<input name="password" type="password" autocomplete="' + auto + '" required minlength="' + MIN_PW + '">' + (hint ? '<span class="muted small" style="font-weight:400">' + s(lang, "pwHint") + "</span>" : "") + "</label>";
  }
  function link(id, label, lang) { return '<button type="button" class="linkbtn" data-auth="' + id + '">' + s(lang, label) + "</button>"; }
  function submit(lang, label, busyLabel) { return '<button class="btn primary" type="submit"' + (A.busy ? " disabled" : "") + ">" + s(lang, A.busy ? busyLabel : label) + "</button>"; }

  // opts: { langPicker: html, stages: [[value, label], ...] }
  A.view = function (lang, opts) {
    var h = '<div class="pad stack"><div class="hero"><p class="logo">MaCare <span>අම්මා · அம்மா</span></p></div>' +
      '<div class="field">' + opts.langPicker + "</div>";
    if (!A.ready) return h + '<p class="muted center">' + s(lang, "loading") + "</p></div>";
    var err = A.msg ? '<p class="' + (A.msg === "pwChanged" ? "oktext" : "redtext") + '" role="alert">' + esc(s(lang, A.msg)) + "</p>" : "";
    var m = A.mode;
    if (m === "login") {
      h += '<form id="authForm" data-mode="login" class="stack" novalidate><h1 class="big">' + s(lang, "loginTitle") + '</h1><p class="muted">' + s(lang, "loginSub") + "</p>" +
        phoneField(lang) + pwField(lang, "password", false, "current-password") + err + submit(lang, "login", "loggingIn") +
        link("reset", "forgot", lang) + '<button type="button" class="btn ghost" data-auth="signup">' + s(lang, "noAccount") + "</button>";
    } else if (m === "signup") {
      h += '<form id="authForm" data-mode="signup" class="stack" novalidate><h1 class="big">' + s(lang, "signupTitle") + '</h1><p class="muted">' + s(lang, "signupSub") + "</p>" +
        '<label class="field">' + s(lang, "name") + '<input name="name" required autocomplete="given-name" value="' + esc(A.form.name || "") + '"></label>' +
        phoneField(lang) + pwField(lang, "newPw", true, "new-password") +
        '<fieldset class="field"><legend>' + s(lang, "stage") + "</legend>" + opts.stages.map(function (st) {
          return '<label class="opt"><input type="radio" name="stage" value="' + st[0] + '"' + (A.form.stage === st[0] ? " checked" : "") + "> " + st[1] + "</label>"; }).join("") + "</fieldset>" +
        err + submit(lang, "signup", "sending") + link("login", "haveAccount", lang);
    } else if (m === "reset") {
      h += '<form id="authForm" data-mode="reset" class="stack" novalidate><h1 class="big">' + s(lang, "resetTitle") + '</h1><p class="muted">' + s(lang, "resetSub") + "</p>" +
        phoneField(lang) + pwField(lang, "newPw2", true, "new-password") + err + submit(lang, "resetBtn", "sending") + link("login", "back", lang);
    } else {
      var w = wait();
      h += '<form id="authForm" data-mode="code" class="stack" novalidate><h1 class="big">' + s(lang, "codeTitle") + '</h1><p class="muted">' + esc(s(lang, "codeSent").replace("{p}", pretty(A.form.phone))) + "</p>" +
        '<label class="field">' + s(lang, "code") + '<input name="code" class="codein" inputmode="numeric" autocomplete="one-time-code" pattern="\\d{6}" maxlength="6" required></label>' +
        err + submit(lang, "verify", "verifying") +
        '<button class="btn ghost" type="button" id="authResend"' + (w ? " disabled" : "") + ">" + (w ? s(lang, "resendIn").replace("{s}", w) : s(lang, "resend")) + "</button>" +
        link(A.purpose, "back", lang);
    }
    return h + '<p class="muted small">' + s(lang, "note") + "</p></form></div>";
  };

  function errKey(e) {
    var c = (e && e.code) || "";
    if (c === "auth/invalid-verification-code" || c === "auth/missing-verification-code") return "badCode";
    if (c === "auth/code-expired") return "expired";
    if (c === "auth/invalid-phone-number") return "badPhone";
    if (c === "auth/invalid-credential" || c === "auth/wrong-password" || c === "auth/user-not-found" || c === "auth/invalid-login-credentials" || c === "auth/invalid-email") return "badLogin";
    if (c === "auth/email-already-in-use" || c === "auth/provider-already-linked" || c === "auth/credential-already-in-use") return "exists";
    if (c === "auth/weak-password") return "shortPw";
    if (c === "auth/too-many-requests" || c === "auth/quota-exceeded") return "tooMany";
    if (c === "auth/network-request-failed") return "network";
    return "failed";
  }
  function fail(e) { A.busy = false; A.msg = typeof e === "string" ? e : errKey(e); emit(); }

  function sendCode() {
    if (log().length >= MAX_PER_DAY) return fail("daily");
    if (wait()) { emit(); return; }
    A.busy = true; A.msg = ""; emit();
    need().then(sendNow, function () {});
  }
  function sendNow() {
    try { if (verifier) verifier.clear(); } catch (e) {}
    var box = document.getElementById("recaptcha-box");
    if (!box) { box = document.createElement("div"); box.id = "recaptcha-box"; document.body.appendChild(box); }
    box.innerHTML = "<div></div>";
    verifier = new firebase.auth.RecaptchaVerifier(box.firstChild, { size: "invisible" });
    auth.signInWithPhoneNumber(A.form.phone, verifier).then(function (c) {
      confirmation = c; record(); A.mode = "code"; A.busy = false; emit(); tick();
    }).catch(fail);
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
  function hasPassword(u) { return (u.providerData || []).some(function (p) { return p && p.providerId === "password"; }); }

  // After the SMS code is right: finish sign-up (attach the password) or reset (change it).
  function afterCode(cred) {
    var u = cred.user, f = A.form, pw = f.password;
    if (A.purpose === "signup") {
      if (hasPassword(u)) return auth.signOut().then(function () { pending = null; A.mode = "login"; fail("exists"); });
      var ec = firebase.auth.EmailAuthProvider.credential(emailFor(f.phone), pw);
      return u.linkWithCredential(ec).then(function () { return u.updateProfile({ displayName: f.name }); }).then(function () {
        signupCbs.forEach(function (cb) { cb({ name: f.name, stage: f.stage, phone: f.phone }); });
        finish(u);
      });
    }
    // reset: change the password, or attach one if this number never finished sign-up
    var step = hasPassword(u) ? u.updatePassword(pw) : u.linkWithCredential(firebase.auth.EmailAuthProvider.credential(emailFor(f.phone), pw));
    return step.then(function () { finish(u); A.msg = "pwChanged"; });
  }
  function finish(u) { pending = null; A.busy = false; A.mode = "login"; A.form = {}; A.msg = ""; done({ phoneNumber: u.phoneNumber, uid: u.uid }); }

  A.wire = function () {
    var f = document.getElementById("authForm");
    function keep() {
      if (!f) return;
      ["name", "phone", "stage"].forEach(function (k) {
        var el = f.querySelector("[name=" + k + "]" + (k === "stage" ? ":checked" : ""));
        if (el) A.form[k] = k === "phone" ? (normalise(el.value) || el.value) : el.value;
      });
    }
    A.keep = keep;
    document.querySelectorAll("[data-auth]").forEach(function (b) {
      b.addEventListener("click", function () { keep(); A.mode = b.getAttribute("data-auth"); A.msg = ""; if (A.mode !== "code") confirmation = null; emit(); });
    });
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var mode = f.getAttribute("data-mode");
      if (mode === "code") {
        var code = f.code.value.replace(/\D/g, "");
        if (code.length !== 6 || !confirmation) return fail("badCode");
        A.busy = true; A.msg = ""; emit(); pending = true;
        confirmation.confirm(code).then(afterCode).catch(function (err) { pending = null; fail(err); });
        return;
      }
      keep();
      var phone = normalise(f.phone.value), pw = f.password.value;
      if (mode === "signup" && !String(A.form.name || "").trim()) return fail("badName");
      if (!phone) return fail("badPhone");
      A.form.phone = phone;
      if (mode === "login") {
        A.busy = true; A.msg = ""; emit();
        need().then(function () { return auth.signInWithEmailAndPassword(emailFor(phone), pw).then(function () { A.busy = false; A.form = {}; }).catch(fail); }, function () {});
        return;
      }
      if (pw.length < MIN_PW) return fail("shortPw");
      if (mode === "signup" && !A.form.stage) return fail("noStage");
      A.form.password = pw; A.purpose = mode; sendCode();
    });
    var r = document.getElementById("authResend"); if (r) r.addEventListener("click", sendCode);
  };

  A.signOut = function () {
    A.mode = "login"; A.msg = "";
    return loadSdk().then(function () { return auth.signOut(); }).then(function () { done(null); }, function () { fail("network"); });
  };
})();
