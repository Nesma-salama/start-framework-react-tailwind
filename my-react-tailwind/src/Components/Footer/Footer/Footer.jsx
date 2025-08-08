import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Footer() {
  return (
    <div className='bg-blue-950 text-white  bottom-0 start-0 end-0 text-center'>
      <div className='container'>
        <div className="flex ">
          <div className="w-1/3 py-5">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <span>Clark, MO 65243</span>
          </div>
          <div className="w-1/3 py-5">
           <h3 className=''> AROUND THE WEB</h3>
           <div className=''>
            <i className="fa-brands fa-facebook ps-0 p-4"></i>
            <i className="fa-brands fa-linkedin-in p-4"></i>
            <i className="fa-brands fa-twitter p-4"></i>
            <i className="fa-solid fa-globe p-4"></i>
           </div>
          </div>
          <div className="w-1/3 py-5">
            <h3>ABOUT FREELANCER</h3>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </div>
      <div className='bg-[#0a2137]'><span>Copyright © Your Website 2021</span></div>
    </div>
  )
}
