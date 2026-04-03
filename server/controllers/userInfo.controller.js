const { Connection } = require("../models/connection.model")
const { User } = require("../models/user.model")

const sendFollow = async(req,res)=> {
    const {friendId} = req.body
    if(String(friendId)===String(req.user._id)) {
        return res.json({
            success:true,
            message:"wrong !"
        })
    }
    try {
        /* add to my following */
        const existFollow = await User.findOne({
            _id:req.user._id,
            following:friendId  
        })
        if(existFollow) {
            return res.json({
                success:false,
                message:"already following"
            })
        }
        

        await User.findByIdAndUpdate(req.user._id,{
            $push :{
                following:friendId
            }
        })
        /* add to friend  followers */
        await User.findByIdAndUpdate(friendId,{
            $push :{
                followers:req.user._id
            }
        })
        res.json({
            success:true,
            message:"request is sended "
        })
    } catch (error) {
        console.log(error)
    }
}
const sendConnection = async(req,res)=> {
    const {friendId}= req.body
    if(String(req.user._id)===String(friendId)) {
        return res.json({
            success:false,
            message:"wrong !"
        })
    }
    try {
        const existConnection = await Connection.findOne({
            sender:req.user._id,
            receiver:friendId,
        })
        if(existConnection) {
            return res.json({
                success:false,
                message:"connection already exists"
            })
        }
        const newConnection = new Connection({
            sender:req.user._id,
            receiver:friendId,
        })
        await newConnection.save()
        res.json({
            success:true,
            message:"request is sent successfully"
        })
        

    } catch (error) {
        console.log(error)
        
    }

}
const acceptRequest = async(req,res)=> {
    const {connectionId} = req.body;
    try {
        const updatedConnection = await Connection.findOneAndUpdate({_id:connectionId,receiver:req.user._id},{
            status:"accept",
        },{new:true})
        if(!updatedConnection) {
            return res.json({
                success:"false",
                message:"connection is not exist"
            })    
        }
        await User.findByIdAndUpdate(updatedConnection.receiver,{
            $push:{
                connections:updatedConnection.sender
            }
        })
        await User.findByIdAndUpdate(updatedConnection.sender,{
            $push:{
                connections:updatedConnection.receiver
            }
        })
        res.json({
            success:true,
            message:"done !",
            updatedConnection
        })
    } catch (error) {
        console.log(error)
    }

}
const getPendingConnections = async(req,res) => {
    try {
        const connections = await Connection.find({
            receiver:req.user._id,
            status:'pending'
        }).populate({
            path:"sender",
            select:"-password -email"
        }).populate({
            path:"receiver",
            select:"-password -email"
        })
        res.json({
            success:true,
            connections
        })
    } catch (error) {
        console.log(error)
    }
}
const unfollow = async(req,res) => {
    const {friendId} = req.body
    try {
        /* delete from my following */
        await User.findByIdAndUpdate(req.user._id,{
            $pull:{
                following:friendId
            }
        })
        /* delete from friend followers */
        await User.findByIdAndUpdate(friendId,{
            $pull:{
                followers:req.user._id
            }
        })
        res.json({
            success:true,
            message:"done !"
            
        })
    } catch (error) {
        console.log(error)
    }
}
const connectionInfo = async(req,res) => {
    const {userId} = req.params
    try {
        const user = await User.findById(userId).select("connections followers following").populate([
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
module.exports = {
    sendFollow,
    sendConnection,
    acceptRequest,
    getPendingConnections,
    unfollow,
    connectionInfo

}