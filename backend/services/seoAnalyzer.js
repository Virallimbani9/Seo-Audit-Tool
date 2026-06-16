const cheerio = require("cheerio");

const analyzePage = (html, url, status) => {
  const $ = cheerio.load(html);

  const issues = [];

  const title = $("title").text();

  if (!title) {
    issues.push("TITLE_MISSING");
  }

  if (title.length < 30 || title.length > 65) {
    issues.push("TITLE_LENGTH_INVALID");
  }

  const metaDescription = $('meta[name="description"]').attr("content") || "";

  if (!metaDescription) {
    issues.push("META_DESCRIPTION_MISSING");
  }

  if (
    metaDescription.length < 70 ||
    metaDescription.length > 160
  ) {
    issues.push("META_DESCRIPTION_INVALID");
  }

  const h1Count = $("h1").length;

  if (h1Count !== 1) {
    issues.push("INVALID_H1_COUNT");
  }

  const canonical = $('link[rel="canonical"]').attr("href");

  if (!canonical) {
    issues.push("CANONICAL_MISSING");
  }

  const robots = $('meta[name="robots"]').attr("content");

  if (robots?.includes("noindex")) {
    issues.push("NOINDEX");
  }

  const pageSizeKb =
    Buffer.byteLength(html, "utf8") / 1024;

  if (pageSizeKb > 2048) {
    issues.push("PAGE_TOO_LARGE");
  }

  const internalLinks = $("a").length;

  return {
    url,
    status_code: status,
    issues,

    metrics: {
      title_length: title.length,
      meta_description_length:
        metaDescription.length,
      h1_count: h1Count,
      page_size_kb: Number(pageSizeKb.toFixed(2)),
      internal_link_count: internalLinks,
    },
  };
};

module.exports = analyzePage;