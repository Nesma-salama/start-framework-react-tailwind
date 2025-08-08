import React from 'react'
import img from '../../assets/avataaars.svg'

export default function Home() {
  return <>
   <div className='text-center my-2 mb-0 mx-auto'>
      <img src={img} alt="avataar" width='250' className='mx-auto'/>
      <div className='py-3'>
        <h1 className='text-2xl'>START FRAMEWORK</h1>
        <span>Graphic Artist - Web Designer - Illustrator</span>
      </div>
    </div></>
}
