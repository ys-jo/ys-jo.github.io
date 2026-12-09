# Deploy to GitHub Pages

[한국어](deployment.md)

Pushes and pull requests check and build the website. To publish, someone must run the workflow from `main` and select `deploy`. [Workflow file](../.github/workflows/website.yml)

## Review the build before deploying

```powershell
npm ci
npm run check
npm run build
npm run preview
```

1. Open the home page, product page, guide, and FAQ in both English and Korean.
2. Check that download and sponsorship links that are awaiting public URLs show their pending status.
3. Check the output for `robots.txt`, `sitemap-index.xml`, and the social images. The brand settings define the site’s canonical URL. [Brand settings](../src/config/brand.ts)

## Publish after approval

1. Confirm that the approved changes are on `main` on GitHub. For the first deployment, open the repository’s **Settings → Pages** and select **GitHub Actions** as its publishing source. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Open **Actions → LayerWorks website → Run workflow** and select `main`. For an approved deployment, select `deploy` and run the workflow. [Custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
3. After the deployment succeeds, open the Pages URL from the run and check the home and product pages. Check `/ko/`, the guides in both languages, and `/robots.txt` as well.

## Roll back a deployment

If a published change causes a problem, prepare a new commit on `main` that reverts the change. Verify the previous behavior locally, then push and redeploy through the same manual workflow within the scope of the user’s approval. This preserves the Git history.
