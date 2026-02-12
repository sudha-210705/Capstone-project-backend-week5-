import exp from 'express'
import {connect} from 'mongoose'
import {config} from 'dotenv'
import { userRoute } from './APIs/UserApi.js'
import { authorRoute } from './APIs/AuthorApi.js'
import { adminRoute } from  './APIs/AdminApi.js'
import cookieParser from 'cookie-parser'
import { commonRoute } from './APIs/commonApi.js'
config() //process.env
const app=exp() 
//add body parser middleware
app.use(cookieParser())
app.use(exp.json())
app.use("/user-api",userRoute)
app.use("/author-api",authorRoute)
app.use("/admin-api",adminRoute)
app.use('/common-api',commonRoute)

//connect to database
const connectDB=async()=>{
    try{
    await connect(process.env.DB_URL)
    console.log("db connection successfull")
    //start http server
    app.listen(process.env.PORT,()=>console.log("server started"))
    }catch(err){
        console.log("error in DB  connection",err)
    }
}
connectDB()


//dealing with invalid path
app.use((req,res,next)=>{
    console.log(req.url)
res.json({message:`${req.url}  is invalid path`});
})


//error handling midleware
app.use((err,req,res,next)=>{

console.log("err:",err)
res.json({message:"error",reason:err.message})
})




