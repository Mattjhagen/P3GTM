# Bing Webmaster Setup for p3lending.space

This project now includes Bing-specific SEO files and metadata:

- `public/robots.txt`
- `public/sitemap.xml`
- `public/BingSiteAuth.xml`
- `index.html` (`msvalidate.01`, `bingbot`, canonical, structured data)
- `scripts/indexnow-submit.mjs`

## 1. Verify Site in Bing Webmaster Tools

Use one verification method:

1. XML file verification:
- Open `public/BingSiteAuth.xml`
- Replace `REPLACE_WITH_BING_VERIFICATION_CODE` with your real Bing code
- Deploy
- Verify in Bing Webmaster Tools

2. Meta tag verification:
- Open `index.html`
- Set `msvalidate.01` to your real code
- Deploy
- Verify in Bing Webmaster Tools

## 2. Submit Sitemap

Submit:

`https://p3lending.space/sitemap.xml`

This sitemap is also declared in `robots.txt`.

## 3. Enable IndexNow

1. Generate an IndexNow key.
2. Upload `<key>.txt` at your domain root so this URL works:
   `https://p3lending.space/<key>.txt`
3. Set env vars:

```env
INDEXNOW_KEY=your_generated_key
INDEXNOW_HOST=p3lending.space
INDEXNOW_KEY_LOCATION=https://p3lending.space/your_generated_key.txt
```

4. Submit updated URLs after deploy:

```bash
npm run seo:indexnow -- https://p3lending.space/
```

You can pass multiple URLs in one command.

## 4. Automate IndexNow on Netlify

Netlify now runs `netlify/plugins/indexnow` after each build when `INDEXNOW_KEY` is provided. The plugin submits the URLs listed at build time (`docs/BING_WEBMASTER_SETUP.md`) and fails the build if IndexNow rejects the payload, so deployment logs will contain the submission status.
