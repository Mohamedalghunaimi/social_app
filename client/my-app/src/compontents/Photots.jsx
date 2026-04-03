import React from 'react'

const Photots = ({posts}) => {
  return (
    <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[10px] '>
        {
            posts.map((post,index)=>(<>
                {
                    (post.postType==="image"||post.postType==="text&image")&&<>
                    {
                        post.images.map((image,i)=>(<img className=' cursor-pointer rounded-lg h-[200px]' src={image} key={i} alt=""/>))
                    }
                    
                    
                    </>
                }
            </>))
        }
    </div>
  )
}

export default Photots
