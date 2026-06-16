const router = require("express").Router();

const {
  startAudit,
  getAudit,
} = require("../controllers/auditController");

router.post("/", startAudit);

router.get("/:id", getAudit);

module.exports = router;