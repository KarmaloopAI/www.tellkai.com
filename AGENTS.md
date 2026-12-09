# AGENTS.md

Guidance for AI coding agents working in this repository. Follow these rules
when adding or changing anything here. When a rule conflicts with a user
request, flag the conflict explicitly rather than silently breaking the rule.

---

## 1. Project overview

- **What this is:** the marketing website for **Kai**, a customer-support AI
  product ("Kai" by Gritsa). Live at <https://www.tellkai.com>.
- **Stack:** Jekyll static site targeting **Jekyll 3.10** (GitHub Pages
  compatible). Plugins: `jekyll-feed`, `jekyll-seo-tag`, `jekyll-sitemap`.
- **Frontend:** dependency-free vanilla JS (`assets/js/`), one CSS file
  (`assets/css/main.css`), Google Fonts, a 2D-canvas hero animation.
- **Hosting:** GitHub Pages with custom domain `tellkai.com` (`CNAME` file);
  DNS on Cloudflare. **There is no server-side code, no build hooks, and no
  CI yet.** Whatever lands on `main` is what the public sees.
- **No test suite.** The Jekyll build plus the verification checklist in
  section 9 is the safety net.

## 2. Setup & build

```bash
# Preferred (matches GitHub Pages versions)
bundle install
bundle exec jekyll build

# If bundle exec fails with "Could not find gem 'github-pages'":
bundle lock          # then commit the resulting Gemfile.lock
# or as a fallback:
JEKYLL_NO_BUNDLER_REQUIRE=true jekyll build

# Local dev server
bundle exec jekyll serve   # http://localhost:4000
```

- Build output goes to **`_site/`** — it is generated and gitignored.
  **Never commit `_site/`.**
- `Gemfile.lock` should be committed so builds are reproducible. If you
  change `Gemfile`, run `bundle lock` and commit the updated lockfile.
- There is no minifier or asset pipeline. Any JS/CSS you add ships as-is.

## 3. Repository structure

```
_config.yml            # site config (url, app URLs, collections, excludes)
Gemfile                # github-pages gem pin
CNAME                  # custom domain: tellkai.com
robots.txt             # references sitemap.xml — keep it that way
404.html               # must keep noindex
index.md               # home page
terms.md, privacy.md   # legal pages (complete content only — see §4)
_data/
  pricing.yml          # plan names/prices/features (single source of truth)
  navigation.yml       # nav + footer links
  integrations.yml     # integration logos/names
_includes/             # head.html, header, footer, cookie-banner.html, home/*
_layouts/              # default.html, page, post, etc.
assets/
  js/  head.js site.js home.js   # vanilla JS only
  css/ main.css
  data/ head-mesh.bin            # hero animation mesh (large — don't grow it)
  img/ og-image.png              # OG/Twitter card image
design/                # design reference, excluded from the build
```

## 4. Content conventions

- Page content lives in Markdown files at the repo root or in
  `_includes/`/`_data/`. Prefer editing `_data/*.yml` over hardcoding
  repeated content (pricing, nav, integrations) in templates.
- **YAML front matter:** every page needs `title` and `description`.
  `404.html` must keep `noindex: true`. Legal pages carry
  `last_updated: "December 2026"` (update when content changes).
- **Never commit placeholder text to production pages.** This bit us before:
  `terms.md`, `privacy.md`, and `_data/pricing.yml` were once shipped with
  `[BRACKETED]` tokens and a "DRAFT, NOT LEGAL ADVICE" banner live in
  production. That was a critical incident.
  - Any new legal/pricing/compliance content must be **complete and final
    before merge**. If you cannot fill a gap, stop and ask the user — do not
    merge with placeholders.
  - Never render a draft banner (`draft_notice`, "DRAFT", "NOT LEGAL
    ADVICE") on any page that ships to `main`.
- Legal entity facts (keep consistent everywhere, including `/about`-style
  content):
  - **Gritsa Ltd** (UK and Global) — 66 Paul Street, London, England, EC2A 4NA
  - **Gritsa Technologies (India)** — Unit A-132, Logix Technova,
    Sector-132, NOIDA (UP) 201304, India
  - Jurisdiction: England & Wales (Gritsa Ltd); India (Gritsa Technologies
    where applicable).
- Pricing facts (single source: `_data/pricing.yml`): Starter $49/mo,
  Scale Up $199/mo, Enterprise — Contact Sales, plus a 14-day free trial.

## 5. SEO best practices (mandatory)

- Every page must have a **unique `title` (~60 chars)** and **meta
  `description` (~155 chars)** via front matter consumed by `jekyll-seo-tag`.
- Canonical URLs derive from `site.url` in `_config.yml`. Keep OG/Twitter
  image URLs **absolute** (e.g. `{{ site.url }}/assets/img/og-image.png`).
- The sitemap is generated automatically by `jekyll-sitemap`. **Never edit
  `sitemap.xml` manually** and never commit one.
- `robots.txt` must keep referencing the sitemap URL.
- `404.html` must keep `noindex` so it is not indexed as a soft-404.
- Semantic HTML: **one `<h1>` per page**, correct heading hierarchy,
  descriptive link text (no "click here"), `alt` text on meaningful images,
  `aria-hidden="true"` on decorative SVGs.
- Link related pages to each other (home ↔ pricing ↔ integrations ↔ blog).
- In `_includes/head.html`, keep the Google Fonts `preconnect` hints and
  `display=swap` intact, and **never break the OG/Twitter card tags**.
- New pages should be added to `_data/navigation.yml` if they belong in nav
  or footer.

## 6. GEO (Generative Engine Optimization) best practices

Content should be easy for LLM-powered answer engines to cite:

- Write **clear, factual, self-contained statements**. Prefer a concise
  definitional paragraph near the top of each page (what Kai is, who it's
  for, what it does).
- Use **Q&A-style headings** (`## How much does Kai cost?`) where natural.
- Add **JSON-LD schema.org markup** where appropriate: `Organization`,
  `Product`, `FAQPage`, `BreadcrumbList`. Keep it valid and consistent with
  visible content.
- Use **consistent entity naming**: "Kai" (the product) by "Gritsa" (the
  company). Avoid inventing variant spellings or taglines per page.
- Keep pricing and feature lists in **structured `_data/*.yml`** so they
  render as parseable HTML lists/tables — not buried in prose or images.
- Keep company/address info up to date and matching the legal pages (§4).
- Keep content in **clean semantic HTML**. Do not put substantive content
  inside JS-rendered widgets or the canvas animation — crawlers and LLMs
  cannot read it.

## 7. Accessibility & performance

- Any new animation must respect **`prefers-reduced-motion`** (see
  `assets/js/head.js` and `home.js` for the existing pattern).
- Interactive components must be **keyboard-navigable**. Auto-advancing
  carousels/tabs must pause on focus and hover (WCAG 2.2.2), not just on
  click.
- **Never use `innerHTML`, `document.write`, or `eval`.** Use
  `createElement`/`textContent`/`classList`.
- Keep JS **dependency-free vanilla ES5-compatible** — no frameworks, no
  npm runtime dependencies, no build step.
- Optimise new assets: images **< 300 KB**, prefer WebP where supported;
  do not grow `assets/data/head-mesh.bin` without good reason.
- **Do not reintroduce `site.time` cache-busting query strings** on asset
  URLs (they invalidate all assets on every deploy). If cache busting is
  needed, use a content hash.
- Keep the skip-link, `<main id="main">`, and `lang="en"` intact in
  `_layouts/default.html`.

## 8. Privacy / compliance guardrails

- **Google Tag Manager is the only analytics tag.** It loads on every page
  from `_includes/head.html` (container ID: `gtm_container_id` in
  `_config.yml`) using **Google Consent Mode v2**. `analytics_storage` and the
  advertising signals (`ad_storage`, `ad_user_data`, `ad_personalization`)
  default to `'denied'`, and `site.js` grants `analytics_storage` only when the
  visitor chooses `'all'` (via the `'kai:consent'` event). Keep the consent
  defaults **before** the Tag Manager loader, never grant a signal without the
  visitor's choice, and keep the advertising signals denied (we run no ads).
- **Any other new third-party script** (chat widget, fonts, embeds, pixels)
  **MUST**:
  1. be gated behind the `'kai:consent'` event listener in
     `assets/js/site.js` (load only when consent is `'all'`), and
  2. be listed in the cookie table in `privacy.md` **before shipping**.
- Keep the cookie banner text and `privacy.md` §5 accurate to what the tag
  does: with consent denied it sets no analytics cookies but can still send
  anonymous, cookieless signals to Google Analytics.
- Cookie consent state lives in `localStorage` under the **versioned key
  `kai-cookie-v2`** (bumped from `v1` when Consent Mode was added). It is read
  in two places: `assets/js/site.js` and the inline script in
  `_includes/head.html`. If consent semantics change, bump to `kai-cookie-v3`
  in both (and update `privacy.md`) so users are re-prompted. Never store
  consent under an unversioned key.
- **Never commit secrets, API keys, or tokens** — not in `_config.yml`, not
  in JS, not in front matter. There are none today; keep it that way.

## 9. Verification checklist before finishing any task

Run through all of these before declaring done:

```bash
# 1. Build succeeds
JEKYLL_NO_BUNDLER_REQUIRE=true jekyll build

# 2. No [BRACKETED] placeholders anywhere in output
grep -RE '\[[A-Z][A-Z ]+\]' _site/ && echo "PLACEHOLDERS FOUND — fix before finishing"

# 3. No draft banners in output
grep -RiE 'DRAFT|NOT LEGAL ADVICE' _site/ && echo "DRAFT BANNER FOUND — fix before finishing"
```

Also confirm manually:

- [ ] Build succeeds with no errors/warnings you introduced.
- [ ] No `[BRACKETED]`-style placeholders in `_site/` output.
- [ ] No "DRAFT" / "NOT LEGAL ADVICE" banners in `_site/` output.
- [ ] No secrets or API keys committed (grep the diff).
- [ ] `404.html` still has `noindex`.
- [ ] `sitemap.xml` and `feed.xml` regenerated in `_site/` (automatic — just
      confirm they exist and include new pages).
- [ ] New pages have unique title + description and appear in
      `_data/navigation.yml` if appropriate.
- [ ] Any new third-party script is consent-gated and reflected in
      `privacy.md`.
- [ ] `_site/` is not committed.
