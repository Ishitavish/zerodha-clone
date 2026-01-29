
const express = require("express");
const router = express.Router();

const {login,signup}= require("../controllers/authController");
const{auth,isUser,isAdmin} = require("../middleware/authMiddleware");

router.post("/login" , login);
router.post("/signup" , signup);

// Protected route->yani jiske pas jo role hoga wo wahi route dekh payga
// testing protc route
router.get("/test" , auth, (req,res)=>{
res.json({
    success:true,
    message:"welcome to the protected route for  test" 
});
})
router.get("/user" , auth,isUser,(req,res)=>{
res.json({
    success:true,
    message:"welcome to the protected route for  Users"
});
});

router.get("/admin" , auth,isAdmin,(req,res)=>{
res.json({
    success:true,
    message:"welcome to the protected route for  Admin"
});
});

module.exports=router;

