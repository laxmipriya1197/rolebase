const User=require("../models/user");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken")
exports.registerUser=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        // console.log(name)
        const hashedPassword=await bcrypt.hash(password,10);
        const user=new User({
            name,
            email,
            password:hashedPassword
        });
        // console.log("user")
        res.json({message:"registered successfully",user});
    }
    catch(error){
        res.json({message:"error ", error})
    }
}
exports.loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
       const user= await User.findOne({email});
       if(!user){
        return res.json({message:"user not found"});
       }
       const isMatch=await bcrypt.compare(password,user.password);
       if(!isMatch){
        res.json({message:"invalid credentials"});
       }
       const token =jwt.sign(
        {id:user._id},
        "secretkey",
        {expiresIn:"1d"}
       )

        res.json({message:"logged in successfully",token});
    }
    catch(error){
        res.json({message:"error"})
    }
}