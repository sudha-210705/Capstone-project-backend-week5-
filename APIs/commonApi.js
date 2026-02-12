import exp from 'express'
import bcrypt from 'bcrypt'
import { authenticate,register } from '../Services/authServices.js'
import { userModel } from '../MODELS/UserModel.js'
export const commonRoute=exp.Router()

//login
commonRoute.post('/login',async(req,res)=>{
    //get user cred obj
   let userCred=req.body//call authenticate function
   let {token,user}= await authenticate(userCred)
   //save the token as http only cookie
   res.cookie("token",token,{
    httpOnly:true,
    sameSite:"lax",
    secure:false
   })
   res.status(200).json({message:"login success",payload:user})
})

//logout
commonRoute.get('/logout',(req,res)=>{
    res.clearCookie('token',{
        httpOnly:true,
        secure:false,
        sameSite:"lax"
    });
    res.status(200).json({message:"logged out successfully"});

})
commonRoute.put("/change-password", async (req, res) => {
  try {
    let { email, currentPassword, newPassword } = req.body;
    if (!email || !currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Missing fields",
        received: req.body
      });
    }
    let user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (!user.password) {
      return res.status(500).json({
        message: "User password missing in DB",
        user
      });
    }
    let isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect current password" });
    }
    let hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password updated successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});









