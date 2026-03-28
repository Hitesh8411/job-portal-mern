const jwt = require("jsonwebtoken"); 
 
const verifyToken = (req, res, next) => { 
  const authHeader = req.headers.authorization; 
  // Token comes as: "Bearer eyJhbGciOi..." 
  if (!authHeader) return res.status(401).json({ message: "No token" }); 
 
  const token = authHeader.split(" ")[1];  // get just the token part 
  try { 
    const decoded = jwt.verify(token, process.env.JWT_SECRET); 
    req.user = decoded;  // attach user info to request so routes can use it 
    next();              // proceed to the route 
  } catch { 
    res.status(403).json({ message: "Invalid token" }); 
  } 
}; 
 
module.exports = verifyToken; 
