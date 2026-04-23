import React, { useContext } from 'react'
import "./Navbar.css"
import { assets } from '../../assets/assets'
import { ThemeContext } from '../../context/ThemeContext'

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className='navbar'>
        <img className='logo' src={assets.logo} alt="Logo" />
        <div className="navbar-right">
          <img className='profile-icon' src={assets.profile_image} alt="Profile"/>
          <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle light/dark mode">
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
    </div>
  )
}

export default Navbar