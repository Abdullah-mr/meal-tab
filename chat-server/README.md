# MaCare chat server

The small server behind **Ask MaCare**, the AI chat in `../amma`. It runs on Cloudflare Workers. It keeps the AI key secret, limits how many questions are asked each day, and sends each question to Claude together with the guideline references. It does not store or log questions or answers.

## Files

- `src/guidelines.js`: what the Sri Lankan guidelines say, one fact per line with its document and page. **This is the file for the consultant to check.**
- `src/app_content.js`: the app's own English text, made by `npm run knowledge`. Run it again after changing medical text in `../amma/js`.
- `src/prompt.js`: the rules the assistant follows
- `src/index.js`: the server and the daily limits
- `../amma/js/ask.js`, `ask_text.js`, `ask_signs.js`: the chat page, its words in three languages, and the danger-word check that runs on the phone

## Switch it on

1. **AI key:** make an account at https://platform.claude.com, add a little credit, set a monthly spend limit, and create an API key. Never put the key in this repository or in a chat.
2. **Server:** in the Cloudflare dashboard, go to Workers & Pages, create an application, import this repository, and set the root directory to `chat-server`. The deploy command is `npx wrangler deploy`.
3. In the Worker's settings, add a **secret** called `ANTHROPIC_API_KEY` with the key.
4. Put the Worker's address plus `/chat` in `chatUrl` in `../amma/js/config.js`, and raise the version there and `CACHE` in `../amma/sw.js`.

The chat stays hidden in the app while `chatUrl` is empty.

## Settings (`wrangler.jsonc`)

`MODEL` picks the Claude model. `PER_PHONE_DAY`, `PER_NETWORK_DAY` and `TOTAL_DAY` are the daily limits; phones on one mobile network can share an address, so keep the network limit high. `CHAT_ON: "false"` stops the chat for everyone. `ALLOWED_ORIGINS` lists the sites that may use it.

Claude Opus 5.6 needs 30-day data retention at Anthropic. The privacy text in the app says the AI company may keep the chat for a limited time.

## Before mothers use it

- A consultant checks every line of `src/guidelines.js` against the documents, and tests answers in all three languages.
- A Sinhala and a Tamil speaker check `ask_text.js`, `ask_signs.js` and a set of answers.
- Keep it to **general information**. Anthropic's usage policy says that AI output that diagnoses, triages or advises on one person's treatment must be reviewed by a qualified person before it reaches them. This chat has no such review, so the rules in `src/prompt.js` must not be loosened to allow it. The policy also has extra rules for products that serve people under 18.
- Check the privacy text against Sri Lanka's Personal Data Protection Act.

## Test

`npm install`, then `npm test`. `node scripts/build-preview.mjs FOLDER` builds the private try-it copy.
