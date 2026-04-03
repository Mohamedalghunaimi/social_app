import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { io } from 'socket.io-client';
export const socket = io('http://localhost:5000')
export const context = createContext()
const Provider = ({children}) => {
    const [user,setUser] = useState(false)
    const [showCreate,setShowCreate] = useState(false)
    const nav = useNavigate()
    const [story,setStory] = useState(false)

    const acceptRequest = async(connectionId)=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/user/accept-connection",{connectionId})
            if(data.success) {
                toast.success(data.message)
            }
        } catch (error) {
            console.log(error)
        }


    }
    const follow = async(friendId)=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/user/send-follow",{friendId})
            if(data.success) {
                toast.success(data.message)

            }
        } catch (error) {
            console.log(error)
            
        }
    }
    const unfollow = async(friendId) => {
        try {
            const {data} = await axios.post("http://localhost:5000/api/user/unfollow",{friendId})
            if(data.success) {
                toast.success("unfollow")
            }

        } catch (error) {
            
        }
    }
    const sendConnection = async(friendId)=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/user/send-connection",{
                friendId

            })
            if(data.success) {
                toast.success('connection is sent')
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            
        }

    }
  const [stories,setStories] = useState([])
  const getStories = async()=> {
    try {
      const {data}= await axios.get("http://localhost:5000/api/story/get-stories")
      if(data.success) {
        setStories(data.stories)
      }
    } catch (error) {
      
    }
  }
  useEffect(()=> {
    getStories()

  },[user])
    const value = {
        user,setUser,
        setShowCreate,showCreate,
        setStory,story,acceptRequest,
        follow,unfollow,sendConnection,getStories,stories,setStories
    }
    const verfiy = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/auth/is-auth")
            console.log(data)
            if(data&&data.success) {
                setUser(data.user)
            }
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=> {
        verfiy()
    },[])
    useEffect(()=> {
        if(!user) {
            nav("/login")
        }else {
            nav("/")
        }
    },[user])
    useEffect(()=>{
        socket.emit("joinToRoom",{id:user._id})

    },[user])
    return (
    <context.Provider value={value}>
        {children}
    </context.Provider>
    )
}

export default Provider
