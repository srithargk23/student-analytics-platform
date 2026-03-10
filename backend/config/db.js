const mongoose = require("mongoose")

const connectDB = async () => {
 await mongoose.connect("mongodb://localhost:27017/student_analytics")

 console.log("MongoDB Connected")
}

module.exports = connectDB