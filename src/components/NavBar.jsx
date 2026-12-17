import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = ({isMenuOpen, setIsMenuOpen}) => {
 
  return (
    <>
        <nav className={`nav-box ${isMenuOpen ? 'active' : ''}`}>
            {isMenuOpen && (<button className='close-menu' onClick={() => setIsMenuOpen(false)}>✕</button>)}
            <Link className='link' to="/" onClick={() => setIsMenuOpen(false)}>All</Link>
            <Link className='link' to="/fullstackdevelopment" onClick={() => setIsMenuOpen(false)}>Full Stack Development</Link>
            <Link className='link' to="/datascience" onClick={() => setIsMenuOpen(false)}>Data Science</Link>
            <Link className='link' to="/cybersecurity" onClick={() => setIsMenuOpen(false)}>Cyber Security</Link>
            <Link className='link' to="/ai" onClick={() => setIsMenuOpen(false)}>AI</Link>
        </nav>
    </>
  )
}

export default NavBar



