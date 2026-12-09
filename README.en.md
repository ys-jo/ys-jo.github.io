# LayerWorks

[한국어](README.md)

This repository hosts the website for **LayerWorks**, an independent studio building desktop tools for everyday work. Its first product, AI Overlay, has a feature overview, captures from the Windows app, and a browser demo.

## Quick start

Use Node.js 22.x (22.12 or later) or 24 and above, with npm. Run these commands from the repository root.

```powershell
npm ci
npm run dev
```

| Page | English | Korean |
| --- | --- | --- |
| LayerWorks home | [Open home](http://localhost:4321/) | [홈 열기](http://localhost:4321/ko/) |
| AI Overlay | [View product](http://localhost:4321/products/ai-overlay/) | [제품 보기](http://localhost:4321/ko/products/ai-overlay/) |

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

To add a product, give it a unique `slug`, descriptions in both languages, and any available logo and image. The same entry generates the product card and page. Fill in `release` once a public version and its download URL are verified.

## Documentation

- [Development plan and next steps](docs/development-plan.en.md)
- [Syncing AI Overlay assets](docs/ai-overlay-sync.en.md)
- [Repository instructions](AGENTS.en.md)
