import React, { useContext, useEffect, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import { MdOutlineLocationOn } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import moment from 'moment';
import { useParams } from 'react-router-dom';
import Posts from '../compontents/Posts';
import Photots from '../compontents/Photots';
import Edit from '../compontents/Edit';
import axios from 'axios';

const Profile = () => {
    const {user} = useContext(context)
    const {id} = useParams()
    const [type,setType] = useState("posts")
    const [showEdit,setShowEdit] = useState(false)
    const [myPosts,setMyPosts] = useState([])
    const [profile,setProfile] = useState(null)
    const getProfile = async() => {
        try {
            const {data} = await axios.get(`http://localhost:5000/api/auth/profile/${id}`)
            if(data.success) {
                setProfile(data.user)
            }
        } catch (error) {
            console.error(error)
            
        }
    }
    const getMyPosts = async()=> {
        try {
            const {data} = await axios.get(`http://localhost:5000/api/post/profile-posts/${id}`)
            if(data.success) {
                setMyPosts(data.posts)
            }
        } catch (error) {
            console.error(error)
        }
    }
    useEffect(()=> {
        getProfile()
        getMyPosts()
    },[id])


    return profile? (
        <>
        <Edit setProfile2={setProfile} showEdit={showEdit} setShowEdit={setShowEdit}  />
        <div className='flex bg-gray-100'>
        <Leftbar/>
        <div className=' flex-1 overflow-auto h-screen flex flex-col items-center py-[10px]'>
            <div className=' w-[100%] p-[10px] lg:p-[0] lg:w-[65%]'>

            <div className=' bg-white overflow-hidden  rounded-lg h-fit'>
                <img className="w-[100%] h-[400px] object-contain rounded-lg " src={profile.coverPicture} alt='' />
                <div className='  flex p-[20px] gap-[10px] items-start flex-wrap'>
                    <div className='relative'><img  src={profile.profilePicture} className=' bg-black shadow-lg w-[150px] mt-[-100px] h-[150px] rounded-full' alt='' /></div>
                    <div className='flex-1 '>
                        <div className=' flex flex-col gap-[7px]'>
                            <h1 className=' capitalize font-bold'>{profile.fullname}</h1>
                            <p className=' text-gray-500 text-sm font-semibold'>{profile.username}@</p>
                            <p className=' capitalize text-sm text-slate-700 font-semibold'>{profile.bio}</p>
                            <div className=' flex items-center gap-[10px]'>
                                <p className=' flex items-center gap-[5px] flex-wrap capitalize'>
                                    <span><MdOutlineLocationOn/></span>
                                    {profile.location||"not selected yet"}
                                </p>
                                <p className=' capitalize flex items-center gap-[5px] font-semibold text-sm'>
                                    <span><IoTimeOutline/></span>
                                    joinded {moment(profile.createdAt).fromNow()}
                                </p>

                            </div>
                            <div className=' flex items-center gap-[10px] pt-[10px] border-t-[1px]'>
                                <div>
                                    <b>{myPosts.length}</b> posts
                                </div>
                                <div>
                                    <b>{profile.followers.length}</b> followers

                                </div>
                                <div>
                                    <b>{profile.following.length}</b> followings

                                </div>
                            </div>
                        </div>
                    </div>
                        {
                            (String(user._id)===id)&&<>
                            <button disabled={showEdit} onClick={()=>setShowEdit(true)} className=' capitalize p-[10px] px-[20px] border-[1px] rounded-lg border-gray-400 cursor-pointer'>
                                edit
                            </button>
                            </>
                        }
                </div>

            </div>
            <div className='w-[50%] mx-auto flex items-center gap-[10px] my-[20px] bg-white  lg:justify-between capitalize shadow-lg rounded-lg overflow-hidden flex-wrap'>
                <div onClick={()=>setType("posts")} className={`${type==='posts'?"text-white bg-blue-500 rounded-lg  ":""} py-[10px] w-[30%] text-center cursor-pointer`}>
                    posts

                </div>
                <div onClick={()=>setType("media")} className={`${type==='media'?"text-white bg-blue-500 rounded-lg ":""} py-[10px]  w-[30%] text-center cursor-pointer` }>
                    media

                </div>
                <div onClick={()=>setType("likes")} className={`${type==='likes'?"text-white bg-blue-500 rounded-lg ":""} py-[10px]  w-[30%] text-center cursor-pointer`}>
                    likes

                </div>
            </div>
            {
                type==="posts"?<>
                <Posts posts={myPosts} />
                
                </>:<>
                {
                    type==='media'?<>
                    <Photots posts={myPosts} />
                    
                    </>:<>
                    
                    
                    
                    </>
                }
                
                
                
                </>
                
            }
            


        </div>
        </div>
        
    </div>
    </>
    ):(<></>)
}

export default Profile
