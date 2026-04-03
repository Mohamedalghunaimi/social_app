const mongoose = require("mongoose")

const messageSchema = new mongoose.Schema({
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    receiver :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    messageType :{
        type:String,
        required:true,
        enum:['text','image',"text&image"]
    },
    text:{
        type:String
    },
    images:{
        type:Array,
        default:[]
    },
    seen:{
        type:Boolean,
        default:false
    }
},{timestamps:true,minimize:false})

const Message = mongoose.model("Message",messageSchema)

module.exports = {
    Message

}