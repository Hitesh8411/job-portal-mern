const express = require("express"); 
const cors = require("cors"); 
const mongoose = require("mongoose"); 
require("dotenv").config(); 

const app = express(); 

// Middleware
app.use(cors());                        // allows React to call this API 
app.use(express.json());               // allows reading JSON from request body 

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/jobs", require("./routes/jobs"));
app.use("/api/applications", require("./routes/applications"));

// Test route
app.get("/", (req, res) => { 
  res.json({ message: "Job Portal API is running" }); 
}); 

// Connect to MongoDB then start server 
mongoose.connect(process.env.MONGO_URI) 
  .then(() => { 
    console.log("MongoDB connected"); 
    app.listen(5000, () => console.log("Server on port 5000")); 
  }) 
  .catch(err => console.log(err)); 