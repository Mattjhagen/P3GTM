# Google Search Setup for p3lending.space

## 1. Register & verify site

1. Add `https://p3lending.space/` to Google Search Console.
2. Use one of:
   - Meta tag: set `google-site-verification` in `index.html` to the code provided.
   - HTML file: upload the token file to `https://p3lending.space/<code>.html`.
   - DNS record: add the TXT value to your domain provider.

## 2. Submit sitemap

Send `https://p3lending.space/sitemap.xml` under **Sitemaps** in Search Console.

## 3. Ping Google after substantive updates

- Run `npm run seo:google-ping` (with `GOOGLE_SITEMAP_URL` env var if not default) to hit `https://www.google.com/ping?sitemap=…`.
- Integrate the same command into deploy scripts or CI (e.g., `just` task or GitHub Action) so the sitemap gets pinged when content changes.

## 4. Manual indexing / quality checks

- Use URL Inspection in Search Console for critical pages to confirm they are crawlable, canonical, and pass Core Web Vitals.
- Monitor Coverage and Core Web Vitals reports; resolve `not indexed` or `Poor` issues by fixing crawlability or performance before rerunning the ping step.
