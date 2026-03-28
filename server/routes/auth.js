const express = require("express"); 
const router = express.Router(); 
const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken"); 
const User = require("../models/User"); 
 
// REGISTER 
router.post("/register", async (req, res) => { 
  const { name, email, password, role } = req.body; 
  try { 
    // Check if user already exists 
    const existing = await User.findOne({ email }); 
    if (existing) return res.status(400).json({ message: "Email already in use" }); 
 
    // Hash the password — NEVER store plain text passwords 
    const hashedPassword = await bcrypt.hash(password, 10);  // 10 = salt rounds 
 
    const user = await User.create({ name, email, password: hashedPassword, role }); 
 
    // Create JWT token 
    const token = jwt.sign( 
      { id: user._id, role: user.role },   // payload — what we store in token 
      process.env.JWT_SECRET, 
      { expiresIn: "7d" }                  // token expires in 7 days 
    ); 
 
    res.status(201).json({ token, user: { id: user._id, name: user.name, role: user.role } }); 
  } catch (err) { 
    res.status(500).json({ message: "Server error" }); 
  } 
}); 
 
// LOGIN 
router.post("/login", async (req, res) => { 
  const { email, password } = req.body; 
  try { 
    const user = await User.findOne({ email }); 
    if (!user) return res.status(400).json({ message: "Invalid credentials" }); 
 
    // Compare plain password with hashed one in DB 
    const isMatch = await bcrypt.compare(password, user.password); 
 
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" }); 
 
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" }); 
    res.json({ token, user: { id: user._id, name: user.name, role: user.role } }); 
  } catch (err) { 
    res.status(500).json({ message: "Server error" }); 
  } 
}); 
 
module.exports = router; 
