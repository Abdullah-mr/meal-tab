# Amma · Pregnancy guide for Sri Lankan mothers

An awareness app that walks a mother from pre-pregnancy counselling to postpartum care: week-by-week progress, physiology in simple words, scan, test and tablet explainers, safe exercises, complications, when to see a doctor and what not to worry about.

This first version is a **Progressive Web App (PWA)**: plain HTML, CSS and JavaScript with no build step. It runs in any phone browser, can be added to the home screen, and works offline after the first visit.

## Run it

- **Locally:** open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000
- **Online for free:** GitHub repo → Settings → Pages → Deploy from branch `main` → `/ (root)`. GitHub Pages on a free account needs the repo to be public.

## What's in it

| Screen | Access |
|---|---|
| Onboarding (planning / pregnant / after birth, LMP or due date) | Free |
| Home: current week, due date, progress, next clinic reminder | Free |
| Journey: week ranges 4–42 and week detail (baby size, body changes, to-do) | Free |
| Symptom checker: go now / tell your doctor today / usually normal, with a 1990 call button | **Always free** |
| Before pregnancy guide | Free |
| Kick counter (from week 28) | Free |
| Scans & tests, tablets & vaccines, exercises, complications, after birth | Premium (first topic free as a preview) |
| Paywall: LKR 999 one time | Demo: the button unlocks without payment |

Data stays on the phone (`localStorage`). There is no server and no account yet.

## Files

- `index.html`: app shell
- `css/styles.css`: design
- `js/content.js`: **all medical content in one place**, easy for the reviewing doctor to edit
- `js/app.js`: screens, routing, date calculations
- `sw.js`, `manifest.json`, `icon.svg`: offline support and home-screen install

## Before public launch

1. **Medical review:** a consultant obstetrician must review and approve everything in `js/content.js`. Replace `[DOCTOR NAME]`.
2. **Translations:** Sinhala and Tamil versions of the medical content, by a qualified translator, checked by the doctor. The UI labels already have Sinhala.
3. **Payments:** connect a real gateway (e.g. PayHere, carrier billing) through a small backend that verifies payment. Remove the demo unlock.
4. **Accounts and backup:** add sign-in so premium access and data survive a phone change.
5. **Videos:** record and host the exercise and explainer videos.
6. **Privacy:** add a privacy policy covering Sri Lanka's Personal Data Protection Act before collecting any data on a server.
7. **App stores:** wrap the PWA for Google Play (e.g. Trusted Web Activity) or rebuild in Flutter / React Native when ready.

> This app is for awareness. It does not replace antenatal clinic care.
