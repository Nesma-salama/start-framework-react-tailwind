import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return <>
      <div className='fixed-top bg-blue-950 text-white'>
        <div className='flex gap-130 py-4 content-between items-center top-0 end-0 start-0 '>
          <h1 className='ms-10 font-semibold text-4xl' >
            START FRAMEWORK
          </h1>
          <div>
            <ul className='flex content-between gap-8 '>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} aria-current="page" to="/">Home</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} aria-current="page" to="about" >About</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} aria-current="page" to="portfolio" >Portfolio</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} aria-current="page" to="contact" >Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
  </>
}
