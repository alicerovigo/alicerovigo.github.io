# A.L.I.Ce. Rovigo ODV — Static Website (`alicerovigo.com`)

Two **100% static, zero-build, zero-tracking** website options ready for **free hosting on Cloudflare Pages** with **`alicerovigo.com`** (~€10/year flat renewal on Cloudflare Registrar, €0/year hosting) and **free non-technical event publishing via Pages CMS**.

## Folder Structure

- `index.html` — Side-by-side comparison launcher for reviewing both templates.
- `option-1-national/` — **Recommended Primary Option:** full 7-page replica of the national `aliceitalia.org` template, **already wired to Pages CMS** so non-technical volunteers can add/edit news, events, photos, and association details from a simple web form:
  - Pages: `index.html`, `chi-siamo.html`, `servizi.html`, `notizie.html`, `sostienici.html`, `contatti.html`, `privacy.html`
  - CMS files: `.pages.yml`, `content/notizie.json`, `content/sito.json`, `assets/img/uploads/`, `assets/docs/`
- `option-2-independent-ferrara/` — **Alternative Independent Option:** modern responsive static website inspired by `aliceferrara.org` (Zerif Lite layout harmonized with A.L.I.Ce. Italia's `#003c71`, `#0cb8b6`, `#eb6609` palette), kept alongside Option 1 for final decision-making.
  - Pages: `index.html`, `chi-siamo.html`, `sostienici.html`, `privacy.html`

---

## Step-by-Step Deployment Guide (Cloudflare Pages + `alicerovigo.com` + Pages CMS)

### 1. Buy `alicerovigo.com` (~€10/yr flat)
1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Go to **Domain Registration → Register Domains**, search for **`alicerovigo.com`**, and register it at wholesale cost (~€10/yr, no renewal markup).

### 2. Push Your Chosen Folder to GitHub (Free)
1. Create a free GitHub account and a new repository (e.g., `alice-rovigo-web`).
2. Copy the **contents** of your chosen folder (`option-1-national/` — make sure hidden file `.pages.yml` is included!) into the root of that repository and push to `main`.

### 3. Connect GitHub → Cloudflare Pages (€0/yr hosting)
1. In Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your `alice-rovigo-web` repository.
3. Build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` *(root)*
4. Click **Save and Deploy** — live in ~15 seconds!
5. Under **Custom domains → Set up a custom domain**, add `alicerovigo.com` and `www.alicerovigo.com` (DNS & HTTPS SSL are configured automatically in 1 click).

### 4. Connect Pages CMS for Non-Technical Volunteers (€0/yr)
1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in once with your GitHub account.
2. Select your `alice-rovigo-web` repository — Pages CMS automatically detects `.pages.yml` and shows:
   - **Notizie ed Eventi** (`content/notizie.json`) — add/edit/remove events & upload photos (`assets/img/uploads/`).
   - **Dati Associazione** (`content/sito.json`) — update Codice Fiscale, IBAN, address, phone, email, Facebook URL.
   - **Documenti PDF** (`assets/docs/`) — upload Statuto and annual Bilanci.
3. Under **Collaborators**, invite your volunteer editors **by email** — they do **not** need a GitHub account!
4. Whenever an editor clicks **Save**, Pages CMS commits the change and Cloudflare Pages republishes `alicerovigo.com` automatically in ~20 seconds.

### 5. Optional Free Email (`info@alicerovigo.com`)
- **Quickest (2 minutes, €0):** In Cloudflare Dashboard → `alicerovigo.com` → **Email → Email Routing**, forward `info@alicerovigo.com` directly to `alice.rovigo@gmail.com`.
- **Full Gmail inbox (€0 for ODVs):** Register A.L.I.Ce. Rovigo ODV on [TechSoup Italia](https://www.techsoup.it) and activate **Google Workspace for Nonprofits**.

---

## Pre-Launch Checklist
1. Fill in real **Codice Fiscale**, **address**, **IBAN**, and **Facebook URL** (either via Pages CMS → *Dati Associazione* or directly in `content/sito.json` and the HTML fallback text).
2. Update board members in `chi-siamo.html`.
3. Upload your **Statuto PDF** and **Bilancio PDF** into `assets/docs/` and update the links in `chi-siamo.html`.
4. Swap `assets/img/logo-rovigo.svg` and `assets/img/logo-rovigo-white.svg` with the official high-res A.L.I.Ce. Rovigo logo when ready.
