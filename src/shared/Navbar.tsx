"use client"

import Link from 'next/link'
import  { useState } from 'react'
import { CgProfile, CgMenu, CgClose } from 'react-icons/cg'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        {
            title: "Company",
            path: "/company"
        },
        {
            title: "Features",
            path: "/features"
        },
        {
            title: "Pricing",
            path: "/pricing"
        },
        {
            title: "Resources",
            path: "/resources"
        },
        {
            title: "Supports",
            path: "/supports"
        }

    ]

    return (
        <div className='w-11/12 lg:w-3/4 mx-auto mt-6'>
            <div className='border-2 rounded-full border-gray-300 flex items-center justify-between p-4 gap-4'>

                <h1 className='text-2xl md:text-3xl font-bold text-purple-800 shrink-0'>Toxci</h1>

                <div className='hidden lg:flex gap-4 items-center font-bold text-lg'>
                    {navLinks.map((navLink) => (<Link key={navLink.path} href={navLink.path}>{navLink.title}</Link>))}
                </div>

                <div className='hidden lg:flex gap-4 items-center'>
                    <CgProfile />
                    <Link href={"#"} className='font-bold'>Login</Link>
                    <Link className='bg-black text-white px-4 py-2 rounded-full' href={"#"}>Get Demo</Link>
                </div>

                <button className='lg:hidden text-2xl' onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <CgClose /> : <CgMenu />}
                </button>
            </div>

            {isOpen && (
                <div className='lg:hidden border-2 rounded-3xl border-gray-300 mt-4 p-4 flex flex-col gap-4 font-bold text-lg'>
                    {navLinks.map((navLink) => (<Link key={navLink.path} href={navLink.path} onClick={() => setIsOpen(false)}>{navLink.title}</Link>))}
                    <div className='flex gap-4 items-center pt-2 border-t-2 border-gray-200'>
                        <CgProfile />
                        <Link href={"#"} className='font-bold'>Login</Link>
                        <Link className='bg-black text-white px-4 py-2 rounded-full' href={"#"}>Get Demo</Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Navbar