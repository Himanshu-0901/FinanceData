import User from "../models/user.models.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from "../config/config.js";

export const loginUser = async(req,res)=>{
    const {email,password} = req.body;
    try{
    const findUser = await User.findOne({email});
    const isPassword = await bcrypt.compare(password, findUser?.password || "");

    if(findUser && isPassword){
        const token = jwt.sign({userId:findUser.id},config.jwtSecret,{
        expiresIn:"2h"
    })
    console.log(token)
    res.cookie("AccessToken",token,{
        maxAge: 15 * 24 * 60 * 60 * 1000,     
        httpOnly:true,                       
        sameSite:"strict",                    
        secure:config.node_env !=="development"
    })

    res.status(200).json({message:"Login successful",data:{name:findUser.name,email:findUser.email,role:findUser.role}});
    
      } else {
      return res.status(400).json({ error: "Invalid credentials" });
    }
  } catch (error) {
    console.log(`Error in login - ${error.message}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
}