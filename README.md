# Meri Yojana – Karnal • मेरी योजना – करनाल

Bilingual (हिन्दी / English) scheme finder for District Karnal. Citizens answer five to eleven questions and see the
Central and Haryana Government schemes they are eligible for, the ones to check, one next step per scheme and a
documents checklist. Nothing is saved or sent anywhere: all matching runs in the browser.

| File | What it is |
|---|---|
| `public/index.html` | The page: head, a static Hindi start screen (paints before anything else loads), script tags |
| `public/style.css` | Design: teal and saffron theme, light and dark, print slip, self-hosted Mukta and Baloo 2 font faces |
| `public/emblem.png` | Government of Haryana emblem (header, footer, preview image) |
| `public/engine.js` | Matching and question engine (`YojanaEngine`); also loads in Node for the tests |
| `public/app.js` | Interface: words in both languages, questions, results, history, print, WhatsApp |
| `data/master.json` | The full record of the 398 schemes, from the `District Admin – Processable` sheet of `Karnal_Schemes_Master_v5_21_Dec2026.xlsx` (see **Updating the data**). Not served |
| `public/data.json` | What the questions, matching and cards need, plus Hindi for offices, modes, departments and conditions (built from `data/master.json`) |
| `public/text-en.json`, `public/text-hi.json` | The long text behind "How to apply, documents, full rules", one file per language, downloaded only when a card is opened |
| `i18n/src/`, `i18n/hi/` | The English each Hindi text was translated from, and the Hindi (see **Hindi text**) |
| `public/sw.js`, `manifest.webmanifest`, `icon*`, `fonts/` | Install-as-app, offline use, fonts |
| `test/check.js` | Sanity checks; the Render build command, so a broken update never goes live |
| `test/engine.test.js` | Snapshot of the engine's verdicts for 40 answer profiles |
| `scripts/import-export.js` | Pulls a new scheme list out of an exported page into `data/master.json` |
| `scripts/import-master.py` | Updates `data/master.json` straight from the district workbook (`.xlsx`), without the kit |
| `scripts/build-site-data.py` | Splits `data/master.json` and the Hindi into the three files in `public/`; both importers run it |
| `scripts/master-extras.json` | What the workbook does not carry for new schemes (Hindi name, one-line benefit, caution note) and the corrections applied after every import |
| `AUDIT.md`, `DATA-ISSUES.md`, `prompts/` | The audit this work started from, data questions for the district team, the improvement prompt |

```bash
node test/check.js                    # run every check (also runs the engine snapshot)
npx serve public                      # local server with gzip, like Render; then open http://localhost:3000
```

## Deploy on Render

**Blueprint (recommended):** Render dashboard → **New → Blueprint** → choose this repository. It reads
`render.yaml` and creates the static site `meri-yojana-karnal` with the security, CSP and cache headers.

**Or by hand:** **New → Static Site** → this repository, then:

| Setting | Value |
|---|---|
| Branch | `main` |
| Root Directory | *(leave empty)* |
| Build Command | `node test/check.js` |
| Publish Directory | `public` |

The site is free to host as a static site and gets HTTPS on `https://<name>.onrender.com`. To use your own
domain (e.g. a `karnal.gov.in` subdomain), add it under **Settings → Custom Domains** and create the CNAME
record Render shows.

## Updating the data

**From the workbook directly** (no `yojana_kit` needed; needs `pip install openpyxl`):

```bash
python3 scripts/import-master.py path/to/Karnal_Schemes_Master_vX_Y.xlsx
node test/check.js
```

Schemes whose sheet text is unchanged are carried over untouched. New schemes are built from the sheet's
columns; the script lists any that still need a Hindi name, which goes under `new` in
`scripts/master-extras.json` together with an optional one-line benefit and a caution `note` / `note_hi`
(shown on the card, for example "portal shows this scheme as not active"). Corrections that the sheet does
not carry yet live under `corrections` in the same file, each with its source, and are re-applied on every
import. Rows that are Superseded, Discontinued or "Searched – not found online" stay off the site.

**With the district's kit:**

1. Run the district's `yojana_kit` (`python build_schemes.py Karnal_Schemes_Master_vX_Y.xlsx`) as before. It writes
   `schemes.json` (and the one-file app and the Data Gaps workbook). Then:
   ```bash
   node scripts/import-export.js path/to/schemes.json        # or the exported Karnal_Yojana_App.html
   ```
   It rewrites `data/master.json`, rebuilds the files in `public/` and lists schemes added or removed.
2. Re-apply the corrections listed under *Corrections already made in the page* in `DATA-ISSUES.md`, unless the
   master sheet already has them.
3. `node test/check.js`. If the engine's verdicts changed, it prints every difference; when they are intended,
   run `node test/engine.test.js --update` and mention the differences in the commit.
4. Push. Render redeploys; visitors see "the scheme list was updated on …" on their next online visit, and
   the installed app refreshes itself.

## Browsing by need

All schemes opens on *What do you need?*: pension or monthly money, studies, treatment and insurance, house and
ration, farming, loans and business, jobs, help on a birth / marriage / death / illness, tools, legal help, and
travel / sport / awards. Departments are the second way in. Each scheme's `need` list (most fitting first) is set by
`scripts/needs.py` from its name, benefit, sector, who it is for and its life events; correct any scheme in
`data/needs-overrides.json` and run `scripts/build-site-data.py`. A list can be narrowed by who it is for and by how
it is reached: online or at a CSC, or given automatically. Long result lists fold by need; up to 10 stay flat.

## Scheme pages (full details)

Every scheme has its own page at `#/scheme/<Scheme ID>`, laid out in the order people ask: what it gives, *can I get
it?* (the record's conditions in plain lines, and the person's own verdict when they came from their results), what
you get, how to apply, documents to keep ready, whom to contact. The official long text follows, folded: how to apply
step by step, documents, benefits, who can and cannot apply, common questions (five shown, the rest one tap away;
FAQs about another state's version are left out) and official links, in Hindi and English. Each page is one file,
`public/d/<ID>.json` (the district's long text plus the official text), fetched only when the page is opened.

Where the text comes from:
- **myScheme.gov.in** (264 schemes): `data/details-map.json` says which myScheme entry belongs to which Scheme ID
  (matched by hand, plus the links in the workbook's *Scrape Reconciliation* sheet). Umbrella rows also list their
  component entries as "parts". `python3 scripts/fetch-details.py` reads myScheme's public JSON in both languages
  (cached in `.cache/myscheme/`, not committed) and writes `data/details.json`.
- **Researched** (132 schemes not on myScheme): `data/details-research.json`, written from the district record,
  government notices and news (Dec 2026). Each entry's `note` says what its sources were; the page tells the reader
  to confirm with the office. Two schemes (AGR-021, AGR-022) have no page: nothing beyond the sheet could be found.

The card (the district's record) always comes first; where the two differ, the page says the office's word counts.
After changing either file run `python3 scripts/fetch-details.py && python3 scripts/build-site-data.py`.

To put the details back into the workbook: `python3 scripts/export-details-xlsx.py Karnal_Schemes_Master_vX_Y.xlsx`
writes a copy with a **Scheme Details** sheet, one row per Scheme ID in the master's order (source, URL, match,
date, and each section as plain text).

## Hindi text

Every scheme's benefit, eligibility rules, documents, steps, exclusions and rate table, and every office,
mode, department and condition line, has Hindi in `i18n/hi/`. **It is a machine translation**: the page says
so on each card ("हिंदी अनुवाद सुविधा के लिए है…") and the district team should review it, starting with the
items listed in `DATA-ISSUES.md` under *Hindi translation*. Corrections are made straight in the files in
`i18n/hi/` (same keys as `i18n/src/`), then `python3 scripts/build-site-data.py`.

When the sheet text of a field changes, its old Hindi no longer matches `i18n/src/` and is dropped; the card
shows the English for that field until it is translated again. `build-site-data.py` prints how many fields
are waiting. To translate them, regenerate `i18n/src/` for those schemes, translate, and rebuild.

## Design

The home page follows the **tasteskill** art-direction method (`.agents/skills/design-taste-frontend`, installed with
`npx skills add Leonxlnx/taste-skill`). The dealt direction is recorded in `.taste-skill/direction.json`
(*Colour chapters*, seed 516950161, palette and type kept from the brand): every chapter is one flat colour field
holding one thing, the idea being the painted wall-notices of Haryana villages. To check a change against the
house rules:

```bash
SK=.agents/skills/design-taste-frontend
node $SK/scripts/lint.mjs public/index.html public/style.css public/app.js
CHROME_PATH=/path/to/chromium node $SK/scripts/inspect.mjs public/index.html --out .taste-skill/after --allow few-pictures,no-footage
```

`few-pictures` and `no-footage` are allowed only because the district has not yet supplied photographs: the
mosaic band and the list use drawings of the subject's own artefacts (`<symbol id="art-…">` in `index.html`).
Replace any mosaic cell with a real photograph (`<img>` with `object-fit: cover`, greyscale) when one exists, and
drop the allowance.
