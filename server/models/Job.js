const mongoose = require("mongoose"); 
 
const jobSchema = new mongoose.Schema({ 
  title:       { type: String, required: true }, 
  company:     { type: String, required: true }, 
  location:    { type: String, required: true }, 
  salary:      { type: String },           // e.g. "₹6-8 LPA" 
  description: { type: String, required: true }, 
  type:        { type: String, enum: ["Full-time","Part-time","Remote"], default: "Full-time" }, 
  postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },  // links to the employer 
}, { timestamps: true });     // auto-adds createdAt and updatedAt 
 
module.exports = mongoose.model("Job", jobSchema); 
