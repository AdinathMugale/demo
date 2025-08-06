import React from 'react'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'
import '../src/components/Nav.css';

 function Navbar() {
  return (
    <>
    <div className="navbar">
        
      <NavLink to="/"><li><a>Home</a></li></NavLink>
      <NavLink to="/About"><li><a>About</a></li></NavLink>
      <NavLink to="/Services"><li><a>Services</a></li></NavLink>
      <NavLink to="/User"><li><a>User</a></li></NavLink>
    </div>
    
    </>
  )
}
export default Navbar
