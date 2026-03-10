const express = require("express")
const router = express.Router()

const auth = require("../middleware/authMiddleware")

const {
createArticle,
getArticles,
getArticleById,
updateArticle,
deleteArticle
} = require("../controllers/articleController")

router.post("/",auth,createArticle)

router.get("/",auth,getArticles)      // GET ALL ARTICLES

router.get("/:id",auth,getArticleById)

router.put("/:id",auth,updateArticle)

router.delete("/:id",auth,deleteArticle)

module.exports = router