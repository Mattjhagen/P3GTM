const fetch = global.fetch;

const buildStatus = (utils, title, summary) => {
  utils.status.show({ title: "IndexNow", summary: `${title}: ${summary}` });
};

module.exports = {
  onPostBuild: async ({ inputs, utils }) => {
    const host = process.env.INDEXNOW_HOST || "p3lending.space";
    const key = process.env.INDEXNOW_KEY;
    if (!key) {
      buildStatus(utils, "Skipped", "INDEXNOW_KEY is not set");
      return;
    }

    const urls = Array.isArray(inputs.urls) && inputs.urls.length > 0
      ? inputs.urls
      : [`https://${host}/`];

    const keyLocation =
      process.env.INDEXNOW_KEY_LOCATION || `https://${host}/${key}.txt`;

    const payload = {
      host,
      key,
      keyLocation,
      urlList: urls,
    };

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = await response.text();
      buildStatus(utils, "Failed", `HTTP ${response.status}`);
      utils.build.failBuild(
        `IndexNow submission failed (HTTP ${response.status}): ${body || "no body"}`
      );
      return;
    }

    buildStatus(utils, "Submitted", `${urls.length} URL(s)`);
  },
};
