# LayerWorks website development plan

[한국어](development-plan.md)

## Current status

Visitors can browse the LayerWorks home, AI Overlay product page, and setup guide and FAQ in English or Korean. The product page shows screenshots from the Windows app and what’s planned for the app. The browser demo lets visitors switch between six overlay themes and four Quick Chat themes. The product documentation uses `v0.7.2` as its reference version.

## What remains before launch

1. **Connect the site to public releases.** Once the AI Overlay repository and its releases are public, fetch the latest version, release date, downloads, release notes, and GitHub star count at build time. If the request fails, show verified information already on hand or link to the official Releases page. Use an API token only during the build if one is needed.
2. **Check the guide against the release package.** Download the public package and follow the instructions through installation, first launch, and CLI setup. Add official feedback and sponsorship links once their addresses are verified.
3. **Get approval to publish the site.** The studio home and product page can go live before the app release. After approval, run the manual workflow and check the English and Korean pages and download status at the public URL. [Deployment guide](deployment.en.md)

## Roadmap

| Phase | Status | Scope |
| --- | --- | --- |
| 1. Site foundation | Complete | Migrate from Jekyll to Astro. Add brand and product settings and localized routes |
| 2. Studio home | Complete | Product card, studio and support sections, shared navigation and footer, theme switch |
| 3. AI Overlay page | Complete | Native captures, features and roadmap, interactive demo, and product asset sync |
| 4. Guides and public releases | In progress | Guides and FAQ complete in both languages. Release integration and feedback and sponsorship links await public URLs |
| 5. Deployment preparation | Configured | Open Graph, sitemap, robots.txt, GitHub Actions build and manual Pages deployment, rollback steps |
| 6. Pre-launch review | Planned | Refresh release captures, check localized pages and downloads, and deploy after user approval |

If selling software becomes one of the site’s main purposes, review where to host payments and other transactions.

## Site structure

| English | Korean | Page |
| --- | --- | --- |
| `/` | `/ko/` | Studio home, products, and support |
| `/products/ai-overlay/` | `/ko/products/ai-overlay/` | AI Overlay product page |
| `/products/ai-overlay/guide/` | `/ko/products/ai-overlay/guide/` | Setup guide and FAQ |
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
| 2026-12-09 | Guides and launch preparation | Tested language switching, light and dark modes, and FAQ navigation in desktop Chrome. Checked the contents and CLI examples at 400px. Type checked 26 files and verified 11 static pages, 341 local references, 10 sitemap entries, and two social images. Checked the manual deployment conditions locally |
| 2026-12-10 | AI Overlay development preview | Matched 20 feature entries and 43 assets to product commit `44723ea`. Checked light and dark modes and Quick Chat options in desktop Chrome and at 400px. Type checked 26 files and verified 11 static pages and 361 local references |

Once the public repository, download, and sponsorship URLs are available, open each one to check that it reaches the intended page or file.
