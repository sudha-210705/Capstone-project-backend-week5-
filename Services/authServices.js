import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { userModel } from '../MODELS/UserModel.js';
import {config} from 'dotenv'
//register function

export  const register= async(userobj)=> {
//creste document
    const userdoc= new userModel(userobj)
//validate for empty password
    await userdoc.validate();
//hash and replace password
    userdoc.password=await bcrypt.hash(userdoc.password,10)
//save
    const created= await userdoc.save()
//convert document to object to password
    const newuserobj= created.toObject();
//remove password
    delete newuserobj.password;
//return userobj without password
    return newuserobj
};


//authenticate function

export const authenticate= async({ email, password})=>{
 
    const user= await userModel.findOne({email})
    if (!user)
    {
        const error= new Error("invalid email");
        error.status=401;
        throw error;
    }
     //compare password
    const macth= await bcrypt.compare(password,user.password)
    if(!macth)
    {
        const err= new Error("invalid password");
        err.status=400;
        throw err;        
    }
 
    if(user.isActive===false)
    {
        const err= new Error("your account is blocked pls contact admin");
        err.status=403;
        throw err;        
    }
    //
    //generate token
    const token=jwt.sign({userid: user._id,role:user.role,email:user.email},
        process.env.JWT_SECRET,
        { expiresIn: "1h"})
        const userobj=user.toObject();
        delete userobj.password;

        return {token, user:userobj}
}