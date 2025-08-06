import React from 'react'
import { NavLink } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

export default function Services() {
  return (
    <div>
        <h1>Wle Come Services</h1>
        <NavLink to="First"><li><a>First Service</a></li></NavLink>
              <NavLink to="Second"><li><a>Second Service</a></li></NavLink>
              <Outlet/>
    </div>
  )
}
