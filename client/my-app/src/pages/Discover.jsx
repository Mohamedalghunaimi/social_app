import React, { useContext, useState } from 'react'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import axios from 'axios'
import { toast } from 'react-toastify'
import { CiLocationOn } from "react-icons/ci";

const Discover = () => {
  const {user,follow,sendConnection,unfollow} = useContext(context)
  const [info,setInfo] = useState("")
  const [users,setUsers] = useState([])
  const [toggle,setToggle] = useState(false)
  const discover = async()=> {
    try { 
      if(!info) {
        return toast.error("missing details")
      }
      const {data} = await axios.post("http://localhost:5000/api/auth/search-users",{info})
      if(data.success) {
        setUsers(data.users)
      }
    } catch (error) {
      
    }

  }
  const check = (id)=> {
    const exist = user.following.find((item)=>item._id===id)
    return exist?true:false

  }
  return (
    <div className=' flex bg-gray-100'>
      <Leftbar/>
      <div className='flex-1 p-[20px] flex flex-col gap-[10px]'>
        <h1 className=' capitalize text-2xl font-semibold'>
            discover people
        </h1>
        <p className=' capitalize text-sm  font-semibold text-gray-600'>connect with amazing people and grow your networks</p>
        <div className=' bg-white p-[10px] w-[80%] rounded-lg'>
            <input onKeyDown={(e)=>
              {
                if(e.key==='Enter') {
                  discover()
                }
              }
            } value={info} onChange={(e)=>setInfo(e.target.value)} className=' w-[100%] p-[5px]' type='text' placeholder='search for people by name,usename,bio,loaction...' />
        </div>
        <div className=' flex gap-[10px]'>
          {
            users.map((person,index)=> {
              check(person._id)
              return(
              <div key={index} className=' border-[1px] w-[25%]  bg-white rounded-lg p-[10px] flex flex-col items-center  gap-[5px]'>
                <img className=' w-[100px] h-[100px] rounded-full' src={person.profilePicture} alt='' />
                <h1 className=' font-bold capitalize text-xl'>{person.fullname}</h1>
                <p className=' text-gray-600 font-semibold'>@{person.username}</p>
                <p className=' text-gray-800 font-semibold capitalize'>{person.bio}</p>
                <div className=' flex items-center gap-[10px]'>
                  <div>
                    <span><CiLocationOn/></span>
                    <span>{person.location}</span>

                  </div>
                  <div>
                    <b>{person.followers.length}</b>  Followers

                  </div>
                </div>
                <div className=' flex gap-[10px]'>
                  {
                    check(person._id)?
                  <button onClick={()=>unfollow(person._id)}  className=' flex-1 block bg-blue-500 text-white capitalize py-[10px] px-[15px] rounded-lg'>
                    unfollow
                  </button>
                  :<button onClick={()=>{follow(person._id);}} className=' flex-1 block bg-blue-500 text-white capitalize py-[10px] px-[15px] rounded-lg'>
                    follow
                  </button>
                  }
                  <button onClick={()=>sendConnection(person._id)} className=' border-[1px]  border-gray-500 px-[15px] rounded-md'>
                    +
                  </button>

                </div>

              


              </div>
              
            )
            })

          }
        
        </div>
      </div>
    
    </div>

  )
}

export default Discover;
