import React, { useContext, useEffect, useState } from 'react'
import { context } from '../pages/Provider'
import { assets } from '../assets/assets'
import { ImCancelCircle } from "react-icons/im";
import { IoIosCloudDone } from "react-icons/io";

const SingleStory = () => {
    const {story,setStory} = useContext(context)
    const [progress,setProgress] = useState(0)
    
    useEffect(()=> {
      if(story.mediaType!=='video') {

      const duration = 12000;
      const speed = 100;
      let elapsed =0;
      const interval = setInterval(()=>{
        elapsed += speed
        setProgress((elapsed/duration)*100)
      },speed)
      const timout = setTimeout(()=>{
        setStory(false)
      },duration)
      return ()=> {
        clearInterval(interval)
        clearTimeout(timout)
      }
    }
    },[])
  return (
    <div className=' fixed text-white top-0 left-0 w-[100%] h-[100%] bg-black z-[100]'>
        {
            (story.mediaType==='text'||story.mediaType==="image")&&
            <div className=' w-[100%] h-[3px] bg-black rounded-full'>
              <p className=' bg-white  h-[100%]' style={{width:`${progress}%`}}></p>

            </div>
        }
        {
          story.mediaType==="text"?<>
          <div className='w-[100%] h-[100%] z-[-1]  flex justify-center items-center' style={{backgroundColor:story.backgroundColor}}>
            <p className=' text-2xl text-center'>
              {story.content}
            </p>
            

          </div>
          
          </>:<>
          {story.mediaType==='image'?<>
          <img className=' object-contain w-[70%] h-[100%] mx-auto' src={story.mediaUrl} alt='' />
          
          </>:<>
          <video onEnded={()=>setStory(false)} className=' w-[70%] h-[100%] mx-auto'  autoPlay >
            <source  src={story.mediaUrl} type='' />
          </video>
          
          
          
          
          </>
        }

          
          </>
        }
          <div className=' absolute p-[50px] text-white top-0 left-0 w-[100%] flex items-center justify-between'>
            <div className=' flex items-center gap-[5px] semi-black py-[10px] px-[20px] rounded-lg capitalize'>
              {
                story.user.fullname
              }
              <span>{<IoIosCloudDone />}</span>

            </div>
            <button onClick={()=>setStory(false)} className=' cursor-pointer text-2xl'><ImCancelCircle /></button>

          </div>
          
    </div>
  )
}

export default SingleStory
