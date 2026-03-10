const Highlight = require("../models/Highlight")

exports.saveHighlight = async(req,res)=>{

try{

const highlight = new Highlight({
studentId:req.body.studentId,
articleId:req.body.articleId,
text:req.body.text,
timestamp:new Date()
})

await highlight.save()

res.json(highlight)

}catch(error){

res.status(500).json({error:error.message})

}

}


exports.getHighlights = async(req,res)=>{

const highlights = await Highlight.find({
studentId:req.params.studentId
})

res.json(highlights)

}