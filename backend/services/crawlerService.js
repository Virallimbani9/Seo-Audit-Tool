const axios = require("axios");
const cheerio = require("cheerio");

const crawlSite = async (startUrl) => {
  const visited = new Set();

  const pages = [];

  const domain = new URL(startUrl).hostname;

  const homepage = await axios.get(startUrl);

  const $ = cheerio.load(homepage.data);

  const navLinks = [];

  $("nav a").each((_, el) => {
    const href = $(el).attr("href");

    if (href) {
      navLinks.push(new URL(href, startUrl).href);
    }
  });

  const urls = [...new Set([startUrl, ...navLinks])];

  for (const url of urls) {
    try {
      if (visited.has(url)) continue;

      visited.add(url);

      const parsed = new URL(url);

      if (parsed.hostname !== domain) continue;

      const response = await axios.get(url);

      pages.push({
        url,
        html: response.data,
        status: response.status,
      });
    } catch (err) {
      pages.push({
        url,
        html: "",
        status: err.response?.status || 500,
      });
    }
  }

  return pages;
};

module.exports = crawlSite;