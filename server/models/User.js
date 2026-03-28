const mongoose = require("mongoose"); 
 
const userSchema = new mongoose.Schema({ 
  name:     { type: String, required: true }, 
  email:    { type: String, required: true, unique: true }, 
  password: { type: String, required: true },   // will store HASHED password, never plain 
  role:     { type: String, enum: ["employer", "seeker"], required: true }, 
}, { timestamps: true }); 
 
module.exports = mongoose.model("User", userSchema); 
