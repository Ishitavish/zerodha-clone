// auth , isUser ,isAdmin
const jwt = require("jsonwebtoken");
require("dotenv").config();
exports.auth = (req, res, next) => {
  try {
    // extract jwt  token
    // const token = req.body.token;
    //  if(!token){
    //   return res.status(401).json({
    //     success:false,
    //     message:"Token missing",
    //   })
    //  }
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ success: false, message: "Token missing" });
    }

    //  varify th token
    try {
      const decode = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decode;
    } catch (err) {
      res.status(401).json({
        success: false,
        message: " token is invalid",
      });
    }
    next();
  } catch (err) {
    res.status(401).json({
      success: false,
      message: "Somthing went wrong while varifying the token",
    });
  }
};
exports.isUser = (req, res, next) => {
  try {
    if (req.user.role !== "User") {
     return res.status(401).json({
        success: false,
        message: "this is a protected route for User",
      });
    }
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "  Role is not matching",
    });
  }
};

exports.isAdmin = (req, res, next) => {
  try {
    if (req.user.role !== "Admin") {
     return res.status(401).json({
        success: false,
        message: "this is a protected route for admin",
      });
    }
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: " Role is not matching",
    });
  }
};
