import React from 'react'
import Statistics from './Statistics'
import Marquee from 'react-fast-marquee'

const Header = () => {
  return (
    <div className='w-3/4 mx-auto mt-24'>
      <h1 className='text-center mb-12'> <span className='bg-green-600 rounded-full px-4 py-2 text-white'>New</span> Smart Task Management</h1>
      <h1 className='font-bold text-2xl lg:text-7xl text-center'>Where Team Moves <br /> Faster & Work Get Done</h1>
      <p className='text-center text-gray-600 mt-8'>Map out tasks and work together effortlessly and follow progress <br /> all from one beautiful undefined tool</p>
      {/*Input box for subscription*/}
      <div className='flex items-center justify-between w-200 mx-auto mt-8 mb-10 p-2 rounded-full bg-gray-100 lg:flex hidden'>
        <input
          className='flex-1 bg-transparent px-4 py-2 outline-none text-gray-700 placeholder-gray-500'
          type="text"
          placeholder="Business email address"
        />
        <button className='bg-blue-600 text-white px-6 py-3 rounded-full font-bold whitespace-nowrap'>
          Subscribe
        </button>
      </div>
      <Statistics />

    </div>
  )
}

export default Header
