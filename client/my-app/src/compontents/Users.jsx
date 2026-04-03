import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { context } from '../pages/Provider';

const Users = ({type,profiles}) => {
  const nav = useNavigate()
  const {acceptRequest,unfollow} = useContext(context)
  const getButton = (id)=> {
      let button = null ;
      if(type==="following"){
        button = <button onClick={()=>unfollow(id)}   className=' border-[1px] border-gray-300   py-[7px] px-[10px] capitalize rounded-md'>
          unfollow
        </button>
      } else if(type==="pending") {
        button = <button onClick={()=>acceptRequest(id)} className=' bg-green-600 text-white  py-[7px] px-[10px] capitalize rounded-md'>
          accept
        </button>
      } else if(type==="connections") {
        button = <button onClick={()=> nav(`/chat/${id}`)}  className=' border-[1px] border-gray-300   py-[7px] px-[10px] capitalize rounded-md'>
          message
        </button>
      }
      return button
  }


  return profiles && profiles.length? (
    <div className=' flex gap-[10px]'>
      {
        profiles.map((profile,index)=>{
          return(
          <div key={index} className=' bg-white p-[15px] rounded-lg flex gap-[10px] shadow-lg'>
            
            {
              type==='pending'?<>
              <img className=' w-[80px] h-[80px] rounded-full' src={profile.sender?.profilePicture} alt='' />
              <div className=' flex flex-col gap-[5px]'>
                <h1 className=' capitalize font-semibold text-lg'>{profile.sender?.fullname}</h1>
                <p className=' text-gray-500 font-semibold'>@{profile.sender?.username}</p>
                <p className=' font-semibold text-slate-800'>{profile.sender?.bio}</p>
                <div className=' flex gap-[5px]'>
                  <button onClick={()=>nav(`/profile/${profile.sender._id}`)} className=' bg-blue-500 text-white py-[7px] px-[10px] capitalize rounded-md'>
                    view profile
                  </button>
                  {getButton(profile._id)}
                </div>
              </div>
              </>:<>
              <img className=' w-[80px] h-[80px] rounded-full' src={profile.profilePicture} alt='' />
              <div className=' flex flex-col gap-[5px]'>
                <h1 className=' capitalize font-semibold text-lg'>{profile.fullname}</h1>
                <p className=' text-gray-500 font-semibold'>@{profile.username}</p>
                <p className=' font-semibold text-slate-800'>{profile.bio}</p>
                <div className=' flex gap-[5px]'>
                  <button onClick={()=>nav(`/profile/${profile._id}`)} className=' bg-blue-500 text-white py-[7px] px-[10px] capitalize rounded-md'>
                    view profile
                  </button>
                  {getButton(profile._id)}
                </div>
              </div>              
              
              </>
            }

          </div>
        )})
      }
       
     
    </div>
  ):(
    <div className=' bg-white p-[20px] rounded-lg shadow-lg'>
      <h1 className=' capitalize font-bold text-2xl'>no {type} yet</h1>
      <p className=' text-gray-500 font-semibold'>start connecting with people and grow your network</p>
    </div>
  )
}

export default Users
