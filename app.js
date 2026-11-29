import {initializeApp} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged}
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {getFirestore, doc, collection, query, where, onSnapshot, getDoc, setDoc, updateDoc,
  deleteDoc, writeBatch, serverTimestamp}
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {firebaseConfig, CURRENCY as CUR} from "./config.js";

const app = document.getElementById("app");
let auth, db;
let user = null, uid = null, isAdmin = false, me = null;
let members = {}, contacts = {}, entries = [];
let ready = {members: false, entries: false};
let stopSelf = null, stopData = [];
let session = 0, loadError = "";
let view = {page: "home"};

/* ---------- helpers ---------- */
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) n.append(c);
  return n;
}
const money = c => CUR + " " + (Math.abs(c) / 100).toLocaleString("en-US", {minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2});
const signed = c => (c > 0 ? "+ " : c < 0 ? "− " : "") + money(c);
const tone = c => c > 0 ? "plus" : c < 0 ? "minus" : "zero";
function parseAmount(s) {
  const t = String(s).replace(/,/g, "").trim();
  if (!/^(\d+(\.\d{1,2})?|\.\d{1,2})$/.test(t)) return null;
  const c = Math.round(Number(t) * 100);
  return c > 0 && c <= 1e10 ? c : null;
}
const nameOf = id => (members[id] && members[id].name) || "Someone";
const statusOf = id => members[id] && members[id].status;
const byName = (a, b) => nameOf(a).localeCompare(nameOf(b));
const withStatus = s => Object.keys(members).filter(i => members[i].status === s).sort(byName);
const activeFriends = () => withStatus("active").filter(i => i !== uid);
/* Active friends, plus removed people who still have money outstanding. */
const payable = () => [...activeFriends(), ...withStatus("removed").filter(i => i !== uid && balance(i) !== 0)];
const label = id => nameOf(id) + (statusOf(id) === "removed" ? " (removed)" : "");
const when = ms => new Date(ms).toLocaleString("en-GB", {day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"});

/* Records between me and one friend, signed from my side:
   + means the friend gives me, - means I give the friend. */
function records(fid) {
  const out = entries.filter(e => e.parties.includes(fid))
    .map(e => ({...e, signed: e.author === uid ? e.amount : -e.amount}))
    .sort((a, b) => a.time - b.time || a.id.localeCompare(b.id));
  let run = 0;
  for (const r of out) { if (!r.cancelledBy) run += r.signed; r.after = run; }
  return out.reverse();
}
const balance = fid => { const r = records(fid); return r.length ? r[0].after : 0; };

/* ---------- writes ---------- */
function newEntry(other, type, note, amount) {
  return {author: uid, other, parties: [uid, other], type, note, amount, at: serverTimestamp()};
}
function addEntries(list) {           // all saved together, or none
  const batch = writeBatch(db);
  for (const e of list) batch.set(doc(collection(db, "entries")), e);
  return batch.commit();
}
const explain = e => e && e.code === "permission-denied"
  ? "Not allowed. Your access or your friend's access may have changed."
  : "Not saved. Check your connection and try again.";
function submitter(btn, msg, work, done) {
  return async ev => {
    ev.preventDefault();
    if (btn.disabled) return;
    msg.textContent = "";
    let job;
    try { job = work(); } catch (e) { msg.textContent = e.message; return; }
    btn.disabled = true;
    const slow = setTimeout(() => { msg.textContent = "Still saving. Keep this page open until you're back online."; }, 8000);
    try { await job(); go(done()); }
    catch (e) { msg.textContent = explain(e); btn.disabled = false; }
    finally { clearTimeout(slow); }
  };
}
/* A button for actions that need a second tap. */
function confirmButton(key, text, askText, action, props) {
  const asking = view.confirm === key;
  return el("button", {type: "button", ...props, onclick: async ev => {
    if (!asking) { view.confirm = key; render(true); return; }
    ev.target.disabled = true;
    try { await action(); view.confirm = null; render(true); }
    catch (e) { ev.target.disabled = false; ev.target.textContent = explain(e); }
  }}, asking ? askText : text);
}

/* ---------- screens ---------- */
function show(page, ...nodes) {
  app.dataset.page = page;
  app.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
}
function go(v) { view = v; render(true); window.scrollTo(0, 0); }
const back = v => el("button", {class: "link", type: "button", onclick: () => go(v)}, "← Back");
const signOutLink = () => el("p", {}, el("button", {class: "link", type: "button", onclick: () => signOut(auth)},
  "Sign out" + (user && user.email ? " (" + user.email + ")" : "")));
function message(text, ...more) { show("message", el("h1", {}, "Meal Tab"), el("p", {}, text), ...more); }

function signInScreen() {
  const msg = el("p", {class: "msg", role: "alert"});
  const why = {
    "auth/unauthorized-domain": "This web address is not allowed yet. Admin: add it in Firebase → Authentication → Settings → Authorized domains.",
    "auth/operation-not-allowed": "Admin: turn on Google sign-in in Firebase → Authentication.",
    "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups and try again.",
    "auth/popup-closed-by-user": "The sign-in window was closed. Try again."
  };
  show("signin", el("h1", {}, "Meal Tab"), el("p", {}, "Track who owes whom among friends."),
    el("button", {class: "primary wide", type: "button", onclick: () => {
      msg.textContent = "";
      signInWithPopup(auth, new GoogleAuthProvider()).catch(e => { msg.textContent = why[e.code] || "Sign-in failed. Try again."; });
    }}, "Sign in with Google"),
    msg, el("p", {class: "sub"}, "If sign-in fails inside WhatsApp or Messenger, open this link in Chrome or Safari."));
}

function nameScreen(joining) {
  const input = el("input", {type: "text", id: "nm", maxlength: 30, autocomplete: "off", value: joining ? (user.displayName || "").slice(0, 30) : me.name});
  const msg = el("p", {class: "msg", role: "alert"});
  const btn = el("button", {class: "primary wide", type: "submit"}, joining ? (isAdmin ? "Start" : "Ask to join") : "Save name");
  const form = el("form", {}, el("label", {for: "nm"}, "Name your friends will recognise"), input, msg, btn);
  form.addEventListener("submit", submitter(btn, msg, () => {
    const name = input.value.trim();
    if (!name) throw new Error("Type your name.");
    return async () => {
      if (!joining) return updateDoc(doc(db, "members", uid), {name});
      await setDoc(doc(db, "contacts", uid), {email: user.email});
      await setDoc(doc(db, "members", uid), {name, status: isAdmin ? "active" : "pending"});
    };
  }, () => ({page: "home"})));
  return [joining ? null : back({page: "home"}), el("h1", {}, joining ? "Join Meal Tab" : "Change your name"), form,
    joining ? signOutLink() : null];
}

function homeScreen() {
  const list = payable().map(id => ({id, b: balance(id)}))
    .sort((a, b) => (b.b !== 0) - (a.b !== 0) || Math.abs(b.b) - Math.abs(a.b));
  const get = list.reduce((s, f) => s + Math.max(f.b, 0), 0);
  const give = list.reduce((s, f) => s + Math.min(f.b, 0), 0);
  const none = !activeFriends().length, waiting = withStatus("pending").length;
  return [
    el("h1", {}, "Meal Tab"),
    isAdmin ? el("p", {}, el("button", {class: "wide", type: "button", onclick: () => go({page: "admin"})},
      "Manage people" + (waiting ? " · " + waiting + " waiting" : ""))) : null,
    el("div", {class: "totals"},
      el("div", {}, el("span", {}, "You will get"), el("b", {class: "num plus"}, "+ " + money(get))),
      el("div", {}, el("span", {}, "You have to give"), el("b", {class: "num minus"}, "− " + money(give)))),
    el("button", {class: "primary wide", type: "button", disabled: none, onclick: () => go({page: "add", home: true, dir: 1})}, "Add for one person"),
    el("div", {class: "actions gap"},
      el("button", {type: "button", disabled: !list.length, onclick: () => go({page: "settle", home: true})}, "Record a payment"),
      el("button", {type: "button", disabled: none, onclick: () => go({page: "meal"})}, "Split among several")),
    el("h2", {}, "Balance with each friend"),
    el("div", {class: "card"}, list.length ? list.map(f =>
      el("button", {class: "row", type: "button", onclick: () => go({page: "friend", id: f.id})},
        el("span", {class: "who"}, label(f.id),
          el("span", {class: "sub"}, f.b > 0 ? "owes you" : f.b < 0 ? "you owe" : "nothing due")),
        el("b", {class: "num " + tone(f.b)}, f.b ? signed(f.b) : "0")))
      : el("p", {class: "empty"}, "No friends yet. They appear after they sign in and the admin approves them.")),
    el("p", {}, el("button", {class: "link", type: "button", onclick: () => go({page: "name"})}, "You are " + nameOf(uid) + " · change name")),
    signOutLink()
  ];
}

function adminScreen() {
  const who = (id, ...buttons) => el("div", {class: "row"},
    el("span", {class: "who"}, nameOf(id) + (id === uid ? " (you, admin)" : ""),
      el("span", {class: "sub"}, contacts[id] || "")),
    el("span", {class: "btns"}, buttons));
  const setStatus = (id, status) => updateDoc(doc(db, "members", id), {status});
  const group = (title, ids, buttons, empty) => [el("h2", {}, title),
    el("div", {class: "card"}, ids.length ? ids.map(id => who(id, buttons(id))) : el("p", {class: "empty"}, empty))];
  return [back({page: "home"}), el("h1", {}, "Manage people"),
    el("p", {class: "sub"}, "Approve only emails you recognise."),
    group("Waiting for approval", withStatus("pending"), id => [
      confirmButton("ok" + id, "Approve", "Tap to approve", () => setStatus(id, "active")),
      confirmButton("no" + id, "Reject", "Tap to reject", () => deleteDoc(doc(db, "members", id)))], "Nobody is waiting."),
    group("Members", withStatus("active"), id => id === uid ? [] :
      [confirmButton("rm" + id, "Remove", "Tap again to remove", () => setStatus(id, "removed"), {class: "minus"})], "No members."),
    el("p", {class: "sub"}, "Removing someone blocks their access at once. Old records stay with the friends involved, so ask the person to settle up first."),
    group("Removed", withStatus("removed"), id => [
      confirmButton("re" + id, "Restore", "Tap to restore", () => setStatus(id, "active"))], "Nobody has been removed.")];
}

function friendScreen() {
  const id = view.id, list = records(id), b = list.length ? list[0].after : 0, n = nameOf(id);
  const gone = statusOf(id) !== "active";
  return [
    back({page: "home"}), el("h1", {}, label(id)),
    el("div", {class: "card hero"},
      el("b", {class: "num " + tone(b)}, b ? signed(b) : "0"),
      b > 0 ? n + " has to give you" : b < 0 ? "You have to give " + n : "All settled"),
    gone ? el("p", {class: "sub"}, "This person was removed. You can still record payments.") :
      el("div", {class: "actions"},
        el("button", {type: "button", class: "minus", onclick: () => go({page: "add", id, dir: -1})}, "− I owe " + n),
        el("button", {type: "button", class: "plus", onclick: () => go({page: "add", id, dir: 1})}, "+ " + n + " owes me")),
    el("p", {}, el("button", {type: "button", class: "wide", onclick: () => go({page: "settle", id})}, "Record a payment")),
    el("h2", {}, "All records"),
    el("div", {class: "card"}, list.length ? list.map(recordRow) : el("p", {class: "empty"}, "No records yet."))
  ];
}

function recordRow(r) {
  const title = r.note || (r.type === "settle" ? "Payment" : "No description");
  return el("div", {class: "row" + (r.cancelledBy ? " void" : "")},
    el("span", {class: "who"}, el("span", {}, title),
      el("span", {class: "sub"}, when(r.time) + " · added by " + (r.author === uid ? "you" : nameOf(r.author))),
      r.cancelledBy ? el("span", {class: "sub"}, "Cancelled by " + (r.cancelledBy === uid ? "you" : nameOf(r.cancelledBy)))
        : confirmButton("x" + r.id, "Cancel", "Tap again to cancel this record",
            () => updateDoc(doc(db, "entries", r.id), {cancelledBy: uid}), {class: "link sub"})),
    el("span", {class: "right"}, el("b", {class: "num amt " + tone(r.signed)}, signed(r.signed)),
      el("span", {class: "sub num"}, "balance " + (r.after ? signed(r.after) : "0"))));
}

/* Drop-down for choosing one friend when a form is opened from the front page. */
function picker(ids, onpick) {
  const s = el("select", {id: "who"}, el("option", {value: ""}, "Choose a friend"),
    ids.map(i => el("option", {value: i}, label(i))));
  s.value = view.id || "";
  s.addEventListener("change", () => { view.id = s.value; onpick(); });
  return [el("label", {for: "who"}, "Friend"), s];
}
const backFrom = () => back(view.home ? {page: "home"} : {page: "friend", id: view.id});

function addScreen() {
  let dir = view.dir;
  const mk = d => el("button", {type: "button", class: d > 0 ? "plus" : "minus", "aria-pressed": String(d === dir), onclick: ev => {
    dir = view.dir = d;
    for (const x of seg.children) x.setAttribute("aria-pressed", String(x === ev.currentTarget));
  }});
  const minus = mk(-1), plus = mk(1), seg = el("div", {class: "seg gap"}, minus, plus);
  const words = () => {
    const n = view.id ? nameOf(view.id) : "";
    minus.textContent = "− I owe " + (n || "them");
    plus.textContent = "+ " + (n || "They") + (n ? " owes me" : " owe me");
  };
  words();
  const amt = el("input", {type: "text", id: "amt", inputmode: "decimal", autocomplete: "off"});
  const note = el("input", {type: "text", id: "note", maxlength: 120, autocomplete: "off", placeholder: "e.g. pen, lunch, bus fare"});
  const msg = el("p", {class: "msg", role: "alert"});
  const btn = el("button", {class: "primary wide", type: "submit"}, "Save record");
  const form = el("form", {}, view.home ? picker(activeFriends(), words) : null, seg,
    el("label", {for: "amt"}, "Amount (" + CUR + ")"), amt, el("label", {for: "note"}, "Short description"), note, msg, btn);
  form.addEventListener("submit", submitter(btn, msg, () => {
    const id = view.id, c = parseAmount(amt.value), text = note.value.trim();
    if (!id) throw new Error("Choose a friend.");
    if (!c) throw new Error("Enter an amount above 0, such as 350 or 350.50.");
    if (!text) throw new Error("Add a short description.");
    return () => addEntries([newEntry(id, "debt", text, c * dir)]);
  }, () => ({page: "friend", id: view.id})));
  return [backFrom(), el("h1", {}, view.home ? "Add for one person" : "New record with " + nameOf(view.id)),
    el("p", {class: "sub"}, "Add it once. Your friend sees the same record with the opposite sign."), form];
}

/* Money handed over: +1 = I paid them, -1 = they paid me. */
function settleScreen() {
  let dir, touched = false;
  const paid = el("button", {type: "button", onclick: () => choose(1)});
  const got = el("button", {type: "button", onclick: () => choose(-1)});
  const seg = el("div", {class: "seg gap"}, paid, got);
  const amt = el("input", {type: "text", id: "amt", inputmode: "decimal", autocomplete: "off"});
  const note = el("input", {type: "text", id: "note", maxlength: 120, autocomplete: "off", placeholder: "e.g. paid in cash"});
  const info = el("p", {class: "sub", "aria-live": "polite"});
  const msg = el("p", {class: "msg", role: "alert"});
  const btn = el("button", {class: "primary wide", type: "submit"}, "Save payment");
  const say = v => v > 0 ? "they owe you " + money(v) : v < 0 ? "you owe them " + money(v) : "all settled";
  function preview() {
    if (!view.id) { info.textContent = ""; return; }
    const now = balance(view.id), c = parseAmount(amt.value);
    info.textContent = "Now: " + say(now) + "." + (c ? " After this payment: " + say(now + dir * c) + "." : "");
  }
  function choose(d) {
    dir = d;
    paid.setAttribute("aria-pressed", String(d === 1)); got.setAttribute("aria-pressed", String(d === -1));
    preview();
  }
  function reset() {
    const n = view.id ? nameOf(view.id) : "", b = view.id ? balance(view.id) : 0;
    paid.textContent = "I paid " + (n || "them");
    got.textContent = (n || "They") + " paid me";
    if (!touched) amt.value = b ? String(Math.abs(b) / 100) : "";
    choose(b > 0 ? -1 : 1);
  }
  amt.addEventListener("input", () => { touched = true; preview(); });
  const form = el("form", {}, view.home ? picker(payable(), reset) : null, seg,
    el("label", {for: "amt"}, "Amount (" + CUR + ")"), amt, info,
    el("label", {for: "note"}, "Note (optional)"), note, msg, btn);
  form.addEventListener("submit", submitter(btn, msg, () => {
    const id = view.id, c = parseAmount(amt.value), text = note.value.trim();
    if (!id) throw new Error("Choose a friend.");
    if (!c) throw new Error("Enter an amount above 0.");
    const title = dir > 0 ? nameOf(uid) + " paid " + nameOf(id) : nameOf(id) + " paid " + nameOf(uid);
    return () => addEntries([newEntry(id, "settle", text ? title + ": " + text : title, dir * c)]);
  }, () => ({page: "friend", id: view.id})));
  reset();
  return [backFrom(), el("h1", {}, "Record a payment"),
    el("p", {class: "sub"}, "Only one of you needs to record it, after the money has changed hands."), form];
}

function mealScreen() {
  const note = el("input", {type: "text", id: "note", maxlength: 120, autocomplete: "off", placeholder: "e.g. Tuesday lunch, photocopies"});
  const total = el("input", {type: "text", id: "total", inputmode: "decimal", autocomplete: "off"});
  const mine = el("input", {type: "checkbox", id: "me", checked: true});
  const msg = el("p", {class: "msg", role: "alert"});
  const rows = activeFriends().map((id, i) => {
    const box = el("input", {type: "checkbox", id: "c" + i});
    const val = el("input", {type: "text", inputmode: "decimal", autocomplete: "off", "aria-label": "Amount for " + nameOf(id), placeholder: "0"});
    val.addEventListener("input", () => { box.checked = val.value.trim() !== ""; });
    box.addEventListener("change", () => { if (!box.checked) val.value = ""; });
    return {id, box, val, node: el("div", {class: "person"}, box, el("label", {for: "c" + i}, nameOf(id)), val)};
  });
  const split = el("button", {type: "button", onclick: () => {
    const c = parseAmount(total.value), picked = rows.filter(r => r.box.checked);
    if (!c || !picked.length) { msg.textContent = "Enter the total and tick who it was for."; return; }
    const heads = picked.length + (mine.checked ? 1 : 0), each = Math.floor(c / heads);
    let extra = mine.checked ? 0 : c - each * heads;   // leftover cents
    for (const r of rows) r.val.value = r.box.checked ? String((each + (extra-- > 0 ? 1 : 0)) / 100) : "";
    msg.textContent = "";
  }}, "Split");
  const btn = el("button", {class: "primary wide", type: "submit"}, "Save for everyone");
  const form = el("form", {},
    el("label", {for: "note"}, "What did you buy?"), note,
    el("h2", {}, "Who is it for, and how much each owes you"), el("div", {class: "card"}, rows.map(r => r.node)),
    el("label", {for: "total"}, "Optional: split one total equally between the ticked friends"),
    el("div", {class: "split"}, total, split),
    el("label", {class: "check"}, mine, "Include my own share"), msg, btn);
  form.addEventListener("submit", submitter(btn, msg, () => {
    const text = note.value.trim(), list = [];
    if (!text) throw new Error("Say what you bought.");
    for (const r of rows) {
      if (!r.box.checked && !r.val.value.trim()) continue;
      const c = parseAmount(r.val.value);
      if (!c) throw new Error("Check the amount for " + nameOf(r.id) + ".");
      list.push(newEntry(r.id, "meal", text, c));
    }
    if (!list.length) throw new Error("Enter an amount for at least one friend.");
    return () => addEntries(list);
  }, () => ({page: "home"})));
  return [back({page: "home"}), el("h1", {}, "Split among several"), form];
}

/* Forms are not redrawn when live data arrives, so typing is never lost. */
function render(force) {
  if (!me || me.status !== "active" || !ready.members || !ready.entries) return;
  if (view.page === "admin" && !isAdmin) view = {page: "home"};
  if (!force && app.dataset.page === view.page && !["home", "friend", "admin"].includes(view.page)) return;
  const screen = {home: homeScreen, friend: friendScreen, add: addScreen, settle: settleScreen,
    meal: mealScreen, admin: adminScreen, name: () => nameScreen(false)}[view.page];
  show(view.page, loadError ? el("p", {class: "msg", role: "alert"}, loadError) : null, screen());
}

/* ---------- live data ---------- */
function stopListening() { stopData.forEach(f => f()); stopData = []; }
function clearData() {
  stopListening();
  members = {}; contacts = {}; entries = []; ready = {members: false, entries: false}; loadError = "";
}
function failed() {
  // After removal the listeners are refused; the status screen takes over.
  loadError = "Some records could not be loaded, so balances may be wrong. Reload the page.";
  if (me && me.status === "active") { if (ready.members && ready.entries) render(false); else message(loadError); }
}
function startData() {
  if (stopData.length) return;
  stopData.push(onSnapshot(collection(db, "members"), s => {
    members = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); ready.members = true; render(false);
  }, failed));
  stopData.push(onSnapshot(query(collection(db, "entries"), where("parties", "array-contains", uid)), s => {
    entries = s.docs.map(d => { const x = d.data({serverTimestamps: "estimate"});
      return {...x, id: d.id, time: x.at ? x.at.toMillis() : Date.now()}; });
    ready.entries = true; render(false);
  }, failed));
  if (isAdmin) stopData.push(onSnapshot(collection(db, "contacts"), s => {
    contacts = Object.fromEntries(s.docs.map(d => [d.id, d.data().email])); render(false);
  }, failed));
}

async function signedIn(u) {
  const mine = ++session;
  if (stopSelf) { stopSelf(); stopSelf = null; }
  clearData(); me = null; view = {page: "home"};
  user = u; uid = u && u.uid; isAdmin = false;
  if (!u) return signInScreen();
  message("Loading your tab…");
  try { await getDoc(doc(db, "adminCheck", "me")); isAdmin = true; }
  catch (e) {
    if (e.code !== "permission-denied")
      return message("Cannot reach the database. Check your connection and reload.", signOutLink());
  }
  if (mine !== session) return;
  stopSelf = onSnapshot(doc(db, "members", uid), {includeMetadataChanges: true}, snap => {
    // wait for the server before deciding that someone is new
    if (!snap.exists() && snap.metadata.fromCache) return;
    // act only on confirmed changes, so the rules already see them
    if (snap.metadata.hasPendingWrites) return;
    const before = me && me.status;
    me = snap.exists() ? snap.data() : null;
    if (me && me.status === "active") {
      if (before !== "active") { view = {page: "home"}; message("Loading your tab…"); }
      startData(); render(false); return;
    }
    clearData();
    if (!me) { if (app.dataset.page !== "name") show("name", nameScreen(true)); return; }
    if (isAdmin) { updateDoc(doc(db, "members", uid), {status: "active"}).catch(() => message("Could not activate the admin account.")); return; }
    if (me.status === "pending") message("Request sent. Ask the admin to approve you. This page updates by itself.", signOutLink());
    else message("The admin removed your access.", signOutLink());
  }, () => message("Could not load your account. Admin: check that the database rules are published.", signOutLink()));
}

if (Object.values(firebaseConfig).some(v => String(v).includes("PASTE"))) {
  message("Setup not finished: paste your Firebase settings into config.js (see README).");
} else {
  const fb = initializeApp(firebaseConfig);
  auth = getAuth(fb);
  db = getFirestore(fb);
  onAuthStateChanged(auth, signedIn);
}
