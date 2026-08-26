import Image from 'next/image'
import React from 'react'
import { FaClock } from 'react-icons/fa'
import { IoIosArrowUp } from 'react-icons/io'
import { SlCalender } from 'react-icons/sl'

const Statistics = () => {
  return (
    <div className='mt-12 lg:mb-24'>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* Col 1 */}
        <div className="flex flex-col gap-5">
          <div className="bg-white rounded-3xl shadow p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-xl">
                <Image src={"/images/statistics/design.png"} height={20} width={20} alt='design_branding_icon'/>
              </div>
              <div>
                <p className="font-bold text-xl">Design branding</p>
                <p className="text-sm text-gray-400">Teacher : Jack Wins</p>
              </div>
            </div>
            <div className="flex justify-between text-sm mt-6 mb-2">
              <span>Progress</span><span className="font-bold">38%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full">
              <div className="h-2 w-[38%] bg-green-500 rounded-full"></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow p-6 flex items-center gap-3">
            <img src="https://i.pravatar.cc/100?img=13" className="w-12 h-12 rounded-2xl object-cover" alt="William Hazard" />
            <div className="flex-1">
              <p className="font-bold text-xl">Willilam Hazard</p>
              <p className="text-xs text-gray-400">Toxci Co</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">Just now</p>
              <span className="bg-gray-900 text-white text-xs font-bold px-2.5 py-1 rounded-full">26</span>
            </div>
          </div>
        </div>

        {/* Col 2 */}
        <div className="bg-white rounded-3xl shadow p-6 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <p className="font-bold text-xl">Task completed</p>
            <span className="bg-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full">Yearly ▾</span>
          </div>
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-gray-900 text-white text-sm font-bold w-6 h-6 rounded-full flex items-center justify-center">16</span>
            <span className="text-sm text-gray-400">Best result</span>
          </div>
          <div className="flex items-end justify-between gap-3 flex-1 min-h-[160px]">
            <div className="flex-1 h-[44%] bg-gray-100 rounded-xl"></div>
            <div className="flex-1 h-[24%] bg-gray-100 rounded-xl"></div>
            <div className="relative flex-1 h-[82%] bg-green-500 rounded-xl">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">+8</span>
            </div>
            <div className="flex-1 h-[64%] bg-gray-100 rounded-xl"></div>
            <div className="flex-1 h-[70%] bg-gray-100 rounded-xl"></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-3">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Jun</span>
          </div>
        </div>

        {/* Col 3 */}
        <div className="flex flex-col gap-5">
          <div className="bg-white rounded-3xl shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold">7h 24m</p>
              <p className="text-sm text-gray-400 mt-1">Average time spent</p>
            </div>
            <span className="text-3xl">
                <Image src={"/images/statistics/clock.webp"} height={20} width={20} alt='clock'/>
            </span>
          </div>

          <div className="bg-white rounded-3xl shadow p-6 relative">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white">▦</div>
              <span className="text-gray-400">⋮</span>
            </div>
            <p className="font-bold mt-4 text-xl">Technical meeting</p>
            <p className="text-sm text-gray-400 mt-1 mb-4">This is the result of exploration today. I've made desktop applications task</p>
            <div className="flex gap-4 text-xs text-gray-400">
              <span><SlCalender /> August 26, 2025</span>
              <span><FaClock /> 06.00 PM</span>
            </div>
          </div>
          <button className='absolute text-3xl font-bold bottom-10 right-30 bg-blue-600 p-4 rounded-lg hidden lg:block'><IoIosArrowUp /></button>
        </div>
      </div>
    </div>
  )
}

export default Statistics
