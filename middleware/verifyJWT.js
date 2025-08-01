const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyJWT = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.sendStatus(401); //Unauthorized
  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) {
         console.log("❌ Token verification failed");
      return res.sendStatus(403); //invalid token, 403 means forbidden
    }
    console.log("✅ Token verified:", decoded);
    req.user = decoded.UserInfo.username;
    req.roles = decoded.UserInfo.roles
    next();
  });
};

module.exports = verifyJWT;
