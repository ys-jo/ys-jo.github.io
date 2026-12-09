# LayerWorks

[한국어](README.md)

**LayerWorks** is an independent studio that makes desktop tools for everyday work. This repository contains the studio website. See what our first product, AI Overlay, can do, look through screenshots from the Windows app, or try the widget in your browser.

## Quick start

You’ll need Node.js 22.x (22.12 or later) or Node.js 24 or later, plus npm. Run the following commands from the repository root.

```powershell
npm ci
npm run dev
```

| Page | English | Korean |
| --- | --- | --- |
| LayerWorks home | [Open home](http://localhost:4321/) | [홈 열기](http://localhost:4321/ko/) |
| AI Overlay | [View product](http://localhost:4321/products/ai-overlay/) | [제품 보기](http://localhost:4321/ko/products/ai-overlay/) |
| AI Overlay guide | [Guide and FAQ](http://localhost:4321/products/ai-overlay/guide/) | [가이드와 FAQ](http://localhost:4321/ko/products/ai-overlay/guide/) |

## Common commands

| Command | Purpose |
| --- | --- |
| `npm run check` | Run Astro and TypeScript checks |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Open the production build locally |

## Where to make changes

| Change | File |
| --- | --- |
| Studio name, logo, GitHub, sponsorship, and feedback links | [Brand settings](src/config/brand.ts) |
| Products, availability, and download links | [Product list](src/data/products.ts) |
| Locales and shared interface copy | [Translations](src/i18n/) |
| Shared colors, fonts, and responsive layout | [Styles](src/styles/global.css) |

To add a product, create an entry with a unique `slug`, Korean and English descriptions, and any available artwork. The site uses that entry to build both the product card and the detail page. Fill in `release` once you’ve verified the version and public download URL.

## Documentation

- [Development plan and next steps](docs/development-plan.en.md)
- [Syncing AI Overlay assets](docs/ai-overlay-sync.en.md)
- [Deploying to GitHub Pages](docs/deployment.en.md)
- [Repository instructions](AGENTS.en.md)
