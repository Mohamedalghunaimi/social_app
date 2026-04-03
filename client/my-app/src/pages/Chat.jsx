import React, { useContext, useEffect, useRef, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { AiOutlineSend } from "react-icons/ai";
import { LuImage } from "react-icons/lu";
import { toast } from 'react-toastify';
import { context, socket } from './Provider';
import { FaDownload } from "react-icons/fa6";
import moment from "moment"

const Chat = () => {
  const {id} = useParams()
  const nav = useNavigate()
  const ref= useRef()
  const endRef = useRef(null);
  const [loading,setLoading] = useState(false)
  const [friend,setFriend] = useState(false)
  const [messages,setMessages] =useState([])
  const [images,setImages] = useState([])
  const [text,setText] = useState("")
  const {user} = useContext(context)
  const getMessages = async() => {
    try {
      const {data} = await axios.get(`http://localhost:5000/api/message/get-messages/${id}`)
      if(data.success) {
        setMessages(data.messages)
      }
    } catch (error) {
      
    }
  }
  const getFriend = async()=> {
    try {
      const {data} = await axios.get(`http://localhost:5000/api/auth/profile/${id}`)
      if(data.success) {
        setFriend(data.user)
      }
    } catch (error) {
      
    }
  }
  const sendMessages = async()=> {
    
    try {
      
      const formData = new FormData()
      if(!images.length) {
        if(!text.trim()) 
        {
          return toast.error("text is not exist")
        }
        formData.append("messageType","text")
        formData.append("text",text)
      } else {
        if(!text.trim()) {
          images.forEach((image)=>formData.append("images",image))
          formData.append("messageType","image")

        }else {
          formData.append("text",text)
          images.forEach((image)=>formData.append("images",image))
          formData.append("messageType","text&image")
        }
      }
      
        setLoading(true)
        const {data} = await axios.post(`http://localhost:5000/api/message/send-message/${id}`,formData)
        if(data.success) {
          setText("")
          setImages([])
          setMessages([...messages,data.newMessage])
          socket.emit("sendMessage",{newMessage:data.newMessage,friendId:id})
        } else {
          toast.error(data.message)
        }
        } catch (error) {
          console.error(error)
      
        } finally {
          setLoading(false)
        }
  }
  useEffect(()=>{
    socket.on("receiveMessage",({newMessage})=> {
      console.log(newMessage)
      getMessages()
    })
  },[])
  useEffect(() => {
    if (endRef.current) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]); 
  useEffect(()=> {
    getFriend()
    getMessages()
  },[id])
  return (
    <div className='flex bg-gray-200'>
        <Leftbar/>
        <div className='flex-1 flex flex-col overflow-y-auto h-screen  '>
            <div className='py-[6px] px-[50px] flex gap-[5px] items-center  border-b-[1px] border-gray-300'>
              <img onClick={()=>nav(`/profile/${friend._id}`)} src={friend.profilePicture} alt='' className='w-[50px] h-[50px] rounded-full cursor-pointer' />
              <div className=''>
                <h1 className=' capitalize font-semibold text-lg'>{friend&&friend.fullname}</h1>
                <p className=' text-gray-500 font-semibold'>@{friend&&friend.username}</p>
              </div>

            </div>
            <div ref={ref} className={` flex-1 overflow-y-auto p-[50px] flex flex-col gap-[10px] `}>
              {
                messages.map((message,index)=>(
                  <>
                  <div key={index} className={`${user._id!==message.sender?" flex flex-row-reverse":""}`}>
                    {
                      message.messageType==="text"?<>
                      <div>
                      <p>{message.text}</p>
                    <span  className=' font-bold'>
                      {moment(message.createdAt).format("h:mm A")}
                    </span>
                      </div>
                      
                      </>:<>
                      {
                        message.messageType==="image"?<>
                        <div className=' flex flex-col gap-[10px]'>
                        {
                          message.images.map((image,index)=>(
                            <img className='w-[300px] h-[300px]    rounded-xl' key={index} src={image} alt='' />
                          ))
                        }

                    <span className=' font-bold'>
                      {moment(message.createdAt).format("h:mm A")}
                    </span>                        
                    </div>


                        </>:<>
                        <div className=' flex flex-col gap-[5px]'>
                        <p className=''>{message.text}</p>
                        {
                          message.images.map((image,index)=>(
                            <img className='w-[300px] h-[300px]  rounded-xl' key={index} src={image} alt='' />
                          ))
                        }   
                    <span className=' font-bold'>
                      {moment(message.createdAt).format("h:mm A")}
                    </span>  
                        </div>
                        </>
                      }
                      </>
                    }

                  </div>
                              <div ref={endRef} ></div>

                  </>
                  
                ))
              }
            </div>
            <div className=' flex justify-center py-[10px] '>
              <div className=' border-[1px] border-gray-400 rounded-full  px-[5px] flex gap-[10px] items-center w-[50%]'>
                <input disabled={loading} value={text} onKeyDown={(e)=>{
                  if(e.key==='Enter') {
                    sendMessages()

                  }
                }} onChange={(e)=>setText(e.target.value)} type='text' placeholder='enter yor messages' className='bg-transparent flex-1 p-[5px] outline-none' />
                <label className=' text-2xl cursor-pointer' htmlFor='files'>
                  <input disabled={loading} onChange={(e)=>{
                    setImages([...e.target.files])
                  }} type='file' multiple hidden id="files" className='' />
                  {images.length>0?<FaDownload/>:<LuImage/>}
                </label>
                <button disabled={loading} onClick={()=>sendMessages()} className=' text-2xl'>
                  <AiOutlineSend />
                </button>

              </div>

            </div>
            


        </div>
      
    </div>
  )
}

export default Chat
