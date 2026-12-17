import React from 'react'
import blogs from '../data/blogsData'
import BlogCard from './BlogCard'

const FullStackDevelopment = () => {
  
        const filtered = blogs.filter((blog)=>(blog.domain === "Full Stack Development"))
        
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

export default FullStackDevelopment
