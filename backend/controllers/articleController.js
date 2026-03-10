const Article = require("../models/Article")

// CREATE
exports.createArticle = async(req,res)=>{

try{

const article = new Article({

title:req.body.title,
category:req.body.category,
contentBlocks:req.body.contentBlocks,
createdBy:req.user.id

})

await article.save()

res.json(article)

}catch(error){

res.status(500).json({error:error.message})

}

}


// GET ALL
exports.getArticles = async(req,res)=>{

const articles = await Article.find().populate("createdBy","name")

res.json(articles)

}

// GET SINGLE ARTICLE
exports.getArticleById = async(req,res)=>{

try{

const article = await Article.findById(req.params.id)

if(!article){
 return res.status(404).json({message:"Article not found"})
}

res.json(article)

}catch(error){

res.status(500).json({error:error.message})

}

}



// UPDATE
exports.updateArticle = async(req,res)=>{

const article = await Article.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
)

res.json(article)

}


// DELETE
exports.deleteArticle = async(req,res)=>{

await Article.findByIdAndDelete(req.params.id)

res.json({message:"Article deleted"})

}