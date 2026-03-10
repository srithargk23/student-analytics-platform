const express = require("express")
const router = express.Router()

const { 
  getAnalytics,
  getStudentAnalytics,
  getTeacherAnalytics
} = require("../controllers/analyticsController")

const auth = require("../middleware/authMiddleware")

// Teacher analytics
router.get("/", auth, getAnalytics)

// Student analytics (pie chart data)
router.get("/student", auth, getStudentAnalytics)

router.get("/teacher", auth, getTeacherAnalytics)

module.exports = router