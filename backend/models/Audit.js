const mongoose = require("mongoose");

const PageSchema = new mongoose.Schema({
  url: String,
  status_code: Number,
  issues: [String],

  metrics: {
    title_length: Number,
    meta_description_length: Number,
    h1_count: Number,
    page_size_kb: Number,
    internal_link_count: Number,
  },
});

const AuditSchema = new mongoose.Schema(
  {
    audit_id: String,

    url: String,

    summary: {
      missing_titles: Number,
      multiple_h1: Number,
      noindex_pages: Number,
      non_200_pages: Number,
    },

    pages: [PageSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Audit", AuditSchema);