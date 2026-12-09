# LayerWorks website development plan

[한국어](development-plan.md)

## Current status

Visitors can browse the LayerWorks home and AI Overlay product page in English or Korean. The product page shows screenshots from the Windows app, a short setup guide, and what’s planned for the app. The browser demo lets visitors switch between six overlay themes and four Quick Chat themes. The product documentation uses `v0.7.2` as its reference version.

## Next work · Phase 4

1. **Write the user guide and FAQ.** Expand the setup summary into steps for launching the app, checking the CLI connection, and fixing common problems. Provide the instructions in English and Korean so readers can follow along as they install.
2. **Connect the site to public releases.** Once the AI Overlay repository and its releases are public, fetch the latest version, release date, download files, release notes, and star count from GitHub when the site builds. If the request fails, show verified information already on hand or link to the official Releases page. Show when a public release is still pending. Use an API token only during the build if one is needed.
3. **Add feedback and sponsorship links.** Link to the official feedback channel, GitHub Sponsors, and any external sponsorship pages once their addresses are verified.

## Roadmap

| Phase | Status | Scope |
| --- | --- | --- |
| 1. Site foundation | Complete | Migrate from Jekyll to Astro. Add brand and product settings and localized routes |
| 2. Studio home | Complete | Product card, studio and support sections, shared navigation and footer, theme switch |
| 3. AI Overlay page | Complete | Native captures, features and roadmap, interactive demo, and product asset sync |
| 4. Guides and public releases | Next | Installation and connection guide, FAQ, release integration, feedback and sponsorship links |
| 5. Deployment preparation | Planned | Open Graph, sitemap, robots.txt, accessibility and image review, GitHub Actions build and manual Pages deployment, rollback steps |
| 6. Pre-launch review | Planned | Refresh release captures, check localized pages and downloads, and deploy after user approval |

If selling software becomes one of the site’s main purposes, review where to host payments and other transactions.

## Site structure

| English | Korean | Page |
| --- | --- | --- |
| `/` | `/ko/` | Studio home, products, and support |
| `/products/ai-overlay/` | `/ko/products/ai-overlay/` | AI Overlay product page |
| `/privacy/` | `/ko/privacy/` | Privacy information |
| `/license/` | `/ko/license/` | License information |

- The site uses Astro 6, TypeScript, Tailwind CSS 4, and Lucide. Astro and the Tailwind plugin share Vite 7. The build produces static files and needs no application server or database. Consider Astro’s Markdown content collections as guides and release notes grow.
- Product and locale settings determine the page paths. `SiteLayout` supplies the shared header and footer. The site opens in dark mode by default, and the browser remembers the visitor’s choice. The build includes Latin fonts and uses system fonts for Korean.
- The site imports native screenshots and feature details from the AI Overlay repository with read-only access. [Sync procedure](ai-overlay-sync.en.md)
- Commit `e0422dd` shows the former Jekyll site with the Moonwalk theme. The move to Astro preserved the Git history and remote settings.

## Verification

| Date | Area | Local verification |
| --- | --- | --- |
| 2026-12-08 | Studio home | Type checked 17 files. Verified nine static pages and 179 local references. Tested language switching, theme, menu, and product navigation in desktop Chrome and at 400px |
| 2026-12-09 | AI Overlay | Matched 16 features and 30 assets to the `v0.7.2` source materials. Type checked 22 files. Verified nine static pages, 235 local references, and 10 themes |
| 2026-12-09 | Browser demo | Tested Terminal and Developer Console, independent palettes, the quota warning, and sample reply replay in desktop Chrome. Checked light and dark contrast, two-column overlay layout, and opening and closing Quick Chat at 400px |

Once the public repository, download, and sponsorship URLs are available, open each one to check that it reaches the intended page or file.
