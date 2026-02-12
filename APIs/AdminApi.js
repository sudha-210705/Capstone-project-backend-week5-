import exp from 'express'
import { userModel } from '../MODELS/UserModel.js'

import { register,authenticate } from '../Services/authServices.js'
export const adminRoute=exp.Router()


//authenticate admin-alraedy done jn commonapi
//read all articles(optionblal)
//block
adminRoute.put('/block/:userId',async(req,res)=>{
    let uid=req.params.userId
    let updateadmin= await userModel.findByIdAndUpdate(uid,
        {isActive:false},
        {new:true}
    )
    res.status(401).json({message:"blocked user"})
      
         //compare password
})

//unblock users
adminRoute.put('/unblock/:userId',async(req,res)=>{
    let uid=req.params.userId
    let updateadmin= await userModel.findByIdAndUpdate(uid,
        {isActive:true},
        {new:true}
    )
    res.status(401).json({message:"unblocked user"})
      
         //compare password
})
