const Analytics = require("../models/Analytics")
const Article = require("../models/Article")

exports.getAnalytics = async (req,res)=>{

try{

const data = await Analytics.aggregate([
{
$group:{
_id:"$articleId",
totalViews:{ $sum:"$views"},
totalDuration:{ $sum:"$duration"}
}
}
])

res.json(data)

}catch(error){

res.status(500).json({error:error.message})

}

}

exports.getArticleById = async (req,res)=>{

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

exports.getStudentAnalytics = async (req,res)=>{

try{

const studentId = req.user.id

const data = await Analytics.aggregate([

{
$match:{ studentId }
},

{
$lookup:{
from:"articles",
localField:"articleId",
foreignField:"_id",
as:"article"
}
},

{
$unwind:"$article"
},

{
$group:{
_id:"$article.category",
timeSpent:{ $sum:"$duration"}
}
}

])

const formatted = data.map(d=>({
category:d._id,
timeSpent:d.timeSpent
}))

res.json(formatted)

}catch(error){

res.status(500).json({error:error.message})

}

}

exports.getTeacherAnalytics = async (req,res)=>{

try{

const data = await Analytics.aggregate([

{
$lookup:{
from:"users",
localField:"studentId",
foreignField:"_id",
as:"student"
}
},

{
$unwind:"$student"
},

{
$lookup:{
from:"articles",
localField:"articleId",
foreignField:"_id",
as:"article"
}
},

{
$unwind:"$article"
},

{
$project:{
student:"$student.name",
article:"$article.title",
views:1,
duration:1
}
}

])

res.json(data)

}catch(error){

res.status(500).json({error:error.message})

}

}