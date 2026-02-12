import exp from 'express'
import { authenticate,register } from '../Services/authServices.js'
import { userModel } from '../MODELS/UserModel.js'
import { ArticleModel } from '../MODELS/ArticleModel.js'
import { checkAuthor } from '../middleware/checkAuthor.js'
import { verifyToken } from '../middleware/verifyToken.js'
export const authorRoute=exp.Router()

//register author(public)
authorRoute.post('/users',async(req,res)=>{
    let userObj=req.body
  const newUserObj=  await register({...userObj,role:"AUTHOR"})
  res.status(200).json({message:"author created",payload:newUserObj})
})

//authenticate author(public)
// authorRoute.post('/authenticate',async(req,res)=>{
//     //get user credential obj
//     let userCred=req.body//call authenticate function
//    let {token,user}= await authenticate(userCred)
//    res.cookie("token",token,{
//     httpOnly:true,
//     sameSite:"lax",
//     secure:false
//    })
//    res.status(200).json({message:"login success",payload:user})
// })

//create article(protected)
authorRoute.post('/articles',async(req,res)=>{
    //get article from req
    let article=req.body
    //check for the author
    let author=await userModel.findById(article.author)
    if(!author || author.role!=="AUTHOR"){
        return res.status(401).json({message:"error"})
    }
    //create article documnet
     let  newarticledoc= new ArticleModel(article)
    //save
     let createdarticle= await newarticledoc.save()
    //send res
    res.status(200).json({message:"articles created",payload:createdarticle})

})



//read article(protected)
authorRoute.get('/articles/:authorId', verifyToken, async(req,res)=>{
let aid = req.params.authorId

 // check if user exists
 let author = await userModel.findById(aid)

 if(!author){
   return res.status(404).json({message:"Author not found"})
 }

 if(author.role !== "AUTHOR"){
   return res.status(403).json({message:"User is not author"})
 }
// get articles
 let articles = await ArticleModel.find({
   author: aid,
   isArticleActive: true
 })

 res.json({
   message:"Articles fetched",
   payload: articles
 })
})


//edit(protected)
authorRoute.put('/articles',verifyToken,checkAuthor,async(req,res)=>{
    let {articleId,title,category,content,author}=req.body
    let articleofDB=await ArticleModel.findOne({_id:articleId,author:author})
    if(!articleId) {
        return res.status(401).json({message:"article not found"})
    }
    //check article is publisjed by the author recived from client


    let articleUpdate=await ArticleModel.findByIdAndUpdate(articleId,
{
    $set:{title,category,content,author},

},
{new:true},)
res.status(200).json({message:"article updated",payload:articleofDB}) 
})


//delete(soft copy) article(protected)
authorRoute.put('/articles',verifyToken,checkAuthor,async(req,res)=>{
    let aid=req.params.aid
    let author=req.body
     let deleteArticle=await ArticleModel.findOne({_id:articleId,author:author,isArticleActive:true})
    if(!deleteArticle) {
        res.status(401).json({message:"not found"})
    }
    article.isArticleActive=false
    await article.save()

})






















   






//register author
//authenticte author
//credit article
//read articles of author
//edit article
//delete(soft) articles