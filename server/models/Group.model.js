const mongoose = require("mongoose")
const groupSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description :{
        type:String,
        required:true
    },
    users :[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    messages:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Message"
        }
    ],
    createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
    }
    
},{timestamps:true})

const Group = mongoose.model("Group",groupSchema)

module.exports = {
    Group
}