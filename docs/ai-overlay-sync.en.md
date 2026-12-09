# Syncing AI Overlay product materials

[한국어](ai-overlay-sync.md)

Follow this procedure to update the product description, feature status, versions, and captures on the site. The product repository is read-only. Regular builds and local previews use the imported files.

## Update the snapshot

1. Once the product maintainer updates `marketing/`, run these commands from the **website repository**.

   ```powershell
   npm run sync:ai-overlay -- "<AI Overlay repository path>"
   npm run sync:ai-overlay -- "<AI Overlay repository path>" --check
   ```

2. Review the versions, feature status, and screen captures. Update the translation files below when the English overview or a feature description needs attention.
3. Run the type check and build.

   ```powershell
   npm run check
   npm run build
   ```

`--check` fails if the product materials and the website files differ. The tool reads source text and marketing assets without launching the app or reading local settings, accounts, or chat data.

## Imported materials

| Product repository input | Used on the website |
| --- | --- |
| Short description in `marketing/PRODUCT_OVERVIEW.md` | Korean product description |
| `marketing/FEATURES.json` | Feature names, descriptions, status, target versions, baseline version, and platform |
| `app_version.py`, `docs/CHANGELOG.md` | Source version and date of the documented version |
| `marketing/branding/colors.json`, `desktop/themes.py` | Overlay and Quick Chat themes and independent console palettes |
| `desktop/demo_mode.py`, `desktop/desktop_features.py` | Sample quotas, reset times, and the warning color |
| `marketing/screenshots/`, `marketing/demos/`, `marketing/branding/` | Native Windows PNG and GIF captures and brand assets |

The snapshot is stored in the [marketing data](../src/data/ai-overlay/marketing.json) and [capture and brand assets](../public/products/ai-overlay/). The page identifies native Windows captures and labels the use of sample data.

## Maintained in the website

| Change | Where to edit |
| --- | --- |
| English overview | [Product copy](../src/data/ai-overlay/copy.ts) |
| English feature descriptions | [Translations by feature ID](../src/data/ai-overlay/index.ts). New features display the Korean source until translated |
| Main capture and gallery selection | [Main artwork](../src/components/OverlayArtwork.astro) and [product page](../src/components/AIOverlayPage.astro). A missing file hides its capture or link |
| New themes and Qt layout changes | Compare new captures with the [browser demo](../src/components/OverlayDemo.astro) and [demo styles](../src/styles/overlay-demo.css) |
| Public repository and download links | Add verified destinations to the [product list](../src/data/products.ts) |

The sync updates the documented baseline and the current source version. The product list holds the public release information that visitors use to download the app.
