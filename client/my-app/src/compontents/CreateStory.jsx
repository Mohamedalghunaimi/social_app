import React, { useContext, useState } from 'react'
import { GrFormPreviousLink } from "react-icons/gr";
import { context } from '../pages/Provider';
import { toast } from 'react-toastify';
import axios from 'axios';

const CreateStory = () => {
    const {setShowCreate,stories,setStories} = useContext(context)
    const colors = ["red","blue","yellow","green","black"]
    const [storyColor,setStoryColor] = useState("red")
    const [loading,setLoading] = useState(false)
    const [type,setType] = useState("text")
    const [content,setContent] = useState("")
    const [image,setImage] = useState("")
    const createStory = async()=> {
        if(type==="text"&&!content.trim()) {
            return toast.error("content is not exist")
        }
        else if(type!=="text"&&!image) {
            return toast.error("media is not exists")

        }
        try {
            const formData = new FormData();
            formData.append("mediaType",type)
            formData.append("backgroundColor",storyColor)
            formData.append("content",content)
            image&&formData.append("image",image)
            setLoading(true)
            const {data} = await axios.post("http://localhost:5000/api/story/create-story",formData)
            if(data.success) {
                toast.success("done")
                setShowCreate(false)
                setStories((prev)=> [data.story,...prev])   
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
  return (
    <div className=' fixed  z-[100] flex justify-center items-center text-white w-[100%] h-[100%] semi-black'>
        <div className='w-[32%] flex flex-col gap-[10px] '>
            <div className=' flex items-center gap-[10px]'>
                <span onClick={()=>setShowCreate(false)} className=' cursor-pointer text-4xl'><GrFormPreviousLink/></span>
                <p className='capitalize text-center flex-1 font-bold '>create story</p>
            </div>
            
            <textarea disabled={loading} value={content} onChange={(e)=>setContent(e.target.value)}  placeholder=" what's on your mind" className=' w-[100%]  text-white outline-none resize-none p-[5px] rounded-lg h-[400px]' style={{backgroundColor:storyColor}} />
            <div className='flex gap-[10px]'>
                {colors.map((color)=>(
                    <div onClick={()=>setStoryColor(color)} className='w-[40px] h-[40px] cursor-pointer rounded-full border-[1px] border-gray-500' style={{backgroundColor:color}}>
                    </div>
                ))}
            </div>
            <div className=' flex gap-[5px] items-center'>
                <button onClick={()=>setType("text")}  className={`${type==="text"?"bg-white text-black":""} cursor-pointer border-[1px] border-gray-500 w-[30%] py-[10px] capitalize flex justify-center`}>
                    text
                </button>
                <label  htmlFor='image' onClick={()=>setType("image")} className={`${type==="image"?"bg-white text-black":""} cursor-pointer border-[1px] border-gray-500 w-[30%] py-[10px] capitalize flex justify-center`}>
                    <input onChange={(e)=>setImage(e.target.files[0])} type='file' hidden id="image" />
                    photo
                </label>
                <label htmlFor='video' onClick={()=>setType("video")}  className={`${type==="video"?"bg-white text-black":""} cursor-pointer border-[1px] border-gray-500 w-[30%] py-[10px] capitalize flex justify-center`}>
                    <input onChange={(e)=>setImage(e.target.files[0])} type='file' hidden id="video" />
                    video
                </label>
            </div>
            <button disabled={loading} onClick={()=> createStory()} className=' bg-blue-700 capitalize py-[10px] rounded-lg' >
                create story
            </button>


        </div>

    </div>
  )
}

export default CreateStory