# Lancelon: Sri Lankan freelance marketplace, prototype 1

Clients post projects or hire directly, experts bid, and work is paid one milestone at a time in LKR.
Talent without borders. Colours: Midnight Navy #101D32, Champagne Gold #D8B878, Warm Ivory #F7F5EF, Deep Teal #287C78.
Live: https://abdullah-mr.github.io/meal-tab/freelance/

**This is a prototype.** People, jobs and money are samples. There is no server: everything is saved in one browser
on one device, so two phones do not see each other's data yet. Do not enter real ID, card or bank numbers.

## Try it
Use **View as** at the top to switch between a client, an expert and the admin. Open two tabs to be two people at once.
Admin > Settings has tools to skip days (tests automatic payment) and to reset everything.

## What works
- Sign-up and log-in by mobile number (the code is shown on screen, no SMS is sent)
- Post, edit and close projects; search and filter; invite experts; compare, shortlist and decline bids
- Direct hire, offers, milestones, chat with files, phone numbers hidden until a milestone is funded
- Fund (test payment), deliver, ask for changes, approve, refund, dispute, automatic payment after 7 days, ratings, receipts
- Expert profile and approval, ID check step, earnings, payout requests
- Admin: approvals, disputes, payouts, projects, people, reports, money ledger, fees, categories

## Files
- `js/config.js`: app name, fees, categories. Change these first. The name is also in `index.html` and `manifest.json`.
- `js/store.js`: every rule and the money ledger. No screen code.
- `js/app.js`, `js/ui.js`, `css/app.css`: screens and design
- `js/seed.js`: sample data. `js/files.js`: attachments (kept in the browser)
- `tests/`: `npm test` checks the rules; `tests/e2e.cjs` clicks through the whole app (needs Playwright)

## Before real users
1. A server with accounts and access rules. The rules in `store.js` must run on the server, because anything in a browser can be changed by its user.
2. A payment route that accepts marketplaces, confirmed in writing.
3. SMS codes, a private way to check IDs, email or SMS alerts.
4. Lawyer-checked terms and privacy policy.
5. Sinhala and Tamil, then the Android and iPhone apps.

Font: Anek Latin, SIL Open Font License (`fonts/OFL.txt`).
