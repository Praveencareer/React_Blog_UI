import React from 'react'
import NavBar from './NavBar'
import Header from './Header'
import blogs from '../data/blogsData'
import { useParams } from 'react-router-dom'

const Blog = () => {
    const {id} = useParams()
    const found = blogs.find((blog)=>(blog.id === Number(id)))
    console.log(found);    
  return (
    <>
    <Header/>
    <div className='blog-container'>
        <h1 className='blog-heading'>{found.title}</h1>
            <div className='blog-inner-container'>
                <div className='blog-image-container'>
                    <img src={found.img} alt="" />
                </div>
                <div className='blog-para-container'>
                    <p className='found-domain'>{found.domain}</p>
                    <p className='found-title'>{found.title}</p>
                    <p>{found.content}</p>
                    <button id='blog-btn'>Readmore</button>
                </div>
            </div>
    </div>
    </>
  )
}

export default Blog
