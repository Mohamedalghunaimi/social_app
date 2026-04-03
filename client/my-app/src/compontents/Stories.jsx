import React, { useContext, useEffect, useState } from 'react'
import { dummyStoriesData } from '../assets/assets'
import moment from "moment"
import { context } from '../pages/Provider'
import axios from 'axios'
import { MdDelete } from "react-icons/md";
import {showAlert,deletedFlage} from "../utils/alert"
import { Swal } from 'sweetalert2/dist/sweetalert2'
import { toast } from 'react-toastify'
import 'sweetalert2/src/sweetalert2.scss'

const Stories = () => {


  const {setShowCreate,setStory,user,stories,getStories} = useContext(context)
  const deleteSingleStory = async(id)=> {


    try {
      const result = await showAlert();
      if(!result.isConfirmed) {
        return
      }
    const {data} = await axios.delete(`http://localhost:5000/api/story/${id}`);
      if(data.success) {
        deletedFlage()
        getStories()

      } else {
        toast.error(data.message)
      }
    } catch (error) {
      
    }

  }



  return  (
    <div className=' flex no-scrollbar gap-[10px] overflow-x-auto  '>
        <div className=' duration-300 hover:shadow-lg rounded-xl capitalize max-w-[150px] min-h-[170px] min-w-[150px] max-h-[170px] border-[3px] border-dotted border-blue-400 flex flex-col gap-[5px] justify-center items-center'>
            <button onClick={()=>setShowCreate(true)} className=' cursor-pointer text-2xl bg-blue-600 w-[50px] h-[50px] text-white justify-center items-center flex  rounded-full '>+</button>
            <span >create story</span>
        </div>
        {
            stories.map((story,index)=> (
              <div onContextMenu={(e)=>{
                e.preventDefault();
                deleteSingleStory(story._id)

              }} onClick={()=>setStory(story)} key={index}>
                {
                  story.mediaType==="text"?<>
                  <div className='  relative flex justify-center items-center cursor-pointer max-w-[150px] min-h-[170px] min-w-[150px] max-h-[170px] rounded-lg     ' style={{backgroundColor:story.backgroundColor}}>
                    <img src={story.user.profilePicture} alt='' className='w-[40px] h-[40px] rounded-full absolute top-[10px] left-[10px] ' />
                    <p className='  text-gray-400'>{story.content.slice(0,15)}...</p>
                    <p className=' absolute bottom-[10px] text-white right-[5px]'>{moment(story.createdAt).fromNow()}</p>
                    

                  </div>
                  </>:<>
                  {story.mediaType==="image"?<>
                  <div className=' max-w-[150px] h-[170px] w-[150px] max-h-[170px] cursor-pointer   overflow-hidden rounded-xl relative'>
                    <img  className="w-[100%] h-[100%]  " src={story.mediaUrl} alt='' />
                    <img className='w-[40px] h-[40px] absolute top-[5px] left-[5px] rounded-full' src={story.user.profilePicture} alt=""/>
                    <p className=' absolute bottom-[10px] text-white right-[5px]'>{moment(story.createdAt).fromNow()}</p>
                  </div>
                  </>:<>
                  <div className='  cursor-pointer max-w-[150px] min-h-[170px] min-w-[150px] max-h-[170px] overflow-hidden rounded-xl relative'>
                    <video   className="w-[100%] h-[100%]  "  src={story.mediaUrl} ></video>
                    <img className='w-[40px] h-[40px] absolute top-[5px] left-[5px] rounded-full' src={story.user.profilePicture} alt=""/>
                    <p className=' absolute bottom-[10px] text-white right-[5px]'>{moment(story.createdAt).fromNow()}</p>
                  </div>
                  </>}
                  </>
                }
              </div>
            ))
        }
    </div>
  )
}

export default Stories