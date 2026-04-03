const { getCloudinaryResults } = require("../methods/cloudinary");
const { Message } = require("../models/Messages.model");
const sendMessage = async(req,res)=> {
    const {receiver} = req.params;
    const {messageType,text} = req.body
    if(String(receiver)===String(req.user._id)) {
        return res.json({
            success:false,
            message:"wrong !"
        })
    }
    try {
        if(!req.user.connections.includes(receiver)) {
            return res.json({
                success:false,
                message:"you are not connected to this user"
            })
        }   
        let savedMessage = null;

        if(messageType==="text") {
            const newMessage = new Message({
                messageType,
                text,
                receiver,
                sender:req.user._id
            })
            savedMessage=await newMessage.save();
        } else if(messageType=="image") {
            const images = await getCloudinaryResults(req.files)
            const newMessage = new Message({
                messageType,
                receiver,
                sender:req.user._id,
                images
            })
            savedMessage=await newMessage.save();

        } else if(messageType==="text&image") {
            const images = await getCloudinaryResults(req.files)
            const newMessage = new Message({
                messageType,
                receiver,
                sender:req.user._id,
                images,
                text
            })
            savedMessage =await newMessage.save();
        }
        
        res.json({
            success:true,
            newMessage:savedMessage
        })
    } catch (error) {
        console.log(error)
    }

}
const getMessages = async(req,res) => {
    const {receiver} = req.params
    try {
        const messages = await Message.find({
            $or:[
                {sender:req.user._id,receiver},
                {sender:receiver,receiver:req.user._id}
            ]
        })
        await Message.updateMany({
            $or:[
                {sender:receiver,receiver:req.user._id}
            ]
        },{seen:true})
        res.json({
            success:true,
            messages
        })
    } catch (error) {
        console.log(error)
    }
}
const getRecentMessages = async(req,res) => {
    try {
        const recentMessages = await Message.find({receiver:req.user._id,messageType:"text"}).populate({path:"sender",select:"fullname profilePicture _id"}).limit(3).sort({createdAt:-1});
        res.json({
            success:true,
            recentMessages
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    sendMessage,
    getMessages,
    getRecentMessages
}