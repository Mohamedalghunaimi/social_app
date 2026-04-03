const { Group } = require("../models/Group.model")

const createGroup = async(req,res) => {
    const {name,description} = req.body
    if(!name||!description) {
        return res.json({
            success:false,
            message:"missing details !"
        })
    }
    try {
        const newGroup = new Group({
            name,description,
            users:[req.user._id],
            createdBy:req.user._id
        })
        const savedGroup = await newGroup.save()
        res.json({
            success:true,
            message:"created successfully!",
            savedGroup

        })
    } catch (error) {
        console.log(error)
    }
}
const getGroups = async(req,res) => {
    try {
        const groups = await Group.find({
            users:req.user._id
        });
        res.json({
            success:true,
            groups
        })
    } catch (error) {
        console.log(error)
    }
}
const sendMessageInGroup = async(req,res)=> {
    
    try {
        
    } catch (error) {
        
    }
}

module.exports = {
    createGroup,
    getGroups,
    sendMessageInGroup

}