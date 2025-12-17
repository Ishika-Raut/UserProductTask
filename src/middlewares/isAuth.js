const jwt = require("jsonwebtoken");
const isAuth = async (req, res, next) => {
  try {
    const decodeToken = jwt.verify(req.token, process.env.JWT_SECRET);
    if (!decodeToken)
      return res.status(400).json({ message: "Token not found" });
    req.userId = decodeToken.userId;
    console.log("User aunthenticated");
    next();
  } catch (error) {
    console.log("isAuth middleware error", error);
  }
};

module.exports = isAuth;
