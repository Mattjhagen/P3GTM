#!/usr/bin/env node

const args = process.argv.slice(2);
const key = process.env.INDEXNOW_KEY;
const host = process.env.INDEXNOW_HOST || "p3lending.space";
const keyLocation = process.env.INDEXNOW_KEY_LOCATION || `https://${host}/${key}.txt`;

if (!key) {
  console.error("Missing INDEXNOW_KEY environment variable.");
  console.error("Set INDEXNOW_KEY and rerun: npm run seo:indexnow -- <url1> <url2>");
  process.exit(1);
}

const urls =
  args.length > 0
    ? args
    : [`https://${host}/`];

const payload = {
  host,
  key,
  keyLocation,
  urlList: urls,
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(payload),
});

if (!response.ok) {
  const body = await response.text();
  console.error(`IndexNow submission failed: HTTP ${response.status}`);
  if (body) console.error(body);
  process.exit(1);
}

console.log("IndexNow submission accepted.");
console.log(`Host: ${host}`);
console.log(`URLs submitted: ${urls.length}`);
