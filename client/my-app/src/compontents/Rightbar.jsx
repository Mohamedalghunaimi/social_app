import React, { useContext, useEffect, useState } from 'react'
import { assets, dummyRecentMessagesData } from '../assets/assets'
import moment from 'moment'
import axios from 'axios'
import { context } from '../pages/Provider'
import { useNavigate } from 'react-router-dom'

const Rightbar = () => {
  const [messages,setMessages] = useState([])
  const nav = useNavigate()
  const {user} = useContext(context)
  const getRecentMessages = async()=> {
    try {
      const {data} = await axios.get("http://localhost:5000/api/message/recent-messsages")
      if(data.success) {
        setMessages(data.recentMessages)
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=> {
    getRecentMessages()

  },[user])
  return (
    <div className=' mt-[10px]   w-[350px]  '>
      <div className=' bg-white p-[10px] flex flex-col gap-[5px] rounded-lg capitalize'>
        <h1 className=' font-semibold'>sponsored</h1>
        <img className=' rounded-lg' src={assets.sponsored_img} alt='' />
        <p className=' font-semibold'>email marketing</p>
        <p className=' text-sm font-semibold text-gray-400'>supercharge your matketing with a powerful, easy to use platform bult for results</p>
      </div>
      <div className=' mt-[10px] p-[10px] bg-white  flex flex-col gap-[10px] rounded-lg capitalize'>
        <h1 className=' font-semibold'>recent messages</h1>
        {
          messages.map((message,index)=>(
            <div onClick={()=>nav(`/chat/${message.sender._id}`)} key={index} className=' flex justify-between cursor-pointer '>
              <div className=' flex items-center gap-[5px]'>
                <img className=' w-[50px] h-[50px] rounded-full' src={message.sender.profilePicture} alt='' />
                <div>
                  <h1 className=' font-bold '>{message.sender.fullName}</h1>
                  <p className=' text-sm  text-gray-500'>{message.text}</p>
                </div>
              </div>
              {
                !message.seen?<div className=' w-[30px] h-[30px] flex justify-center items-center bg-gray-400 text-white rounded-full'>
                  1
                </div>:<></>
              }

              <span className=' text-sm font-semibold'>
                {
                  moment(message.createdAt).fromNow()
                }

              </span>
            </div>
          ))
        }
        
      </div>


    </div>
  )
}

export default Rightbar