import { userModel } from "../MODELS/UserModel.js"

export const checkAuthor=async(req,res,next)=>{
    //get author id
    let aid=req.body.author || req.params?.authorId
    //verify author

  let author=await userModel.findById(aid)
      if(!author ){
          return res.status(401).json({message:"invalid author"})
      }
      if(author.role!=='AUTHOR') {
        return res.status(403).json({message:"user is not author"})
      }
      if(!author.isActive) {
        res.status(403).json({message:"author accouint is not active"})
      }
      next();
}