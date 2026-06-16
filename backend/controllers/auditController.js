const { v4: uuidv4 } = require("uuid");

const Audit = require("../models/Audit");

const crawlSite = require("../services/crawlerService");

const analyzePage = require("../services/seoAnalyzer");

exports.startAudit = async (req, res) => {
  try {
    const { url } = req.body;

    const crawledPages = await crawlSite(url);

    const analyzedPages = crawledPages.map((page) =>
      analyzePage(
        page.html,
        page.url,
        page.status
      )
    );

    const summary = {
      missing_titles: analyzedPages.filter((p) =>
        p.issues.includes("TITLE_MISSING")
      ).length,

      multiple_h1: analyzedPages.filter(
        (p) => p.metrics.h1_count > 1
      ).length,

      noindex_pages: analyzedPages.filter((p) =>
        p.issues.includes("NOINDEX")
      ).length,

      non_200_pages: analyzedPages.filter(
        (p) => p.status_code !== 200
      ).length,
    };

    const audit = await Audit.create({
      audit_id: uuidv4(),
      url,
      summary,
      pages: analyzedPages,
    });

    res.status(201).json({
      audit_id: audit.audit_id,
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getAudit = async (req, res) => {
  const audit = await Audit.findOne({
    audit_id: req.params.id,
  });

  res.json(audit);
};