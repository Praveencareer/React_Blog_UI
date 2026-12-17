import React, { useState } from 'react'
import Header from './Header'
import NavBar from './NavBar'
import { Outlet } from 'react-router-dom'

const Template = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div>
        {!isMenuOpen && (<Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>)}
        <NavBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>

        <Outlet/>
    </div>
  )
}

export default Template
