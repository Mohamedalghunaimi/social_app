import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { FiHome } from "react-icons/fi";
import { FiMessageCircle } from "react-icons/fi";
import { IoPeopleSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { context } from '../pages/Provider';
import { MdLogout } from "react-icons/md";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { IoMdAddCircleOutline } from "react-icons/io";
import { FaUserGroup } from "react-icons/fa6";

const Leftbar = () => {
    const {user,setUser} = useContext(context)
    const nav = useNavigate()
    const logout = async()=> {
        try {
            const {data} = await axios.get("http://localhost:5000/api/auth/logout")
            if(data&&data.success) {
                setUser(false)
                nav("/login")
            }
        } catch (error) {
            
        }
    }
  return (
    <div className=' h-screen flex  w-[250px] bg-white   flex-col shadow-sm '>
        <div className=' p-[10px]  border-b-[1px]'>
            <img src={assets.logo} alt='' />
        </div>
        <ul className=' capitalize p-[20px] flex flex-col gap-[10px] flex-1'>
            <li onClick={()=>nav("/")} className=' flex  items-center gap-[10px] cursor-pointer  font-semibold  rounded-lg'>
                <span><FiHome /></span>
                feed
            </li>
            <li onClick={()=>nav("/messages")} className=' flex  items-center gap-[10px] cursor-pointer  font-semibold  rounded-lg'>
                <span><FiMessageCircle /></span>
                messages
            </li>
            <li onClick={()=>nav("/connections")} className=' flex  items-center gap-[10px] cursor-pointer font-semibold  rounded-lg'>
                <span><IoPeopleSharp/></span>
                connections
            </li>
            <li onClick={()=>nav("/discover")} className=' flex  items-center gap-[10px] cursor-pointer font-semibold  rounded-lg'>
                <span><CiSearch/></span>
                discover
            </li>
            <li onClick={()=>nav(`/profile/${user._id}`)} className=' flex  items-center gap-[10px] cursor-pointer  font-semibold  rounded-lg'>
                <span><CiUser /></span>
                profile
            </li>
            <li onClick={()=>nav(`/profile/${user._id}`)} className=' flex  items-center gap-[10px] cursor-pointer  font-semibold  rounded-lg'>
                <span><FaUserGroup/></span>
                groups
            </li>
            <li>
                <button onClick={()=>nav("/create-post")} className=' w-[100%] text-white capitalize flex items-center gap-[5px] bg-blue-600 font-semibold justify-center py-[10px] mt-[10px] rounded-xl'>
                    <span className=' text-xl'><IoMdAddCircleOutline /></span>
                    create post
                </button>
            </li>
            

        
        </ul>
        <div className=' flex items-center justify-between p-[5px] '>
            <div className=' flex items-center gap-[5px]'>
                <img className=' w-[40px] h-[40px] rounded-full' src={user.profilePicture} alt='' />
                <div>
                    <h1 className=' capitalize font-semibold '>{user.fullname}</h1>
                    <p className=' text-sm text-gray-500 font-semibold'>{user.username}</p>
                </div>
                
            </div>
            <span onClick={()=>logout()} className=' cursor-pointer'>
                <MdLogout />
            </span>
        </div>
    </div>
    )
}

export default Leftbar
