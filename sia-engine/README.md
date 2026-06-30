# SIA Opportunity Intelligence Engine

Internal decision aid for MSC's Startup Innovation & Acceleration (SIA) practice.
Paste a funding call, upload a PDF, or pull one from a URL → get an
Approve / Conditional / Disapprove verdict against SIA's rules.

## How it works
- **Front end** (`index.html`): the UI + the rules engine (runs in the browser, no API key).
- **Serverless function** (`api/fetch-url.js`): fetches a URL's text server-side so the
  "From URL" tab works (browsers block direct cross-site fetches). It only retrieves
  page text — it does not judge anything.
- **Rules** (`SIA_Opportunity_Rules.md`): the human-readable ruleset. The engine's CONFIG
  block at the top of index.html mirrors this file. Edit rules here and in CONFIG to change behaviour.

## Deploy to Vercel
1. Create a free account at vercel.com.
2. Install the CLI: `npm i -g vercel` (or use the web dashboard).
3. From this folder run: `vercel` and follow the prompts (accept defaults).
   - Or: push this folder to a GitHub repo and "Import Project" on the Vercel dashboard.
4. Vercel auto-detects the static site + the `/api` serverless function. No config needed.
5. You get a live URL like `https://sia-engine.vercel.app`.

## Editing the rules
- Open `index.html`, find the `CONFIG = { ... }` block near the top of the <script>.
- Change the floor (`minSize`), country lists, funder tiers, weights, or keyword lists.
- Keep `SIA_Opportunity_Rules.md` in sync so the written rules match the engine.

## Limitations (demo build)
- Scanned/image PDFs won't extract text (no OCR) — paste the text instead.
- Some websites block server fetches; if a URL fails, paste the page text.
- Matching is keyword + the structured fields, not live AI reasoning. The country and
  deal-size fields are required so the hard gates always fire on real values.
