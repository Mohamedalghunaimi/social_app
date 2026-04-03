const mongoose = require("mongoose")

const commentSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required:true
    },
    commentType:{
        type:String,
        required:true,
        enum:["image","text","text&image"]
    },
    text:{
        type:String
    },
    images:{
        type:Array,
        default:[]
    },

},{timestamps:true,minimize:false})

const Comment = mongoose.model("Comment",commentSchema)

module.exports ={
    Comment
}