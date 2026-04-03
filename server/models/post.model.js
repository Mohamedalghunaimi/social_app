const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    postType :{
        type:String,
        required:true,
        enum:["text","image","text&image"]
    },
    text :{
        type:String,
        default:""
    },
    images :{
        type:Array,
        default:[]
    },
    likes:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        }
    ],


    

},{timestamps:true})
const Post = mongoose.model("Post",postSchema)

module.exports = {
    Post
}