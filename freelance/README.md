# Lancelon: Sri Lankan freelance marketplace, test version

TeacherOn and Upwork in one app: tutoring, coaching and every kind of work. People post what they want to learn or need done, tutors and experts bid, and each milestone (for lessons, each month) is funded and paid on its own in LKR.
Colours: Midnight Navy #101D32, Champagne Gold #D8B878, Warm Ivory #F7F5EF, Deep Teal #287C78.

- **Shared app:** https://abdullah-mr.github.io/meal-tab/freelance/ (real accounts; `openJoin` in Admin > Settings decides if an invite link is needed; money is test money)
- **Demo:** https://abdullah-mr.github.io/meal-tab/freelance/?demo (sample people, saved only in your browser)

## Tutoring only, for now
The site is a place to find a tutor. Students and parents message a tutor directly, or post a request and tutors reply by message (`replyToPost`). Bids, contracts, payments and other kinds of work are parked, not deleted.
- Bring everything back: set `tutoringOnly` to `false` in `js/config.js`. Only the screens change; the server and the data keep the full marketplace.
- See the parked screens with sample data: add `?demo&all` to the address.

## What works (including the parked parts)
- Shared app: join with email and password. Demo: mobile number with a code shown on screen
- Post, edit and close projects; search and filter; invite experts; compare, shortlist and decline bids
- Direct hire, offers, milestones, chat with files, phone numbers hidden until a milestone is funded
- Fund (test payment), deliver, ask for changes, approve, refund, dispute, automatic payment after 7 days, ratings, receipts
- Three-step profile sign-up with photo, qualifications and private certificate check; ID check; earnings; payout requests
- Free first lesson or small task, message before booking, launch offer with no fees until a date
- Ratings only after a booking; first reviews wait for the admin, trials count less; badges, and bids ranked by best match (`stats` and `match` in `js/store.js`)
- Admin: approvals, disputes, payouts, projects, people, reports, money ledger, fees, categories

## Files
- `js/config.js`: name, fees, categories, server address. The name is also in `index.html` and `manifest.json`.
- `js/store.js`: every rule and the money ledger. The server and the demo both use this same file.
- `js/remote.js`: talks to the server. `js/app.js`, `js/ui.js`, `css/app.css`: screens and design.
- `server/`: database (`schema.sql`), server (`index.ts`, `core.js`) and who may see what (`view.js`).
- `tests/`: `npm test` (rules), `tests/tutors.cjs` with `tests/local-server.mjs` (the tutoring site). For the parked parts: `tests/e2e.cjs` and `tests/motion.cjs` on `?demo&all`, and `tests/shared.cjs` with `FULL=1` on the local server.

Runs on Supabase, project "Lancelon", Mumbai. After changing `js/store.js`, `js/config.js` or `server/`, deploy the `api` function again:
put `core.js`, `view.js`, `store.js` and `config.js` in one folder, pack them with `esbuild core.js --bundle --minify --format=esm` into `server/api.bundle.js`, commit it, and deploy `index.ts` with its `core.js` import pointing at that file on raw.githubusercontent.com at the exact commit, with "verify JWT" off because `core.js` checks logins itself.

## Before real money or a public launch
1. A payment route that accepts marketplaces, confirmed in writing.
2. Email or SMS checks. Today an email address is not verified, and only the admin can reset a password.
3. Lawyer-checked terms and privacy policy, and a way to delete an account.
4. A paid Supabase plan: free projects sleep after a week without use and have no backups.
5. Load only what is needed: the server reads all records on each request, which is fine for a test group but not for thousands of users.
6. Sinhala and Tamil, then the Android and iPhone apps.

Font: Anek Latin, SIL Open Font License (`fonts/OFL.txt`).
