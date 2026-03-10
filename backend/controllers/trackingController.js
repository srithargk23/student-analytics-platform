const Analytics = require("../models/Analytics")

exports.trackView = async (req, res) => {

try{

const { articleId, duration = 0 } = req.body

const studentId = req.user.id

let record = await Analytics.findOne({ articleId, studentId })

if(record){

record.views += 1
record.duration += duration

}else{

record = new Analytics({
articleId,
studentId,
views: 1,
duration
})

}

await record.save()

res.json(record)

}catch(error){

res.status(500).json({ error: error.message })

}

}