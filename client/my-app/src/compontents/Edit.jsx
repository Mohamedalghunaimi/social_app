import React, { useContext, useState } from 'react'
import { context } from '../pages/Provider'
import { CiEdit } from "react-icons/ci";
import axios from 'axios';
import { toast } from 'react-toastify';

const Edit = ({setProfile2,showEdit,setShowEdit}) => {
    const {user,setUser} = useContext(context)
    const [loading,setLoading] = useState(false)
    const [profile,setProfile] = useState(false)
    const [cover,setCover] = useState(false)
    const [name,setName] = useState(user.fullname)
    const [username,setUserName] = useState(user.username)
    const [bio,setBio] = useState(user.bio)
    const [location,setLocation] = useState(user.location)
    const edit  = async()=> {
        setLoading(true)
        try {
            const formData = new FormData();
            profile&&formData.append("profilePicture",profile)
            cover&&formData.append("coverPicture",cover)
            formData.append("username",username)
            formData.append("fullname",name)
            formData.append("bio",bio)
            formData.append("location",location)
            const {data} = await axios.post("http://localhost:5000/api/auth/edit-profile",formData)
            if(data.success) {
                toast.success(data.message)
                setUser(data.updatedProfile)
                //setProfile2(data.updatedProfile)
                setLoading(false)
            }
        } catch (error) {
            
        }
    }
    
  return showEdit ?(
    <div className='  py-[10px]   fixed flex justify-center items-center top-0 left-0 w-[100%] h-[100%] semi-black2 z-[100] '>
        <div className=' max-h-[100%] no-scrollbar my-[10px] overflow-scroll  p-[20px] bg-white rounded-lg flex flex-col gap-[10px] w-[90%] md:w-[70%] lg:w-[45%]'>
            <h1 className=' capitalize text-2xl font-bold'>edit profile</h1>
            <div className=''>
                <h1 className=' capitalize'>profile picture</h1>
                <label htmlFor='profile' className=' mt-[10px] parent relative block overflow-hidden rounded-full cursor-pointer w-fit '>
                    <input disabled={loading} onChange={(e)=>setProfile(e.target.files[0])} type='file' hidden id="profile" />
                    <img className='w-[150px] h-[150px] rounded-full' src={profile?URL.createObjectURL(profile):user.profilePicture} alt='' />
                    <div className=' absolute w-[100%] hidden justify-center items-center child semi-black2 h-[100%] top-0 left-0'>
                        <span><CiEdit /></span>
                    </div>
                </label>

            </div>
            <div>
                <h1 className=' capitalize'>cover picture</h1>
                <label htmlFor='cover' className=' mt-[10px] w-[70%] parent relative block overflow-hidden rounded-lg cursor-pointer  '>
                    <input disabled={loading} onChange={(e)=>setCover(e.target.files[0])} type='file' hidden id="cover" />
                    <img className='' src={cover?URL.createObjectURL(cover):user.coverPicture} alt='' />
                    <div className=' absolute w-[100%] hidden justify-center items-center child semi-black2 h-[100%] top-0 left-0'>
                        <span><CiEdit /></span>
                    </div>
                </label>
            </div>
            <div>
                <h1 className=' capitalize font-bold text-gray-700'>name</h1>
                <input disabled={loading} className=' w-[100%] p-[5px] outline-none border-[1px] border-gray-300' onChange={(e)=>setName(e.target.value)} value={name} placeholder='enter your name' />
            </div>
            <div>
                <h1 className=' capitalize font-bold  text-gray-700'>username</h1>
                <input disabled={loading} className=' w-[100%] p-[5px] outline-none border-[1px] border-gray-300' onChange={(e)=>setUserName(e.target.value)} value={username} placeholder='enter your username' />
            </div>
            <div>
                <h1 className=' capitalize font-bold  text-gray-700'>bio</h1>
                <textarea disabled={loading} className=' w-[100%] p-[5px] outline-none border-[1px] border-gray-300' onChange={(e)=>setBio(e.target.value)} value={bio} placeholder='enter your bio' />
            </div>
            <div>
                <h1 className=' capitalize font-bold  text-gray-700'>location</h1>
                <input disabled={loading} className=' w-[100%] p-[5px] outline-none border-[1px] border-gray-300' onChange={(e)=>setLocation(e.target.value)} value={location} placeholder='enter your location' />
            </div>
            <div className=' flex justify-end gap-[10px]'>
                <button onClick={()=>setShowEdit(false)} className='border-[1px] py-[5px] px-[15px] capitalize'>
                    cancel
                </button>
                <button disabled={loading} onClick={()=>edit()}  className=' py-[5px] bg-blue-500 text-white px-[15px] capitalize'>
                    save
                </button>
            </div>
        </div>
      
    </div>
  ):(<></>)
}

export default Edit
