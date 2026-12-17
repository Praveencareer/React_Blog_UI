import React from 'react'
import blogs from '../data/blogsData'
import BlogCard from './BlogCard'

const AI = () => {
  const filtered = blogs.filter((blog)=>(blog.domain === "AI"))
        
  return (
    
    <>
    <div className='container'>
      {
        filtered.map((blog)=>(
          <BlogCard key={blog.id} blog={blog}/>
        ))
      }
    </div>
    </>
  )
}

export default AI
