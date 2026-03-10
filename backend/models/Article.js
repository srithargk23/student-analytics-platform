const mongoose = require("mongoose")

const articleSchema = new mongoose.Schema({

title:String,

category:String,

contentBlocks: [
 {
  type: {
   type: String
  },
  value: {
   type: String
  }
 }
],

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

})

module.exports = mongoose.model("Article",articleSchema)