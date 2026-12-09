# Syncing AI Overlay product materials

[한국어](ai-overlay-sync.md)

When AI Overlay’s features or screens change, follow these steps to update the description, versions, and screenshots on the site. The sync tool reads from the product repository and saves copies in the website repository. Regular builds and local previews use those copies.

## Update the website materials

1. After the product maintainer updates `marketing/` in AI Overlay, run the following commands from the **website repository**.

   ```powershell
   npm run sync:ai-overlay -- "<AI Overlay repository path>"
   npm run sync:ai-overlay -- "<AI Overlay repository path>" --check
   ```

2. Check that the new versions, feature status, and screenshots appear as expected. If the English overview or feature descriptions also need changes, use the translation files listed below.
3. Run the type check and build.

   ```powershell
   npm run check
   npm run build
   ```

The second command uses `--check` to compare the website’s copies with the originals. If they differ, it tells you which file needs updating. The tool reads product source files and marketing materials. It can run with the app closed and without access to local settings, accounts, or chats.

## Imported materials

| Files from the product repository | What the site uses |
| --- | --- |
| Short description in `marketing/PRODUCT_OVERVIEW.md` | Korean product description |
| `marketing/FEATURES.json` | Feature names, descriptions, status, target versions, baseline version, and platform |
| `app_version.py`, `docs/CHANGELOG.md` | Source version and date of the documented version |
| `marketing/branding/colors.json`, `desktop/themes.py` | Overlay and Quick Chat themes and independent console palettes |
| `desktop/demo_mode.py`, `desktop/desktop_features.py` | Sample quotas, reset times, and the warning color |
| `marketing/screenshots/`, `marketing/demos/`, `marketing/branding/` | Native Windows PNG and GIF captures and brand assets |

The import saves product information in a JSON file and places screenshots and GIFs in the assets folder. The product page explains that the screenshots come from the Windows app and use sample data. [Marketing data](../src/data/ai-overlay/marketing.json) · [Screenshots and brand assets](../public/products/ai-overlay/)

## What to edit in the website repository

| Change | Where to edit |
| --- | --- |
| English overview | [Product copy](../src/data/ai-overlay/copy.ts) |
| English feature descriptions | Add a translation using the feature ID. The page shows the original Korean until you add one. [Feature translations](../src/data/ai-overlay/index.ts) |
| Main screenshot and gallery | Choose which screenshots to display. When there’s an English capture, add it to the screenshot map. The default capture appears when there’s no English one. [Screenshot map](../src/data/ai-overlay/index.ts) · [Product page](../src/components/AIOverlayPage.astro) |
| Themes and Qt layout changes | Compare the new app screenshots with the browser demo. [Demo component](../src/components/OverlayDemo.astro) · [Demo styles](../src/styles/overlay-demo.css) |
| Public repository and download links | Verify the URLs before adding them. [Product list](../src/data/products.ts) |

The sync updates the reference version from the documentation and the current source version. Features with a baseline starting with `post-` appear in the development preview. Set the downloadable public release in the product list.
