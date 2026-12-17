# Amma · Pregnancy guide for Sri Lankan mothers

An awareness app that walks a mother from pre-pregnancy counselling to postpartum care: week-by-week progress, physiology in simple words, scan, test and tablet explainers, safe exercises, complications, when to see a doctor and what not to worry about.

This first version is a **Progressive Web App (PWA)**: plain HTML, CSS and JavaScript with no build step. It runs in any phone browser, can be added to the home screen, and works offline after the first visit.

## Run it

- **Locally:** open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000
- **Online for free:** GitHub repo → Settings → Pages → Deploy from branch `main` → `/ (root)`. GitHub Pages on a free account needs the repo to be public.

## What's in it

**Everything is free in this version.** The LKR 999 paywall code is kept but switched off: set `PAID = true` at the top of `js/app.js` to bring it back later.

- Onboarding in English, Sinhala or Tamil (planning / pregnant / after birth, LMP or due date), with "What does this mean?" help on the harder questions (last period date, due date)
- Home: current week, due date, progress, next clinic reminder
- Journey: week ranges 4–42 and week detail (baby size, body changes, to-do)
- Symptom checker in all three languages: go now / tell your doctor today / usually normal, with a 1990 call button
- Learn: before pregnancy, scans & tests, tablets & vaccines, exercises, complications, after birth
- Kick counter (from week 28)

Data stays on the phone (`localStorage`). There is no server and no account yet.

## Files

- `index.html`: app shell
- `css/styles.css`: design
- `js/content.js`, `js/content_si.js`, `js/content_ta.js`: **all medical content** in English, Sinhala and Tamil (medical terms kept in English in brackets), easy for the reviewing doctor to edit
- `js/i18n.js`: buttons, menus, help texts and the symptom checker in all three languages
- `js/app.js`: screens, routing, date calculations
- `sw.js`, `manifest.json`, `icon.svg`: offline support and home-screen install

## Before public launch

1. **Medical review:** a consultant obstetrician must review and approve everything in `js/content.js`. Replace `[DOCTOR NAME]`.
2. **Translations:** the Sinhala and Tamil text is a first draft. Have native speakers check it, and the doctor check the medical meaning.
3. **Payments (later):** when you add the paid version, connect a real gateway (e.g. PayHere, carrier billing) through a small backend that verifies payment, and remove the demo unlock.
4. **Accounts and backup:** add sign-in so premium access and data survive a phone change.
5. **Videos:** record and host the exercise and explainer videos.
6. **Privacy:** add a privacy policy covering Sri Lanka's Personal Data Protection Act before collecting any data on a server.
7. **App stores:** wrap the PWA for Google Play (e.g. Trusted Web Activity) or rebuild in Flutter / React Native when ready.

> This app is for awareness. It does not replace antenatal clinic care.

## Accounts (phone number + password)

Sign-up checks the mobile number once with an SMS code. After that, mothers log in with
their number and password, so no SMS is sent. "Forgot password?" sends one SMS code.
The code is in `js/auth.js`. It is switched off until `js/firebase-config.js` has a config.

To switch it on:
1. Create a Firebase project and add a web app. Paste its `firebaseConfig` into `js/firebase-config.js`.
2. Authentication > Sign-in method: enable **Phone** and **Email/Password**.
3. Authentication > Settings > Authorized domains: add `abdullah-mr.github.io`.
4. Authentication > Settings > SMS region policy: allow only Sri Lanka.
5. Phone sign-in needs the Blaze (pay-as-you-go) plan. Add test phone numbers under
   Phone > "Phone numbers for testing" to test without real SMS.

## Offline and data use

`sw.js` saves every app file on the phone the first time it opens, then always serves
them from the phone, so the app opens with no signal and uses no data after the first
visit (about 50 KB compressed). No web fonts are downloaded; the phone's own Sinhala and
Tamil fonts are used. **When you change any app file, bump `CACHE` in `sw.js`** (for
example `amma-v7`) so phones download the new version once.
