import exp from 'express'
import { register } from '../Services/authServices.js'
import { verifyToken } from '../middleware/verifyToken.js'
import { checkAuthor } from '../middleware/checkAuthor.js'
import { userModel } from '../MODELS/UserModel.js'
import { ArticleModel } from '../MODELS/ArticleModel.js'

export const userRoute = exp.Router()
userRoute.post('/users', async (req,res)=>{
    let userObj = req.body

    let newUser = await register({...userObj, role:"USER"})

    res.status(200).json({
        message:"User created",
        payload:newUser
    })
})
userRoute.get('/articles/:userId', verifyToken, async(req,res)=>{
    let uid = req.params.userId

    let user = await userModel.findById(uid)

    if(!user || user.role !== "USER"){
        return res.status(401).json({message:"Invalid user"})
    }

    // get articles of this user
    let articles = await ArticleModel.find({
        author: uid,
        isArticleActive: true
    })

    res.status(200).json({
        message:"User articles",
        payload: articles
    })
})
userRoute.post('/comment/:articleId', verifyToken, async(req,res)=>{
    let articleId = req.params.articleId
    let { comment } = req.body

    // check article exists
    let article = await ArticleModel.findById(articleId)

    if(!article){
        return res.status(404).json({message:"Article not found"})
    }

    // create comment object
    let newComment = {
        user: req.user.id,   // comes from token middleware
        comment
    }

    // push comment
    article.comments.push(newComment)

    await article.save()

    res.status(200).json({
        message:"Comment added",
        payload: article
    })
})








