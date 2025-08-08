import React from 'react'

export default function Contact() {
    return (
        <div className='py-5 my-5'>
            <h1 className='text-center py-4'>CONTACT SECTION</h1>
            <div className="container py-5 w-2/3 m-auto ">

                <div class="mb-3 ">
                    <input type="text" className=' w-full border-1 rounded-sm border-blue-900 ' placeholder="   user name"></input>
                </div>
                <div className='mb-3'> <input type="number" className='w-full border-1 rounded-sm border-blue-900' placeholder="    user age"></input></div>

                <div class="mb-3">
                    <input type="email" className='w-full border-1 rounded-sm border-blue-900'  placeholder="   user email : name@example.com"></input>
                </div>
                <div className='mb-3'> <input type="password" className='w-full border-1 rounded-sm border-blue-900' placeholder="  user password"></input></div>

                <button className='border-2 border-blue-950 hover:text-white rounded-sm px-4 hover:bg-blue-900'>Send</button>
            </div>
        </div>
    )
}
