import React, { useContext, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import { SlPicture } from "react-icons/sl";
import { ImCancelCircle } from "react-icons/im";
import axios from 'axios';
import { toast } from 'react-toastify';

const CreatePost = () => {
    const [loading,setLoading] = useState(false)
    const {user} = useContext(context)
    const [images,setImages] = useState([])
    const [text,setText] = useState("")
    const fileHandler = (e)=> {
        const images = [...e.target.files].filter((file)=>file.type.includes("image"))
        if(images.length>0) {
            setImages(images)
        } else {
            toast.error("only images are allowed")
        }

    }
    const createPost = async()=> {
        setLoading(true)
        try {
            if(!images.length) {
                if(!text) {
                    return toast.error("content must be exist")
                }
                const {data} = await axios.post("http://localhost:5000/api/post/create-post",{
                    text,
                    postType:"text"
                })
                console.log(data)
                if(data.success) {
                    toast.success(data.message)
                    setText("")
                    setLoading(false)

                }
            }else {
                if(!text) {
                    const formData = new FormData();
                    images.forEach((image)=>formData.append("images",image))
                    formData.append("postType",'image')
                    const {data} = await axios.post("http://localhost:5000/api/post/create-post",formData)
                    if(data.success) {
                        toast.success(data.message)
                        setImages([])
                        setLoading(false)

                    }
                }else {
                    const formData = new FormData();
                    images.forEach((image)=>formData.append("images",image))
                    formData.append("postType",'text&image')
                    formData.append("text",text)
                    const {data} = await axios.post("http://localhost:5000/api/post/create-post",formData)
                    if(data.success) {
                        toast.success(data.message)
                        setImages([])
                        setText('')
                    }
                }

            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    const filter  = (image)=> {
        setImages(images.filter((img)=>img!==image))

    }

  return (
    <div className='flex bg-gray-100'>
        <Leftbar />
        <div className=' flex-1 p-[30px] flex flex-col gap-[10px] h-screen overflow-y-auto'>
            <h1 className=' capitalize font-bold text-2xl'>create post</h1>
            <p className=' capitalize text-gray-500 text-sm font-semibold'>share your thoughts with the world</p>
            <div className=' shadow-lg p-[10px] bg-white rounded-lg  w-[500px]'>
                <div className=' flex items-center gap-[5px]'>
                    <img className=' w-[100px] h-[100px] rounded-full' src={user.profilePicture} alt='' />
                    <div>
                        <h1 className=' capitalize text-lg font-semibold'>{user.fullname}</h1>
                        <p className=' text-gray-600 '>@{user.username}</p>
                    </div>
                    
                </div>
                <textarea value={text} onChange={(e)=>setText(e.target.value)} className='w-[100%] p-[5px] outline-none border-b-[1px] min-h-[100px]' placeholder="what's happening?" />
                <div className=' flex flex-wrap gap-[10px] '>
                    {
                        images.map((image,index)=> (
                            <div key={index} className=' relative parent overflow-hidden'>
                                <img  className=" rounded-lg w-[150px] h-[150px] cursor-pointer" src={URL.createObjectURL(image)} alt='' />
                                <div onClick={()=>filter(image)} className=' absolute top-0  left-0  justify-center hidden semi-black2 child items-center w-[100%] h-[100%]'>
                                    <span className=' text-2xl'>
                                        <ImCancelCircle/>
                                    </span>

                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className=' py-[10px] flex items-center justify-between'>
                    <label htmlFor='images' className='cursor-pointer'>
                        <input disabled={loading}  onChange={fileHandler} type='file' id="images" hidden multiple />
                        <span className=' text-2xl'><SlPicture /></span>
                    </label>
                    <button disabled={loading} onClick={()=>createPost()} className=' capitalize bg-blue-500 text-white py-[10px] px-[15px] rounded-lg '>
                        publish now
                    </button>
                    
                </div>


            </div>
            

        </div>
      
    </div>
  )
}

export default CreatePost
