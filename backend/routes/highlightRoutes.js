const express = require("express")
const router = express.Router()

const { saveHighlight, getHighlights } = require("../controllers/highlightController")

router.post("/", saveHighlight)
router.get("/:studentId", getHighlights)

module.exports = router