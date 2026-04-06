import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';
import User from '../models/user.models.js';

// Authentication Middleware 
export const authenticate = async (req, res, next) => {
    try{
        const token = req.cookies.AccessToken;
        if(!token){
            return res.status(401).json({error:"Unauthorized - No Token Provided."})
        }

        const decoded = jwt.verify(token,config.jwtSecret);
        if(!decoded){
            return res.status(401).json({error:"Unauthorized - Invalid Token"})
        }
       
        const findUser = await User.findById(decoded.userId).select("-password")
        if(!findUser){
            return res.status(404).json({error:"User Not Found"})
        }

        req.user = findUser
        //console.log(req.user)
        next();
    }
    catch(error){
        console.log(`Error in Authenticate Middleware - ${error.message}`)
        res.status(501).json({error:"Internal server error"})
    }
    
};

// Authorization Middleware
export const authorize = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                error: `Access Denied. Required roles: ${allowedRoles.join(', ')}` 
            });
        }
        next();
    };
};