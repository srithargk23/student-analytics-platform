const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/articles", require("./routes/articleRoutes"))
app.use("/api/analytics", require("./routes/analyticsRoutes"))
app.use("/api/student/highlights", require("./routes/highlightRoutes"))
app.use("/api/tracking", require("./routes/trackingRoutes"))

app.listen(5000, () => console.log("Server running"))