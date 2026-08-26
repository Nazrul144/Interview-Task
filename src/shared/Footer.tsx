import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaFacebookF, FaVimeoV, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { HiOutlinePhone, HiOutlineMail } from 'react-icons/hi'

const Footer = () => {

    const productLinks = [
        { title: "Features", path: "/features" },
        { title: "Integrations", path: "/integrations" },
        { title: "Templates", path: "/templates" },
        { title: "Pricing plans", path: "/pricing" },
        { title: "Documentations", path: "/docs" },
    ]

    const companyLinks = [
        { title: "About", path: "/about" },
        { title: "Meet our team", path: "/team" },
        { title: "Faq's", path: "/faq" },
        { title: "Contact", path: "/contact" },
    ]

    const resourceLinks = [
        { title: "About", path: "/about" },
        { title: "Meet our team", path: "/team" },
        { title: "Faq's", path: "/faq" },
        { title: "Contact", path: "/contact" },
    ]

    const socialLinks = [
        { icon: <FaFacebookF />, path: "#" },
        { icon: <FaVimeoV />, path: "#" },
        { icon: <FaTwitter />, path: "#" },
        { icon: <FaLinkedinIn />, path: "#" },
    ]

    return (
        <div className='bg-slate-50'>
            <div className='w-11/12 lg:w-3/4 mx-auto py-16'>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-10'>

                    <div className='col-span-2 md:col-span-1'>
                        <Link
                            href="/"
                            className="group flex items-center gap-2"
                        >
                            <Image src={"/images/logo/logo.png"} width={30} height={30} alt="logo" />
                            <span className="text-2xl font-semibold tracking-tight text-[#0F0F14]">
                                toxci
                            </span>
                        </Link>
                        <p className='text-gray-500 mt-4'>Bring your website idea to life by guided SaaS assistance</p>
                        <div className='flex items-center gap-2 mt-4 text-gray-700'>
                            <HiOutlinePhone />
                            <span>+806 (000) 88 99</span>
                        </div>
                        <div className='flex items-center gap-2 mt-2 text-gray-700'>
                            <HiOutlineMail />
                            <span>contact@info.com</span>
                        </div>
                    </div>

                    <div>
                        <h2 className='font-semibold text-lg mb-4'>Product</h2>
                        <div className='flex flex-col gap-3 text-gray-500'>
                            {productLinks.map((link) => (<Link key={link.path} href={link.path}>{link.title}</Link>))}
                        </div>
                    </div>

                    <div>
                        <h2 className='font-semibold text-lg mb-4'>Company</h2>
                        <div className='flex flex-col gap-3 text-gray-500'>
                            {companyLinks.map((link) => (<Link key={link.path} href={link.path}>{link.title}</Link>))}
                        </div>
                    </div>

                    <div>
                        <h2 className='font-semibold text-lg mb-4'>Resource</h2>
                        <div className='flex flex-col gap-3 text-gray-500'>
                            {resourceLinks.map((link) => (<Link key={link.path} href={link.path}>{link.title}</Link>))}
                        </div>
                    </div>

                </div>

                <div className='border-t border-gray-200 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4'>
                    <p className='text-gray-500 text-sm text-center md:text-left'>
                        Full Copyright & Design By <span className='font-semibold text-gray-800'>@Theme pure</span> - 2026
                    </p>
                    <div className='flex gap-3'>
                        {socialLinks.map((social, index) => (
                            <Link
                                key={index}
                                href={social.path}
                                className='w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-gray-700 hover:bg-black hover:text-white transition-colors'
                            >
                                {social.icon}
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Footer
