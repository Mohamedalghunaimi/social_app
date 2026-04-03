import React, { useContext, useEffect, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import { FaRegMessage } from "react-icons/fa6";
import { GrFormView } from "react-icons/gr";
import { useNavigate } from 'react-router-dom';

const Messages = () => {
    const {user} = useContext(context)
    const nav= useNavigate()
    const [connections,setConnections] = useState([])
    useEffect(()=> {
        if(user) {
            setConnections(user.connections)
        }

    },[user])
  return user?(
    <div className=' flex bg-gray-200'>
        <Leftbar />
        <div className='flex-1 p-[20px] flex flex-col gap-[10px]'>
            <h1 className=' capitalize text-2xl font-bold'>messages</h1>
            <p className=' capitalize'>talk to your friends and family</p>
            {
                connections.map((person,index)=> {
                    return(
                    <div key={index} className=' p-[20px] bg-white rounded-lg w-[50%] flex gap-[10px] items-center shadow-md '>
                        <img className=' w-[80px] h-[80px] rounded-full' src={person.profilePicture} alt='' />
                        <div className=' flex-1'>
                            <h1 className=' capitalize text-2xl font-semibold'>{person.fullname}</h1>
                            <p className=' text-sm font-semibold'>@{person.username}</p>
                            <p className=' capitalize text-sm font-bold'>{person.bio}</p>
                        </div>
                        <div className=' flex flex-col gap-[10px]'>
                            <button onClick={()=>nav(`/chat/${person._id}`)} className=' p-[10px] border-[1px] border-gray-400  '><FaRegMessage/></button>
                            <button className=' p-[10px] border-[1px]  border-gray-400  ' onClick={()=>nav(`/profile/${person._id}`)}><GrFormView/></button>

                        </div>

                    </div>)
                })
            }
        </div>

    </div>
  ):(<></>)
}

export default Messages