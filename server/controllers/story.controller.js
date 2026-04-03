const { getCloudinaryResults, getVideo } = require("../methods/cloudinary")
const { Story } = require("../models/story.model")

const {allowedImageTypes,allowedVideoTypes} = require("../utils/constants")


const createStory = async(req,res) => {
    const {mediaType,content,backgroundColor} = req.body
    let savedStory;
    try {
        if(mediaType==="text") {
            const newStory = new Story({
                mediaType,
                content,
                backgroundColor,
                user:req.user._id
            })
savedStory = await (await newStory.save()).populate({
  path: "user",
  select: "profilePicture fullname"
});        }else if(mediaType==="image") {
            if (!allowedImageTypes.includes(req.file.mimetype)) {
                return res.json({
                    success: false,
                    message: "Only image files are allowed"
                });
            }
            const images = await getCloudinaryResults([req.file])
            const newStory = new Story({
                mediaType,
                user:req.user._id,
                mediaUrl:images[0]
            })
savedStory = await (await newStory.save()).populate({
  path: "user",
  select: "profilePicture fullname"
});
        } else if(mediaType==="video") {
            if (!allowedVideoTypes.includes(req.file.mimetype)) {
                return res.json({
                    success: false,
                    message: "Only video files are allowed"
                })
            }
            const video  = await getVideo(req.file)
            const newStory = new Story({    
                mediaType,
                mediaUrl:video,
                user:req.user._id
            })
            console.log({video})
savedStory = await (await newStory.save()).populate({
  path: "user",
  select: "profilePicture fullname"
});        
}
        res.json({
            success:true,
            story:savedStory
        })
    } catch (error) {
        console.log(error)
    }
}
const getStories = async(req,res) => {
    const {following} = req.user
    try {
        const stories = await Story.find({
            user:{$in:[...following,req.user._id]}
        }).populate({path:"user",select:"profilePicture fullname"}).sort({createdAt:-1})
        res.json({
            success:true,
            stories
        })
    } catch (error) {
        
    }
}
const deleteStories = async(req,res,next)=> {
    try {
        
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        await Story.deleteMany({
            createdAt: { $lt: twentyFourHoursAgo }
        });
       
        next()
    } catch (error) {
        console.log(error)
    }

}

const deleteSingleStory = async(req,res,next) => {
    const {id} = req.params;
    console.log({id})
    try {
        const story = await Story.findById(id.trim());
        if(!story) {
            return res.json({
                success:false,
                message:"story is not exist"
            })
        }
        if(String(req.user._id) !== String(story.user) ) {
            return res.json({
                success:false,
                message:"unauthorized"
            })
        }
        await Story.findOneAndDelete(id.trim())
        return res.json({
            success:true,
            message:"story is deleted successfully"
        })


    } catch (error) {
        console.error(error)
        return res.json({
            success:false,
            message:error.message
        })
    }

}

module.exports = {
    createStory,
    getStories,
    deleteStories,
    deleteSingleStory
}