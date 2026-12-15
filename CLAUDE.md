# The HuD Group Global Website: Claude Code Instructions

## Project Overview

This is the upgraded website for **The HuD Group Global** (thehudgroupglobal.org).
It is a complete 9-page static HTML website built to be handed over to a WordPress developer.
The design upgrades the original site while preserving its identity, colors, and structure exactly.

---

## Folder Structure

```
the-hud-group/
  index.html          ← Homepage (main landing page)
  charity.html        ← HuD Charity division
  corporate.html      ← HuD Consult (corporate division)
  countries.html      ← 30 countries across 6 regions
  community.html      ← The Shadrach Fellowship (TSF)
  content.html        ← Training library, reports, blog, videos
  contact.html        ← Contact form, leadership team
  contribute.html     ← Giving / donate page
  apply.html          ← TSF 2026/2027 application form (6-step form, posts to Google Apps Script)
  portal.html         ← TSF Fellows and Admin Portal (private, /portal), with assets/portal.js and assets/portal.css
  evaluate.html       ← TSF 2026 evaluation (noindex, /evaluate, closes 18 Dec 2026); role-based questions, posts to
                        its own Apps Script (backend/tsf-evaluation/Code.gs) and its own sheet, "TSF  Evaluation 2026".
                        Named responses; fellows see their own DBS and attendance counts to confirm. Private data.
  backend/
    tsf-applications/ ← Code.gs (Apps Script receiver) + README.md (5-minute setup)
    tsf-portal/       ← Code.gs (portal backend), appsscript.json, README.md (setup)
  assets/
    enhance.css       ← Shared modern layer for the 8 main pages (dark mode, motion, phone fixes)
    enhance.js        ← Scroll bar, phone menu fallback, staggered reveals, counters, service worker
  sw.js               ← Service worker (offline and faster repeat visits)
  manifest.webmanifest ← Install to home screen
  robots.txt, sitemap.xml
  vercel.json         ← /apply clean link, cache headers
  reports/            ← Downloadable PDFs (2025 Global Annual Report)
  images/             ← All site images (local, no CDN)
    hud-group-home-bg.jpg           ← Hero background image
    the-hud-group-hi-res-logo.png   ← HuD Group logo
    cropped-the-hud-group-favicon-32x32.png ← Favicon
    TSF_APP_2026.png
    TSF_2025__1_.png
    THE_SHADRACH_FELLOWS_2026__1_.png
    TSFx_2026_.png
    TSF_Facilitators_2026_.png
    The_HuD_Group_FOunders.jpg
    award-1.png through award-7.png
    001-voluntary-*.png   ← 6P People icon
    016-charity-*.png     ← 6P Programs icon
    020-love-*.png        ← 6P Products icon
    021-charity-*.png     ← 6P Projects icon
    022-map-location-*.png ← 6P Places icon
  CLAUDE.md           ← This file
```

---

## Brand Identity (NEVER CHANGE THESE)

```css
--purple:       #541854;  /* sampled directly from the logo mark */
--purple-dark:  #320c32;
--purple-mid:   #7a297a;
--purple-light: #b668b6;
--purple-pale:  #fbf4fb;
--peach:        #ffb866;
--peach-dark:   #df6e0c;
--peach-pale:   #fff3e5;
--orange:       #fc9018;  /* sampled directly from the logo mark */
--text:         #1a1420;
--text-light:   #6b5a68;
--font-h:       'Gambetta', Georgia, serif; /* all headings, a distinctive serif (Fontshare) */
--font-body:    'Satoshi', sans-serif;      /* body text, loaded via Fontshare CDN */
--font-accent:  'Satoshi', sans-serif;      /* labels, badges */
```

The purple and orange are sampled pixel-for-pixel from `images/the-hud-group-hi-res-logo.png`
(a deep magenta-purple and a vivid warm orange, HSL hue ~300° and ~32°). Every other
purple/peach shade is derived from those two anchors by adjusting lightness/saturation only,
so the whole palette stays one coherent hue family instead of the old, unrelated blue-indigo.
Satoshi and Gambetta are loaded together in one Fontshare request
(`https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&f[]=gambetta@500,501,600&display=swap`),
linked in the `<head>` of every page. Playfair Display and Google Fonts are no longer used.
Gambetta is for headings of roughly 17px and up; smaller labels, numbers and buttons use Satoshi.

**Logo:** `images/the-hud-group-hi-res-logo.png`
**Tagline:** "To inspire...totally"
**Email:** engage@thehudgroupglobal.org
**Phone:** +233 206 634 459
**Global CEO:** Dr. Yaw Perbi, yawperbi@gmail.com, +1 (514) 699-0182

---

## CRITICAL RULES: Read Before Any Edit

1. **NO EM DASHES anywhere**, use commas, colons, or rewrite the sentence instead
2. **Hero section must be full viewport height** (min-height: 100vh) with the background image `images/hud-group-home-bg.jpg`
3. **The hero background image must cover the full screen**, use `background-size: cover; background-position: center center;`
4. **Never remove the original content**, Who We Are, Vision, Mission, Divisions must always be present on the homepage
5. **The organisation is 23 years old, founded in 2003**, never show "15 years" or any other number
6. **Active countries is 30**, never use 24 or any other number
7. **No external CDN dependencies for images**, all images must reference the local `images/` folder
8. **Kwiverr Formation Konstant section must be green** (background: #2d5a2d) not purple

---

## Homepage (index.html): Required Sections in Order

### 1. HERO SECTION (Full Viewport Height)
- **Background:** `images/hud-group-home-bg.jpg` covering full screen
- **Overlay:** dark purple gradient `rgba(45,40,96,0.92)` so text is readable
- **Min-height:** 100vh
- **Left column content:**
  - Badge: "23 Years of Transformational Leadership"
  - H1: "Equipping Leaders. Transforming Nations."
  - Italic tagline: "To inspire...totally"
  - Description paragraph
  - Two CTA buttons: "Explore Our Work" (peach) and "The Shadrach Fellowship" (outline white)
  - Stats row: 30 Countries / 23 Years (est. 2003) / 6 Global Regions / 12 TSF 2026 Fellows
- **Right column:** floating card with TSF info and mini-cards for key facts

### 2. WHO WE ARE (white background)
The exact original text must appear:
- **Who We Are:** "The HuD Group (The Human Development Group) is a dynamic, international, Christian not-for-profit network and movement focused on the development of holistic Emerging and Established Leaders."
- **Our Vision:** "In every sphere, movements of inspired, informed and invested people of godly influence, accelerating God's purposes on earth."
- **Our Mission:** "To engage hearts, enlighten heads and empower hands of emerging and established leaders as we inspire, equip and connect them to discover, develop and deploy their God-given identity, purpose and resources to reach their full potential as holistic persons with maximum impact in every sphere as effectual missional communities."
- **Our Divisions:** "The group operates through two specialised arms: Charity and Corporate."
- Two buttons: CHARITY (links to charity.html) and CORPORATE (links to corporate.html)

### 3. FOUNDERS SECTION (purple-dark background)
- Founders photo: `images/The_HuD_Group_FOunders.jpg`
- "Founded in 2003 by Dr. Yaw Perbi and 7 co-founders"
- Four milestone cards: 2003 / 2010 / 2021 / 2025

### 4. 9P STRATEGY (off-white background)
Updated from the original 6P Strategy to match the 2026-2030 "Dreaming and Visioning" strategic
plan, which expanded the framework to nine pillars. The HuD Group logo
(`images/the-hud-group-hi-res-logo.png`) is used as a watermark/background element.
Nine cards using the local icon images from the images/ folder:
- 01 PREVAILING, **Prayer**, icon: cartoon-hand-drawn-red-prayer image
- 02 INSPIRATIONAL, **People**, icon: 001-voluntary image
- 03 EMPOWERING, **Programs**, icon: 016-charity image
- 04 PARADIGM-SHIFTING, **Products**, icon: 020-love image
- 05 TRANSFORMATIONAL, **Places**, icon: 022-map-location image
- 06 IMPACTFUL, **Projects**, icon: 021-charity image
- 07 COLLABORATIVE, **Partnerships**, icon: partnerships-icon.svg
- 08 FAITHFUL, **Pennies**, icon: pennies-icon.svg
- 09 ACCOUNTABLE, **Policies**, icon: policies-icon.svg

### 5. DIVISIONS (white background)
Two side-by-side cards: HuD Charity and HuD Consult

### 6. REGIONAL REACH (purple-dark background)
Six region cards with the 6 Regional CEOs:
- Africa: Timothee Ouattara
- North America: Lindsay Oaks
- Latin America: Claudia
- Europe: Silvana Koenig
- Asia: Ramesh Bhusal
- Oceania: Stephen Scott

### 7. TSF CALLOUT (peach/orange gradient)
Shadrach Fellowship stats and app image: `images/TSF_APP_2026.png`

### 8. PARTNERS (off-white background)
Four partner cards: Compass Financial Ministry, EQUIP Leadership, A2R, Disciple Ship

### 9. IMPACT NUMBERS (white background)
Stats band: 30 Countries / 23 Years / 21 TSF Fellows / 52 Weekly Sessions / 6 Continents
Two testimonial cards from TSF 2025 fellows

### 10. BOOKS (purple-dark background)
Three book cards: A2R, Disciple Ship, Other Publications

---

## Community Page (community.html): Key Rules

- **Kwiverr Formation Konstant section background must be GREEN (#2d5a2d)**
- The section reflects the Kwiverr brand which uses green (matching the K diagram)
- The diagram itself is the original graphic `images/kwiverr-formation-konstant.png`
  (© 2022 Yaw Perbi) displayed as-is, not a CSS recreation, keep it original
- **Applications for the 2026/2027 cohort CLOSED on 20 November 2026.** The community page badge,
  Apply section and FAQ say so, no page links to `apply.html` any more, `apply.html` has
  `CONFIG.closed: true` (it shows the closed message whatever the visitor's clock says), and
  `backend/tsf-applications/Code.gs` refuses any submission after `CONFIG.CLOSES_AT`. To open the
  next round: set `closed: false` and new dates in both files, and restore the Apply buttons
- TSF 2026 has exactly 12 core fellows
- TSF 2025 has exactly 9 graduates (Cohort 1)
- TSFx 2026 has exactly 4 mentees
- The facilitators image to use: `images/TSF_Facilitators_2026_.png`
  showing Dr. Yaw Perbi (Main Facilitator), Frank Koomson (Coordinator), Prince "Dela" Kpendo (Associate)
- JavaScript functions must be properly escaped, apostrophes in bio strings must use \\' not raw '

---

## Countries Page (countries.html): Key Rules

Six regions only (not 12):
1. Africa (16 countries)
2. North America (2 countries)
3. Latin America (2 countries)
4. Europe (5 countries)
5. Asia (4 countries)
6. Oceania (1 country)

Key country CEOs (exact from official document):
- Ghana: Karis Senanu-Adzosii, karissenanuadzosi@gmail.com, +233 24 911 0618
- Sierra Leone: Amadu Dajan Kallon, amadudajankallon@gmail.com, +232 79 587139
- Liberia: Albert Philip Bundoo, albund2007@gmail.com, +231 777 339 156
- Cameroon: Dieudonne Lobuin Ngwa, ngwadieudonnelobuin@gmail.com, +237 679 245 713
- Uganda: Hirwa G. Israel, hirwagisrael@gmail.com, +256 756 155527
- Cote d'Ivoire: Timothee Ouattara, timotheeouattara31@gmail.com, +225 09 00 01 88
- Switzerland: Silvana Koenig, Koenig.silvana3@gmail.com, +41 78 707 60 16
- Netherlands: Nana Addae-Mensah, +31 6 11153615
- Egypt: Maged Milad Megally, maged.milad.megally@gmail.com, +20 122 372 2005
- Australia: Stephen Scott, steve.scott@ismc.ca

---

## Contact Page (contact.html): Key Rules

Section order (STRICT):
1. Contact form + office info
2. **Global Board and Advisory Council FIRST** (15 placeholder cards)
3. Senior Leadership (Dr. Yaw Perbi + Jillian Chong only, NOT Frank Koomson)
4. Regional CEOs (table format with all 6 regions)
5. Global Operations Team (Frank Koomson, Carol Palacios, Nathan Akoamah, Diborah, Prince Kpendo)

Dr. Yaw Perbi contact: yawperbi@gmail.com / +1 (514) 699-0182

---

## Content Page (content.html): Key Rules

The Training Library uses accordion-style expandable categories.
Categories must reflect exactly what is in the Google Drive TRAINING folder:
21 Irrefutable Laws, DeepLEAD, DISC, Emotional Intelligence/EHS,
Goal-Setting, How to Run a HuDdle, HuD Orientation, LEADERSHIP HuDdles,
Life Long Learning, M28 Global, Maxwell Leadership, Operation Purpose,
Preparing a Personal Vision, Raising Friends and Partners, Weekly Planning,
WWTD Part 2, YOUTHPOWER!

---

## Developer Placeholder Comments

All sections marked with `<!-- DEVELOPER: -->` in the HTML need real content:
- Headshot photos for all team members (replace initials divs with img tags)
- PDF links for reports (replace href="#" with actual PDF paths)
- YouTube video IDs (replace in video card thumbnails)
- Contact form backend (connect to Formspree: action="https://formspree.io/f/YOUR_ID")
- **apply.html: paste the Apps Script web app URL into `CONFIG.endpoint`** (steps in
  `backend/tsf-applications/README.md`). Until then the form shows a polite "not switched on yet" message
- Board member names and photos (15 placeholders on contact.html)
- Street addresses for Montreal and Accra offices
- Social media handles (update all social links with real URLs)
- Retreat photos: the 4 slots in the community.html retreat section now hold photos from
  `images/community/`. Confirm they are from the Mamfe retreat, or swap them for ones that are

---

## How to Run Locally

```bash
# Option 1: VS Code Live Server
# Right-click index.html -> "Open with Live Server"

# Option 2: Node.js serve
npx serve .

# Option 3: Python
python -m http.server 8000
```

---

## Common Tasks for Claude Code

### Fix a broken link
```
Update the href for [page name] link in the nav of [file].html
```

### Add a new team member photo
```
In contact.html, replace the initials div for [name] with an img tag
pointing to images/[filename].jpg
```

### Update a country CEO
```
In countries.html, update the Country CEO name and contact for [country]
```

### Fix the hero to be full viewport height
```
In index.html, ensure the .hero section has:
  min-height: 100vh;
  background-image: url('images/hud-group-home-bg.jpg');
  background-size: cover;
  background-position: center center;
  background-attachment: fixed;
```

### Add a new report PDF
```
In content.html, find the reports-grid section and update the
href="#" on the [report name] card to href="reports/filename.pdf"
```

---

## WordPress Handover Notes

When converting to WordPress:
1. Each `.html` file becomes a WordPress page template (`.php`)
2. The `<style>` blocks go into `style.css` (child theme)
3. The `<script>` blocks go into `functions.js` (enqueued in `functions.php`)
4. The `images/` folder contents go into `/wp-content/uploads/`
5. All `images/` paths become `<?php echo get_template_directory_uri(); ?>/images/`
6. The nav and footer HTML become `header.php` and `footer.php` partials. Keep the footer credit
   "Website built by KoomBei" (links to https://koombei.com, styled by `.site-credit`) on every page
7. Replace the contact form with WPForms or Contact Form 7
8. The training library accordion becomes an ACF repeater field

---

## Notes on File Sizes

After local image extraction (no base64 embedding):
- index.html: ~61KB
- community.html: ~268KB (largest due to full TSF content)
- All others: 20 to 80KB each
- images/ folder: ~2.9MB total

Total project: ~4.5MB uncompressed, well within normal site limits.

---

## TSF Application Form (apply.html)

- Mirrors the Google Form "THE SHADRACH FELLOWSHIP 2026/2027 Application Form" question for
  question (10 Google sections grouped into 6 steps). The commitment rating and consent box are
  required on the website.
- Submissions go to a Google Apps Script web app bound to a response sheet that is created and owned by
  **engage@thehudgroupglobal.org**, so the sheet, Drive folder and emails all stay under the organisation's
  own account (`setupCheck` refuses any other account). It saves a row, stores the CV and recommendation letter in a private Drive folder, emails
  engage@thehudgroupglobal.org and emails the applicant a reference number (TSF27-001 and so on).
- The question list lives in two places that must stay in step: the form fields and the `F` registry
  in `apply.html`, and `validate_` and `columns_` in `backend/tsf-applications/Code.gs`.
  The age range (17 to 39), 200 word limit and 5 MB file limit are enforced in both.
- Drafts are kept in the visitor's browser (localStorage), never the uploaded files or the consent box.
- **Typography on apply.html:** headings use **Gambetta** (Fontshare serif, weights 500/600) and everything
  else uses **Satoshi**, loaded in one Fontshare request. Nav, buttons, numbers and labels are Satoshi with
  lining figures. The other eight pages now use the same pair.
- **apply.html photos** live in `images/apply/` (local web-sized JPGs, converted from the Cloudinary originals):
  tsf-table-discipleship (hero), tsf-teaching-mission, tsf-life-story-map, tsf-prayer, tsf-hybrid-session,
  tsf-disciples-shirt, tsf-cohort-group, tsf-community-meal, tsf-reflection, tsf-joy-selfie.
- **Dark mode on apply.html** follows the device setting (`prefers-color-scheme`). Neutral tokens flip inside one
  `@media(prefers-color-scheme:dark)` block near the end of the styles. Surfaces use `--surface`, never `--white`
  (`--white` is only for text on dark bands). Small orange text uses `--accent-text`, links `--link`. The nav logo
  swaps to `images/the-hud-group-logo-dark.png` through a `<picture>` element.
- **Motion on apply.html** is CSS first: scroll progress bar, hero entrance, staggered reveals (`.reveal.stagger`),
  photo parallax via `animation-timeline: view()` on desktop, and a live countdown in the closing banner that reads
  `window.__tsfDeadline` (set from `CONFIG.deadline`). All of it is disabled under `prefers-reduced-motion`.
- **Sharing and search:** Open Graph and X card tags point at `images/og-apply.jpg` (1200 x 630); JSON-LD describes the
  organisation and the programme. Absolute URLs use `https://the-hud-group.vercel.app`: change them, plus
  `robots.txt` and `sitemap.xml`, when the site moves to thehudgroupglobal.org.
- **Installable and offline:** `manifest.webmanifest` (icons in `images/icons/`) and `sw.js`. The service worker is
  network first for pages, cache first for images and fonts, and never touches POST requests, so form submissions
  always go to the live server. Bump `VERSION` in `sw.js` to force everyone onto fresh copies.
- **Photos** are served as WebP through `<picture>` with `srcset` (640 and 1200 wide in `images/apply/`), with the JPG
  as fallback. Regenerate both sizes if a photo is replaced.
- Do not publish applicant names or answers anywhere on the site. Applicant data is private.

---

## Shared Modern Layer (the 8 main pages)

Every page except `apply.html` links `assets/enhance.css` after its own inline styles and loads
`assets/enhance.js` with `defer` just before `</body>`. `apply.html` carries its own copy of these
features inline so the application form never depends on a second file.

- **Dark mode** follows the device setting. Each page's `:root` has semantic tokens next to the brand
  colours: `--surface` (card and section backgrounds, never `--white`), `--heading`, `--accent-ink`,
  `--accent-ink-2`, `--accent-text` (small orange text) and `--link`. The dark values live in one
  `@media (prefers-color-scheme: dark)` block in `enhance.css`. The brand colours themselves never change.
- **Light scopes:** anything with a peach, orange or other light background keeps dark text in dark mode.
  Inline cases carry `data-scope="light"`; class based ones are listed in the small generated `<style>`
  block near the top of each page. Add `data-scope="light"` to any new light coloured block.
- **Motion:** scroll progress bar, staggered `.animate-on-scroll` reveals, counters, button shine, hero
  parallax and cross page view transitions. All of it is off under `prefers-reduced-motion`. Counters skip
  any element that already has `data-count` (the homepage runs its own).
- **Phone menu:** Community and Content had no hamburger, so `enhance.js` adds one when a page has none.
- **Images:** photos over 30 KB are served as WebP through `<picture>` with the original as fallback, are
  lazy loaded below the fold, and carry `width` and `height` so the page does not jump while loading.
  When a photo is replaced, regenerate its `.webp` twin.
- **Search and sharing:** the 8 pages carry `<meta name="robots" content="noindex">` under a
  `<!-- LAUNCH: ... -->` comment because they are still being built. Remove that line on each page at
  launch and add the pages to `sitemap.xml`. Share cards use `images/og-site.jpg`.
- **Install:** `manifest.webmanifest` opens `/apply` while applications are open. Change `start_url` to `/`
  at launch.

---

## TSF Fellows and Admin Portal (portal.html)

- A private single-page app at `/portal` for the 2026/2027 cohort and every cohort after it. Files: `portal.html`,
  `assets/portal.js` (all screens), `assets/portal.css`, and the backend in `backend/tsf-portal/` (setup in its README).
- **Backend:** one Apps Script web app bound to the "TSF Portal" sheet owned by **engage@thehudgroupglobal.org**
  (`setup` refuses any other account). One tab per table; uploads and report PDFs go to the private "TSF Portal Files"
  Drive folder; all email goes out from engage@. Paste the web app URL into `CONFIG.endpoint` in `assets/portal.js`.
- **Associate role:** a third role (`associate`) for team members such as the TSF Associate. Associates get their own screens
  (`ASSOC_VIEWS` in `portal.js`): home, session debriefs, duties, check-ins with fellows, quarterly review, resources,
  concerns and profile. Admins manage them under Associates (duties, debrief replies, check-ins, quarterly assessments).
  Backend: `associateBundle_`, `ASSOC_ACTIONS`, tables Debriefs, Duties, Checkins, AssocReports, and a daily 7 AM
  `associateReminder`. An associate never receives fellows' reflections, concerns or evaluations.
- **Sign in:** one-time 6-digit code emailed to an address on the People tab. No passwords. Roles: `fellow`, `associate` and
  `admin`. The server takes the person from the sign-in token, never from the request: a fellow can only read and
  change their own records. Admins see everything and can open any fellow's portal read only ("view as").
- **What fellows do there:** weekly reflection per session (review and notes, questions, then next steps: "I will"
  statement, Scripture, who they will share with, plus an optional private concern), Bible in One Year (365 ticks),
  a 31-day prayer calendar (each person they pray for gets a day of the month, with requests and answered prayers),
  purpose, mission and family mission statements, core values and goals with dated progress updates,
  three disciples with a stage of growth and a log of every update, Hi 5 prayer group with an adopted unreached
  people group, prayer log and updates, assignments and assessments (progress, results, file uploads), Q1 to Q4
  self reports, resources, concerns and prayer requests (can be anonymous), a professional profile with photo,
  and a calendar download.
- **What admins do there:** cohort overview with flags (two unexcused absences in a row, no reflection in three
  weeks, Bible plan more than 21 days behind, overdue assignments), attendance (Present, Late, Absent with excuse,
  Absent without excuse, Dropped off), DBS reflections with replies, assignment reviews, quarterly evaluations
  (hidden from the fellow until released), concerns inbox, roster, roadmap, announcements, resources, settings,
  CSV exports.
- **Reports** download as PDFs (made on the server, a copy kept in the fellow's folder) and can be shared with a
  link that opens one report, read only, for 30 days, and can be withdrawn. The API field for a link is `shareToken`,
  never `token` (that is the sign-in token).
- **The question lists live in Code.gs** (`REPORT_QUESTIONS`, `SELF_RATINGS`, `EVAL_CRITERIA`, `QUARTERS`) and reach
  the app through `settings`, so change them there only. Table columns are defined once in `SCHEMA`.
- **Sheet views:** "Attendance Grid" and "DBS Action Points" are rebuilt automatically and mirror the team's old
  sheets. Never edit them by hand.
- **Birthdays:** each person picks a month and day (no year) on their profile; admins can set it for anyone. Stored as
  `MM-DD` in People.birthday. The admin overview has a Birthdays card (next 45 days), the Monday digest lists the week,
  and a daily 6 AM `birthdayReminder` emails engage@ on the day and the day before, with a WhatsApp link.
- **Reminders** (after running `setupTriggers`): Thursday session reminder, Saturday reflection nudge, Monday team
  digest, daily birthday reminder. Turn them off with the `remindersOn` setting.
- **Starter roadmap:** 2027 sessions carried over from the 2025/2026 roadmap, with four weeks of Making Ends Meet
  (Compass) after MLM and before the Discovery Bible Community review. Admins add, edit and delete sessions and use
  Move sessions to shift a stretch of the year. Sessions after the programme year still count in Q4.
- **Profile photos** are cropped to a square and shrunk to under 60 KB in the browser, then stored as text in the
  People tab (no Drive link, so the strict security policy still holds). Admins can upload a photo for any fellow.
- **Automatic assignments:** kinds `bible`, `mentees`, `hi5`, `prayercal` (28 or more days filled), `purpose`
  (purpose or mission statement written), `goals` (three or more goals) and `report` complete themselves.
- **Changing the backend:** new SCHEMA columns always go at the END of a table's list. After pasting a new Code.gs,
  run `upgradePortal` and deploy a new version BEFORE publishing the matching website files.
- **Security:** `vercel.json` serves `/portal` with noindex, no framing and a strict Content-Security-Policy
  (scripts only from the site itself, connections only to script.google.com and script.googleusercontent.com).
  Keep all portal code in `assets/portal.js` (no inline scripts) and escape everything with `esc()` before it goes
  into HTML. Values that start with `= + - @` are stored with a leading apostrophe so they never run as formulas.
- Never put a real fellow's data, name or answers anywhere on the public site, and never use real applicant or
  fellow data for demos or tests.
