#!/usr/bin/env node

const sitemap = process.env.GOOGLE_SITEMAP_URL || "https://p3lending.space/sitemap.xml";
const url = `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemap)}`;

const response = await fetch(url, {
  method: "GET",
});

if (!response.ok) {
  const body = await response.text();
  console.error(`Google sitemap ping failed: HTTP ${response.status}`);
  if (body) console.error(body);
  process.exit(1);
}

console.log(`Google sitemap ping accepted (${sitemap}). Status ${response.status}`);
