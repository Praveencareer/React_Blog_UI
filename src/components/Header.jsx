import React from 'react'
import logo from "../assets/Logo.png"
import { Link } from 'react-router-dom'

const Header = ({setIsMenuOpen}) => {
  return (
    <>
    <header>
      <div className='logo-box'>
        <img src={logo} alt="" />
        <span className='divider'></span>
        <p>Blog</p>
        
      </div>
      <button className='menu-toggle' onClick={() => setIsMenuOpen(true)}>☰</button>
      <div className='input-box'>
        <input type="text" placeholder='What do you want to read?'/>
        <span><i className="fa-solid fa-magnifying-glass"></i></span>
      </div>
     <div className='sign-in-container'>
       <Link id='sign-in'>Sign In</Link>
     </div>
    </header>
    </>
  )
}

export default Header
