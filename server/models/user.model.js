const mongoose = require("mongoose")
require("dotenv").config()
const main = async() => {
    await mongoose.connect(process.env.db_url)
}
const schema = new mongoose.Schema({
    username :{type:String,required:true},
    fullname:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String},
    profilePicture:{type:String,default:"https://static.vecteezy.com/system/resources/thumbnails/027/448/973/small_2x/avatar-account-icon-default-social-media-profile-photo-vector.jpg"},
    coverPicture:{        
        type:String,
        default:"https://t4.ftcdn.net/jpg/02/75/57/37/360_F_275573746_WhSwO3bUAkS1ZlIZy96f6P9VKjrOL9rh.jpg"
    },
    location:{
        type:String,
        default:""

    },
    bio: { type: String, default:"hi i'm using pingup" },
    followers :[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    following :[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    connections :[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ]

},{timestamps:true,minimize:false})

const User = mongoose.model("User",schema)

module.exports = {
    User,main
}