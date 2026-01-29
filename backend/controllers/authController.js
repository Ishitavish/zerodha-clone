const User = require("../model/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

/* SIGNUP */
exports.signup = async (req, res) => {
  try {
    // get data from req-body
   const { name, email, password } = req.body;

const role = "User";   // 🔥 default role

if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
   // check if user already exist
    const existingUser = await User.findOne({ email });        //db m req ki body se mail leke check kro existing mail hai  kya
    if (existingUser) {     //agr existing mail hai to res.status me dedo user exist already
      return res.status(400).json({ 
        success:false,
        message: "User already exists" });
    }
 

    // secure password
    let hashedPassword ;

    try{
     hashedPassword = await bcrypt.hash(password, 10);   //2 parameter 1st->password(jise ham hash karna  chate hai) , 2nd->10(number of rounds)
    }catch(err){
     return res.status(500).json({ 
       success:false,
      message: "Signup failed (Err in Hashing password)"
     });
    }
    
    // create entry for usr
     const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    })
    return res.status(200).json({
      success:true,
      message:'User Created Successfully'
    })

    // const token = createSecretToken(user._id);\

  } catch (err) {
    res.status(500).json({ 
      success:false,
      message: "User cannot be registered ,please try again later" 
    });
  }
};

/* LOGIN */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "User is not registered" });
    }
     

    // generate  payload
    const payload = {
      email:user.email,
      id:user._id,
      role:user.role,
    }
    // varify password and generate jwt
    const isMatch = await bcrypt.compare(password, user.password);
  
    if (isMatch) {
      //paswrd match  (create  token)
      let token = jwt.sign(payload,process.env.JWT_SECRET,{
        expiresIn:"3d"
      });


        // user = user.toObject();
        user.token=token;
      user.password=undefined;
    


      // create cookie  (cookie k ander 3 parameter pass hote h 1->cookie ka name   , 2->cookie ka data, 3->kuch options)
      const options={
  expires:new Date(Date.now()+ 3* 24*60*60*1000),
  httpOnly:true,
      }
      res.cookie("token" ,token , options).status(200).json({
         success:true,
         token,
         user,
         message:'User Logged in succesfuly',

      });

    }else{
      // password not match
       res.status(403).json({
        success:false,
        message:"Password incorrect",
       });
    }

  } catch (err) {
  console.log("🔥 LOGIN ERROR =", err);
  res.status(500).json({
    success: false,
    message: err.message
  });
}
};
