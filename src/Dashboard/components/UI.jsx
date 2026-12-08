import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const UI = () => {
  return (
    <div className='w-full'>
      <div className="sidebar flex">
        <Sidebar/>
      <div className="navbar w-full ">
        <Navbar/>
      </div>
        
      </div>
    </div>
  )
}

export default UI
