# LayerWorks repository instructions

[한국어 원본](AGENTS.md)

## Product assets and public information

- Maintain the website as a static site. Treat the AI Overlay product repository as read-only.
- Use the product repository’s `marketing/` materials and widget source as the reference for AI Overlay’s UI and features. Import reviewed materials into the website. Regular builds use that local snapshot. [Sync procedure](docs/ai-overlay-sync.en.md)
- Link to verified public repositories, releases, downloads, and sponsorship destinations. Leave unverified fields empty and show the availability status. Label native app captures and design mockups with their respective sources.

## Site implementation

- Manage the studio name, logo, site URL, GitHub, sponsorship, and feedback links in the [brand settings](src/config/brand.ts). Manage product metadata in the [product list](src/data/products.ts).
- Provide shared screens in Korean and English. Keep shared UI strings in `src/i18n/messages.ts` and descriptions in the product data. Use `localizedPath` for localized routes.
- Start with static HTML and CSS. Use Astro scripts where interactions require them. Keep API tokens out of the browser and omit tracking scripts.

## Verification and Git

- Run `npm run check` and `npm run build` after changes. Verify UI changes on desktop and mobile, with keyboard navigation, and in light and dark modes.
- Preserve Git history and create focused Conventional Commits. Obtain separate user approval for a remote push and for deployment.
