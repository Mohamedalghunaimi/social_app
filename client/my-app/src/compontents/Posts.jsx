import React, { useContext, useEffect, useState } from 'react'
import moment from "moment"
import { MdFavoriteBorder } from "react-icons/md";
import { FaRegComment } from "react-icons/fa";
import { AiOutlineShareAlt } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { MdFavorite } from "react-icons/md";
import { context, socket } from '../pages/Provider';

const Posts = ({posts}) => {
    const nav = useNavigate()
    const {user} = useContext(context)
    const [localPosts, setLocalPosts] = useState(posts);
    useEffect(() => {
        setLocalPosts(posts);
    }, [posts]);
        useEffect(()=> {
                socket.on("updatedPost",(data)=> {
                    console.log("updated post",data)
                    setLocalPosts((prev) => prev.map((post)=> {
                                if(post._id===data.postId) {
                                    return data.newPost
                                }   
                    return post
                }))
        })          

    },[])
    const likePost = async(postId) => {
        /*
        try {
            const {data}  = await axios.post("http://localhost:5000/api/post/like-post",{
                postId
            })
            if(data.success) {
                toast.success("liked")
            }
        } catch (error) {
            console.log(error)
        }
            */
           
        socket.emit("like-post",{postId,postUserId:user._id})
    }
    const cancelLike = async(postId) => {
        /*
        try {
            const {data} =await axios.post("http://localhost:5000/api/post/cancel-like",{postId})
            if(data.success) {
                toast.success("unliked")
            }
        } catch (error) {
            console.log(error)
        }*/
       socket.emit("cancel-like",{postId,postUserId:user._id})
    }
  return localPosts.length?(
    <>
    {
        localPosts.map((post)=>(<>
        <div className=' bg-white rounded-xl p-[20px] my-[10px]'>
            <div className=' flex items-center gap-[10px]'>
                <img onClick={()=>nav(`/profile/${post.user._id}`)} className=' cursor-pointer w-[50px] h-[50px] rounded-full' src={post.user.profilePicture} alt='' />
                <div className=' capitalize'>
                    <h1 className=' font-bold'>{post.user.fullname}</h1>
                    <p className=' text-sm font-semibold text-gray-500'>{post.user.username} <span>{moment(post.createdAt).fromNow()}</span></p>
                </div>
            </div>
            {(post.postType==="text&image"||post.postType==="text")&&
            <p className=' my-[10px] font-semibold '>
                {post.text}
            </p>}
            {(post.postType==='image'||post.postType==="text&image")&&
            <div className={` my-[5px] ${post.images.length>1?"grid grid-cols-1  sm:grid-cols-2 gap-[10px]":""} `}>
                {
                    post.images.map((img)=>(
                        <div >
                            <img  className=' w-[100%] h-[100%]  rounded-lg ' src={img} alt='' />
                        </div>
                    ))
                }
                
            </div>}
            <div className=' flex items-center gap-[20px] py-[10px] border-t-[2px] border-r-gray-500 mt-[10px]' >
                <span className=' flex gap-[3px] items-center cursor-pointer'>
                    {!post.likes.includes(user._id)?<span onClick={()=>likePost(post._id)}><MdFavoriteBorder /></span>:
                    <span onClick={()=> cancelLike(post._id)}><MdFavorite/></span>
                    }
                    {post.likes.length}
                </span>
                <span   className=' flex gap-[3px] items-center cursor-pointer'>
                    <span><FaRegComment/></span>
                    0
                </span>
                <span className=' flex gap-[3px] items-center cursor-pointer'>
                    <span>
                        <AiOutlineShareAlt />
                    </span>
                    0
                </span>
            </div>
        </div>
        </>))
    }
    
    </>
    ):(<> there is no posts</>)
}

export default Posts