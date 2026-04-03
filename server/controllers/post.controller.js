const { getCloudinaryResults } = require("../methods/cloudinary")
const { Post } = require("../models/post.model")

const createPost = async(req,res)=> {
    const {postType,text} = req.body
    
    try {
        if(postType==="text") {
            const newPost = new Post({
                user:req.user._id,
                postType,
                text
            })
            const savedPost = await newPost.save()
        }else if(postType==="image") {
            const images = await getCloudinaryResults(req.files)
            const newPost = new Post({
                user:req.user._id,
                images,
                postType
            })
            const savedPost = await newPost.save();
        }else if (postType==="text&image") {
            const images = await getCloudinaryResults(req.files)
            const newPost = new Post({
                user:req.user._id,
                images,
                postType,
                text
            })
            const savedPost = await newPost.save();
        }
        res.json({
            success:true,
            message:"post is created"
        })
    } catch (error) {
        console.log(error)
    }

}
const getMyPosts = async(req,res) => {
    const{id} = req.params
    
    try {
        const myPosts = await Post.find({user:id}).populate({
            path:"user",
            select:"username fullname profilePicture"
        }).sort({createdAt:-1})
        res.json({
            success:true,
            posts:myPosts
        })
    } catch (error) {
        console.log(error)
    }
}
const getFriendsPosts = async(req,res)=> {
    try {

        const friendsPosts = await Post.find({
            user:{$in:[...req.user.following,req.user._id]}
        }).populate({path:"user",select:"fullname username profilePicture _id"}).sort({createdAt:-1})
        res.json({
            success:true,
            posts:friendsPosts
        })
    } catch (error) {
        console.log(error)
    }
}
const likePost = async(req,res) => {
    const {postId}= req.body
    try {
        const post = await Post.findById(postId)
        if(post.likes.includes(req.user._id)) {
            return res.json({
                success:false,
                message:"forbidden !"
            })
        }
        const newPost = await Post.findByIdAndUpdate(postId,{
            $push :{
                likes:req.user._id
            }
        },{new:true}).populate({path:"likes",select:"-password -email"})
        if(!newPost) {
            return res.json({
                success:false,
                message:"post is not exist"
            })
        }
        res.json({
            success:true,
            newPost
        })

    } catch (error) {
        console.log(error)
    }
}
const cancelLike = async(req,res)=> {
    const {postId}= req.body
    try {
        const post = await Post.findById(postId)
        if(!post.likes.includes(req.user._id)) {
            return res.json({
                success:false,
                message:"forbidden !"
            })
        }
        const newPost = await Post.findByIdAndUpdate (postId,{
            $pull :{
                likes:req.user._id
            }
        },{new:true})
        if(!newPost) {
            return res.json({
                success:false,
                message:"post is not exist"
            })
        }
        res.json({
            success:true,
            newPost
        })
        } catch (error) {
            console.log(error)
        }
}
module.exports = {
    createPost,
    getMyPosts,
    getFriendsPosts,
    cancelLike,
    likePost

}