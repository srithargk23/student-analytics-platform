const express = require("express")
const router = express.Router()

const { trackView } = require("../controllers/trackingController")

router.post("/", trackView)

module.exports = router