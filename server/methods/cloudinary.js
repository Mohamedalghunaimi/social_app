
const cloudinary = require('cloudinary').v2;
require("dotenv").config()

cloudinary.config({
  cloud_name: process.env.cloud_name,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret
});
const getCloudinaryResults = async(files)=> {
    try {
        const results = files.map(async(file)=> {
            const result = await cloudinary.uploader.upload(file.path, {
                folder: 'my_folder', // اختياري: اسم المجلد في Cloudinary
            })
            return result.secure_url
        })
        const images = await Promise.all(results)
        return images
    } catch (error) {
        console.log(error)
    }
}
const getCloudinaryResults2 = async(files)=> {
    try {
        const results = files.map(async(file)=> {
            const result = await cloudinary.uploader.upload(file.path, {
                folder: 'my_folder', // اختياري: اسم المجلد في Cloudinary
            })
            return {result :result.secure_url,name:file.fieldname}
        })
        const images = await Promise.all(results)
        return images
    } catch (error) {
        console.log(error)
    }
}
const getVideo = async(file) => {
    try {
        const result = await cloudinary.uploader.upload(file.path,{
            resource_type:"video"
        })
        return result.secure_url
    } catch (error) {
        console.log(error)
    }

}
module.exports = {
    getCloudinaryResults,
    getVideo,
    getCloudinaryResults2
}