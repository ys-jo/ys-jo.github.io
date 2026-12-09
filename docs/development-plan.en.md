# LayerWorks website development plan

[한국어](development-plan.md)

## Current status

The studio home and AI Overlay product page are available in English and Korean. The product page includes Windows app captures, a short setup guide, the product roadmap, and a browser demo with six overlay and four Quick Chat themes. It shows `v0.7.2` as the documented version.

## Next work · Phase 4

1. **User guide and FAQ.** Expand the setup summary into a first-run guide, CLI connection checks, and common troubleshooting steps. Write the guide in English and Korean so users can follow it while installing.
2. **Public release integration.** Once the AI Overlay repository and releases are public, fetch the latest version, date, assets, release notes, and GitHub stars at build time. On request failure, use verified static data or the official Releases page. Show the availability status until a release is public. If a token is needed, use it at build time.
3. **Feedback and sponsorship.** Add official feedback, GitHub Sponsors, and external sponsorship links once their destinations are verified.

## Roadmap

| Phase | Status | Scope |
| --- | --- | --- |
| 1. Site foundation | Complete | Migrate from Jekyll to Astro. Add brand and product settings and localized routes |
| 2. Studio home | Complete | Product card, studio and support sections, shared navigation and footer, theme switch |
| 3. AI Overlay page | Complete | Native captures, features and roadmap, interactive demo, and product asset sync |
| 4. Guides and public releases | Next | Installation and connection guide, FAQ, release integration, feedback and sponsorship links |
| 5. Deployment preparation | Planned | Open Graph, sitemap, robots.txt, accessibility and image review, GitHub Actions build and manual Pages deployment, rollback steps |
| 6. Pre-launch review | Planned | Refresh release captures, check localized pages and downloads, and deploy after user approval |

Review separate hosting for transactions if software sales become a primary use of the site.

## Site structure

| English | Korean | Page |
| --- | --- | --- |
| `/` | `/ko/` | Studio home, products, and support |
| `/products/ai-overlay/` | `/ko/products/ai-overlay/` | AI Overlay product page |
| `/privacy/` | `/ko/privacy/` | Privacy information |
| `/license/` | `/ko/license/` | License information |

- **Stack.** Astro 6, TypeScript, Tailwind CSS 4, and Lucide generate a static site without an application server or database. Astro and the Tailwind plugin share Vite 7. Consider Markdown content collections as longer guides and release notes grow.
- **Shared layout.** Routes are generated from product and locale data. `SiteLayout` provides the shared header and footer. Dark mode is the default, and the browser saves the theme choice. The build includes Latin fonts, and Korean uses system fonts.
- **Product materials.** Import native AI Overlay captures and feature data with read-only access to the product repository. [Sync procedure](ai-overlay-sync.en.md)
- **Repository history.** Commit `e0422dd` is the baseline of the former Jekyll site with the Moonwalk theme. Earlier commits and the remote configuration were preserved.

## Verification

| Date | Area | Local verification |
| --- | --- | --- |
| 2026-12-08 | Studio home | Type checked 17 files. Verified nine static pages and 179 local references. Tested language switching, theme, menu, and product navigation in desktop Chrome and at 400px |
| 2026-12-09 | AI Overlay | Matched 16 features and 30 assets to the `v0.7.2` source materials. Type checked 22 files. Verified nine static pages, 235 local references, and 10 themes |
| 2026-12-09 | Browser demo | Tested Terminal and Developer Console, independent palettes, the quota warning, and sample reply replay in desktop Chrome. Checked light and dark contrast, two-column overlay layout, and opening and closing Quick Chat at 400px |

Verify the public repository, download, and sponsorship links when their destinations are available.
