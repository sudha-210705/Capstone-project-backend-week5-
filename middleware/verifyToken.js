import jwt from 'jsonwebtoken'
import {config} from 'dotenv'
config()
export const verifyToken=async(req,res,next)=>{

//read token from req
let token=req.cookies.token; //{token:""}
console.log("token :",token)
if(token===undefined) {
    res.status(400).json({message:"unauthorized,please login"})
}
//verify the validity of token(decoding the token)
let decoded=jwt.verify(token,process.env.JWT_SECRET)
req.user = decoded;
next()
//forward request to next middleware or route
}