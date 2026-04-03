const passport = require("passport");
const { register, protectRoute, isAuth, logout, searchForUsers, editProfile, getProfileById } = require("../controllers/auth.controller");
const { User } = require("../models/user.model");
const { upload } = require("../methods/multer");
require("dotenv").config()
const authRouter = require("express").Router();
authRouter.route("/register").post(register)
authRouter.route("/login").post(passport.authenticate('local', { failureRedirect: '/login' }),async(req,res)=> {

    //res.redirect(process.env.client_url)
    const user = await User.findById(req.user._id).select("-password").populate([
  { path: "connections", select: "-password -email" },
  { path: "followers", select: "-password -email" },
  { path: "following", select: "-password -email" }
])

    

    res.json({
        success:true,
        user
        
    })
})


authRouter.route("/google").get(passport.authenticate('google', { scope: ['profile','email'] }))
authRouter.route("/google/callback").get(passport.authenticate('google', { failureRedirect: '/login' }),(req,res)=> {
    res.redirect(process.env.client_url)

})
authRouter.route("/is-auth").get(protectRoute,isAuth)
authRouter.route("/logout").get(protectRoute,logout)
authRouter.route("/search-users").post(protectRoute,searchForUsers)
authRouter.route("/edit-profile").post(protectRoute,upload.fields([{
    name:"profilePicture",
    maxCount:1
},{
    name:"coverPicture",
    maxCount:1
}]),editProfile)
authRouter.route("/profile/:id").get(protectRoute,getProfileById)


module.exports = {
    authRouter
}