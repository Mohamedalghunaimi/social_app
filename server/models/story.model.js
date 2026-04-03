const mongoose = require("mongoose")

const storySchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    backgroundColor :{
        type:String,
    },
    mediaUrl :{
        type:String
    },
    content :{
        type:String
    },
    mediaType:{
        type:String,
        required:true,
        enum:["text","image","video"]

    }


},{timestamps:true})

const Story = mongoose.model("Story",storySchema)

module.exports = {
    Story
}