import React, { useEffect, useState } from 'react'
import Stories from './Stories'
import Posts from './Posts'
import axios from 'axios'

const Center = () => {
  const [gereralPosts,setGeneralPosts] = useState([])
  const getGeneralPosts = async()=> {
    try {
      const {data} = await axios.get("http://localhost:5000/api/post/friends-posts")
      console.log(data)
      if(data.success) {
        setGeneralPosts(data.posts)
      }
    } catch (error) {
      
    }
  }
    useEffect(()=>{
      getGeneralPosts()
    },[])

  return (
    <div className=' p-[20px] min-h-screen flex-1 overflow-auto no-scrollbar max-w-[800px] h-screen  '>
        <Stories />
        <Posts posts={gereralPosts} />

    </div>
  )
}

export default Center