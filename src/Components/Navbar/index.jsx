import React, { useEffect, useState } from 'react'
import "./Navbar.css"
import { navTabs }  from '../../data'
import {Link} from 'react-scroll'
import { RiMenu3Fill } from 'react-icons/ri'
import Logo from '../Logo'
import { FaTimes} from 'react-icons/fa'

const Navbar = () => {
  const [open,setOpen] = useState(false)
  const [activeNavbar,setActiveNavbar] = useState(false) 
  const handleScroll = () =>{
    const currentScrollPos = window.scrollY;
    if(currentScrollPos > 50){
      setActiveNavbar(true);
    }
    else{
      setActiveNavbar(false);
    }
  }

  useEffect (() =>{
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  },[])

  const [isDay, setIsDay] = useState(() => {
    try {
      const v = localStorage.getItem('site-theme')
      return v === 'day'
    } catch (e) {
      return false
    }
  })

  useEffect(() => {
    try {
      if (isDay) {
        document.body.classList.add('day-theme')
        localStorage.setItem('site-theme', 'day')
      } else {
        document.body.classList.remove('day-theme')
        localStorage.setItem('site-theme', 'dark')
      }
    } catch (e) {}
  }, [isDay])

  const ToggleTheme = () => {
    setIsDay(prev => !prev)
    // Close mobile menu when toggling theme
    setOpen(false)
  }
  return (
    <nav className={`navbar ${activeNavbar ? 'active':''}`}>
      {open ? (<div className='sidebar_overlay' 
       onClick={()=>setOpen(!open)}>

       </div>) : ""
      }
      <Logo/>
      <div className={`box nav_tabs ${open ? 'visible' :''}`}>
      <div className="cancel_btn" onClick={()=>setOpen(!open)}>
        <FaTimes/>
      </div>
      {
        navTabs.map((tab,index)=>(
          <Link
            to={tab.id}
            className='tab'
            activeClass='g-text'
            smooth={true}
            spy={true}
            offset={-70}
            onClick={()=>setOpen(!open)}
            key={index}
          >
            {tab.name}
          </Link>
        ))
      }
    </div>
    <div className='box'>
      <Link to='contact' className='btn contact_btn'>Get started</Link>
      <button
        onClick={ToggleTheme}
        className='btn contact_btn toggle_btn'
        aria-pressed={isDay}
        aria-label={isDay ? 'Switch to dark theme' : 'Switch to light theme'}
        title={isDay ? 'Light theme (click to switch to dark)' : 'Dark theme (click to switch to light)'}
      >
        {isDay ? 'Light' : 'Dark'}
      </button>
    <div 
    className='icon_container menu_btn' 
     onClick={()=>setOpen(!open)}
    ><RiMenu3Fill/></div>
    </div>
    </nav>
  )
}

export default Navbar