# LayerWorks repository instructions

[한국어 원본](AGENTS.md)

## Product assets and public information

- This repository contains the static website. Use the AI Overlay repository as a read-only reference.
- When describing AI Overlay, refer to the product repository’s `marketing/` files and widget source. Review the materials before importing them. The site builds from those copies. [Sync procedure](docs/ai-overlay-sync.en.md)
- Before adding links to repositories, releases, downloads, or sponsorship pages, check that they’re publicly accessible. If you can’t verify a link, leave its setting blank and show an availability message. Label screenshots from the app and design mockups so readers can tell them apart.

## Site implementation

- Put the studio name, logo, site URL, GitHub, sponsorship, and feedback links in the brand settings. Keep each product’s information in the product list. [Brand settings](src/config/brand.ts) · [Product list](src/data/products.ts)
- Provide shared pages in Korean and English. Keep common interface text in `src/i18n/messages.ts` and descriptions in the product data. Build language-specific paths with `localizedPath`.
- Use static HTML and CSS for the page and add Astro scripts where a user interaction needs them. Keep API tokens and tracking scripts out of the browser.

## Verification and Git

- Run `npm run check` and `npm run build` after making changes. For UI changes, check both desktop and mobile layouts, keyboard navigation, and light and dark modes.
- Preserve Git history and use Conventional Commits to record one feature or change at a time. Get the user’s approval before pushing to a remote or deploying, with separate approval for each.
