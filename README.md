# www.tellkai.com

The website for Kai, built with Jekyll and served by GitHub Pages at
[tellkai.com](https://tellkai.com).

## Run it locally

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

Then open <http://localhost:4000>. The `Gemfile` uses the `github-pages` gem, so
this matches the versions GitHub builds with.

## Where things live

| To change | Edit |
| --- | --- |
| Company name, phone, support email, app links, trial length | `_config.yml` |
| Header and footer links | `_data/navigation.yml` |
| Pricing plans | `_data/pricing.yml` |
| Integration cards and logos | `_data/integrations.yml` |
| Home page sections | `_includes/home/` |
| Other pages | `integrations.html`, `pricing.html`, `contact.html`, `terms.md`, `privacy.md` |
| Styles | `assets/css/main.css` |
| Scripts | `assets/js/` |
| Logo files for use anywhere | `assets/logo/` (see its `README.md`) |

Restart `jekyll serve` after editing `_config.yml`.

## Writing a blog post

Copy `_drafts/post-template.md` to `_posts/YYYY-MM-DD-your-slug.md`, edit it and
push. Preview drafts locally with `bundle exec jekyll serve --drafts`.

## Publishing

1. Push to `main`.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**,
   branch `main`, folder `/ (root)`.
3. The `CNAME` file sets the custom domain to `tellkai.com`.
4. At your DNS provider, point the domain at GitHub Pages:

   | Name | Type | Value |
   | --- | --- | --- |
   | `@` | A | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | `@` | AAAA | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | `www` | CNAME | `karmaloopai.github.io` |

5. Once the certificate is issued, enable **Enforce HTTPS**.

Leave the `app` record as it is; it serves the product at app.tellkai.com.

The domain's DNS is managed in Cloudflare. If GitHub cannot issue the
certificate, set these records to **DNS only** until it has.

Keep the site compatible with the GitHub Pages build: Jekyll 3.10, only
[supported plugins](https://pages.github.com/versions/), and no custom
`_plugins`.

## Before launch

- [ ] Replace the `[BRACKETED]` placeholders in `_data/pricing.yml`, `terms.md` and `privacy.md`.
- [ ] Have a lawyer review the terms and privacy policy, then set `draft_notice: false`.
- [ ] Confirm each integration, add logos and update the note in `_data/integrations.yml`.
- [ ] Add `company.phone` if you want the phone card on the contact page.

## Design reference

`design/` holds the original design export. It is excluded from the built site.
