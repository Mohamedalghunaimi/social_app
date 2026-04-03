const { getCloudinaryResults, getCloudinaryResults2 } = require("../methods/cloudinary")
const { User } = require("../models/user.model")
const bcrypt = require("bcryptjs")
const register = async(req,res)=> {
    const {email,username,password,fullname} = req.body
    if(!email||!username||!password||!fullname) {
        return res.json({
            success:false,
            message:"missing details"
        })
    }
    try {
        const user = await User.findOne({email})
        if(user) {
            return res.json({
                success:false,
                message:"user is already exist"
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);   
        const newUser = new User({
            email,username,password:hashPassword,fullname
        }) 
        await newUser.save();
        res.json({
            success:true,
            message:"successfully ! please login"
        })
    } catch (error) {
        console.log(error)
    }
}
const protectRoute = (req,res,next)=> {
    if(!req.user) {
        return res.json({
            success:false,
            message:"not authorized"
        })

    }
    next()
}

const isAuth = async(req,res)=> {
    const {_id} = req.user
    try {
        const user = await User.findById(_id).select("-password").populate([
  { path: "connections", select: "-password -email" },
  { path: "followers", select: "-password -email" },
  { path: "following", select: "-password -email" }
])
        res.json({
            success:true,
            user
        })
    } catch (error) {
        console.log(error)
    }
}
const logout = async (req,res)=> {
    try {
        req.logout((err)=> {
            if(err) {
                return res.json({
                    success:false,
                    message:err.message
                })
            }
            res.json({
                success:true
            })

        })
    } catch (error) {
        
    }
}
const searchForUsers = async(req,res)=> {
    const {info} = req.body
    try {
        const users = await User.find({
            $or:[{fullname:info},{username:info},{bio:info},{location:info},{email:info}],
        }).select("-password  ")
        res.json({
            success:true,
            users
        })
    } catch (error) {
        return res.json({
            success:false,
            message:"internal server error"
        }) 
   }

}
const editProfile = async(req,res) => {
    const {location,bio,username,fullname} = req.body
    if(!username||!fullname) {
        return res.json({
            success:false,
            message:"missing details"
        })
    }
    try {
        const arrayOfImages = req.files?  Object.keys(req.files).map((key)=> req.files[key][0]):[]
        const images = await getCloudinaryResults2(arrayOfImages);
        const profile = await User.findById(req.user._id);
        if(!profile) {
            return res.json({
                success:false,
                message:"user not found"
            })
        }   
        const updatedProfile = await User.findByIdAndUpdate(req.user._id,{
            location:location || profile.location,
            bio:bio || profile.bio,
            username:username || profile.username,
            fullname:fullname || profile.fullname,
            profilePicture:(images.find((image)=>image.name==="profilePicture"))?.result || req.user.profilePicture,
            coverPicture:(images.find((image)=>image.name==="coverPicture"))?.result ||req.user.coverPicture
        },{new:true}).select("-email -password")
        res.json({
            success:true,
            updatedProfile,
            message:"profile is edit"
        })
    } catch (error) {
        console.log(error)
    }
}
const getProfileById = async(req,res)=> {
    const {id} = req.params;
    try {
        const user = await User.findById(id).select("-password -email")
        res.json({
            success:true,
            user
        })

    } catch (error) {
        console.log(error)
    }

}
module.exports = {
    register,protectRoute,isAuth,
    logout,
    searchForUsers,
    editProfile,
    getProfileById
}