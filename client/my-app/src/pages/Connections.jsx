import React, { useContext, useEffect, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import { FaUsers } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa6";
import { FaUserPlus } from "react-icons/fa";
import Users from '../compontents/Users';
import axios from 'axios';

const Connections = () => {
  const {user} = useContext(context)
  const [type,setType] = useState('followers')
  const [profiles,setProfiles] = useState([])
  const [pendings,setPendings] = useState([])



  const getPendings = async()=> {
    try {
      const {data} = await axios.get("http://localhost:5000/api/user/pending-connections")
      if(data.success) {
        setPendings(data.connections)
      }
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(()=> {
    getPendings()

  },[type])
  useEffect(()=> {
    if(user) {
      if(type==="followers") {
        setProfiles(user.followers)
      }else if(type==='following') {
        setProfiles(user.following)
      } else if(type==="pending") {
        setProfiles(pendings)
      }else if(type==="connections") {
        setProfiles(user.connections)
      }
    }
  },[user,type,pendings])

  return user? (
    <div className=' flex bg-gray-200'>
        <Leftbar />
        <div className=' flex-1 p-[20px] flex flex-col gap-[20px]'>
          <h1 className=' capitalize font-bold  text-3xl'>connections</h1>
          <p className=' capitalize font-semibold'>manage your networks and discover a new collections </p>
          <div className=' flex gap-[10px] flex-wrap'>
            <div className=' bg-white shadow-lg py-[10px] px-[15px]'>
              <b>{user.followers.length}</b> folllowers
            </div>
            <div className=' bg-white shadow-lg py-[10px] px-[15px]'>
              <b>{user.following.length}</b> folllowing
            </div>
            <div className=' bg-white shadow-lg py-[10px] px-[15px]'>
              <b>{pendings.length}</b> pending
            </div>
            <div className=' bg-white shadow-lg py-[10px] px-[15px]'>
              <b>{user.connections.length}</b> connections
            </div>
          </div>
          <div className=' flex gap-[20px] capitalize bg-white w-fit p-[10px] border-[1px] border-gray-300'>
          <button onClick={()=>setType("followers")} className={`  ${type==='followers'?"text-black text-bold":"text-gray-600"}   flex items-center gap-[3px] cursor-pointer`}>
            <span><FaUsers/></span>
            followers
          </button>
          <button  onClick={()=>setType("following")} className={`  ${type==='following'?"text-black text-bold":"text-gray-600"}  flex items-center gap-[3px] cursor-pointer`}>
            <span><FaUserCheck /></span>
            following
          </button>
          <button  onClick={()=>setType("pending")} className={`  ${type==='pending'?"text-black text-bold":"text-gray-600"} flex items-center gap-[3px] cursor-pointer`}>
            <span><FaUserEdit/></span>
            pending
          </button>
          <button onClick={()=>setType("connections")}  className={`  ${type==='connections'?"text-black text-bold":"text-gray-600"} flex items-center gap-[3px] cursor-pointer`}>
            <span><FaUserPlus/></span>
            connections
          </button>
          </div>
          <Users type={type} profiles={profiles}  />

        </div>

      
    </div>
  ):(<></>)
}

export default Connections
