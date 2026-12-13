const User=require("./models/user.js");
const jwt=require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const {rateLimit} = require("express-rate-limit");

module.exports.isUserExist=(req,res,next)=>{
    const {token,guestToken}=req.cookies;
    try{
        if(token){
            const decodeToken=jwt.verify(token,process.env.JWT_SECRET);
            if(!decodeToken.id){
                return res.status(400).json({success:false,message:"UnAuthorized token"});
            }
            req.user={userId:decodeToken.id,loginUser:"user"};
            return next();
        }
        if(guestToken){
            const decode=jwt.verify(guestToken,process.env.JWT_SECRET);
            req.user={userId:decode.id,loginUser:"guest"};
            return next();
        }
        const newGuestToken=jwt.sign({id:uuidv4()},process.env.JWT_SECRET,{expiresIn:"14d"});
        res.cookie("guestToken",newGuestToken,{
            httpOnly:true,
            secure:true,
            sameSite:"none",
            maxAge:14*24*60*60*1000,
        })
        const decodeGuestToken=jwt.verify(guestToken,process.env.JWT_SECRET);
        req.user={userId:decodeGuestToken.id,loginUser:"guest"};
        return next();
    }catch(err){
        return res.json({success:false,message:err.message});
    }
}
module.exports.isEmailTokenExist=(req,res,next)=>{
    const {emailToken}=req.cookies;
    try{
        if(!emailToken) return res.status(400).json({success:false,message:"OTP expired"});
        const decodeEmailToken=jwt.verify(emailToken,process.env.JWT_SECRET);
        if(decodeEmailToken.id){
            req.user={id:decodeEmailToken.id};
        }else{
            return res.status(400).json({success:false,message:"Invalid User"});
        }
        next();
    }catch(err){
        return next(err);
    }
}
module.exports.isAdmin=async(req,res,next)=>{
    try{
        const {userId}=req.user;
        const user=await User.findById(userId);
        if(!user){
            return res.json({success:false,message:"Permission Denied"});
        }
        if(user.role!=="admin"){
            return res.json({success:false,message:"Permission Denied"});
        }
        next();
    }catch(err){
        return res.json({success:false,message:err.message});
    }
}

module.exports.Rate_Limiter = rateLimit({
    windowMs: 60 * 1000, 
    limit: 5,           
    standardHeaders: "draft-8",
    legacyHeaders: false,

    handler: (req, res) => {
        return res.status(429).json({
            success: false,
            message: "Too many login attempts."
        });
    }

});


