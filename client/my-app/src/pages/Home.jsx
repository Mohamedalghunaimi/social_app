import React, { useContext } from 'react'
import Leftbar from '../compontents/Leftbar'
import Center from '../compontents/Center'
import Rightbar from '../compontents/Rightbar'
import CreateStory from '../compontents/CreateStory'
import SingleStory from '../compontents/SingleStory'
import { context } from './Provider'

const Home = () => {
  const {showCreate,story} = useContext(context)
  return (
    <>
    {showCreate&&<CreateStory />}
    {story&&<SingleStory/>}

    <div className='flex gap-[10px] bg-gray-200 justify-between pr-[30px] '>
      <Leftbar/>
      <Center/>
      <Rightbar/>
      
    </div>
    </>
  )
}

export default Home
