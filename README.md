# Meal Tab

Shared record of who owes whom. Hosted on GitHub Pages; Google sign-in and data on Firebase.

## Setup (once, on a computer)

### 1. Firebase (free "Spark" plan)
1. Go to https://console.firebase.google.com and create a project. Google Analytics is not needed.
2. **Authentication** → Get started → Sign-in method → **Google** → Enable → Save.
3. **Authentication** → Settings → Authorized domains → add `abdullah-mr.github.io`.
4. **Firestore Database** → Create database → **production mode**. Pick a location near you
   (for Sri Lanka, Mumbai `asia-south1`). Choose the Standard edition if asked.
5. **Firestore Database** → **Rules**: delete what is there, paste everything from `firestore.rules`,
   replace `YOUR_EMAIL@gmail.com` with your own Google email in lower case, and press **Publish**.
6. **Project settings** (gear icon) → Your apps → **Web** (`</>`) → register the app.
   Copy the `firebaseConfig` values into `config.js`. Do not tick Firebase Hosting.

Firebase menu names change from time to time; look for the closest match.

### 2. GitHub Pages
1. Create a **public** repository, for example `meal-tab`.
2. Upload `index.html`, `app.js`, `config.js`, `firestore.rules` and `README.md` to the top level.
3. Settings → Pages → Source: **Deploy from a branch** → `main`, `/ (root)` → Save.
4. After a few minutes the app is at `https://abdullah-mr.github.io/meal-tab/`.

### 3. First sign-in
1. Open the link and sign in with the admin email. You are added as admin and member.
2. Send the link to your friends. Each signs in, enters a name and taps **Ask to join**.
3. Tap **Manage people** and approve each one.

## Admin
- **Approve / Reject** join requests.
- **Remove** a person: they lose access immediately. Past records stay visible to the friends involved,
  who can still record payments with that person. **Restore** brings them back.
- You cannot remove yourself.
- The app does not show you other people's records. As owner of the Firebase project you can
  still see all data in the Firebase console.

## Records
- Each record is between two people and only those two can see it in the app.
- Records cannot be edited or deleted in the app. Either person can cancel one; it stays crossed out.

## Safety
- The values in `config.js` are meant to be public. The database rules protect the data,
  so never replace them with open "test mode" rules.
- Never upload a service account key or any password to the repository.
