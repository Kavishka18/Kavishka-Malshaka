'use client'
import { useEffect, useRef } from 'react'

export default function Navbar() {
    const sideMenuRef = useRef();
    const navRef = useRef();
    const navLinkRef = useRef();

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)';
    }
    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)';
    }
    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');

        if (document.documentElement.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
    }

    useEffect(() => {
        window.addEventListener('scroll', () => {
            if (scrollY > 50) {
                navRef.current.classList.add('bg-white', 'bg-opacity-50', 'backdrop-blur-lg', 'shadow-sm', 'dark:bg-darkTheme', 'dark:shadow-white/20');
                navLinkRef.current.classList.remove('bg-white', 'shadow-sm', 'bg-opacity-50', 'dark:border', 'dark:border-white/30', "dark:bg-transparent");
            } else {
                navRef.current.classList.remove('bg-white', 'bg-opacity-50', 'backdrop-blur-lg', 'shadow-sm', 'dark:bg-darkTheme', 'dark:shadow-white/20');
                navLinkRef.current.classList.add('bg-white', 'shadow-sm', 'bg-opacity-50', 'dark:border', 'dark:border-white/30', "dark:bg-transparent");
            }
        })

        // Light mode and dark mode
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [])

    return (
        <>
            <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
                <img src="/assets/header-bg-color.png" alt="" className="w-full" />
            </div>

            <nav ref={navRef} className="w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50">
                {/* Logo - Updated for your portfolio */}
               <a href="/" className="flex items-center gap-3">
    <div className="relative group">
        {/* Terminal icon with animation */}
        <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-black rounded-xl border-2 border-gray-700 dark:border-gray-600 p-2 shadow-xl">
            {/* Terminal cursor */}
            <div className="w-full h-4 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] rounded-sm mb-1 animate-pulse"></div>
            {/* Code lines */}
            <div className="flex flex-col gap-1">
                <div className="w-3/4 h-1 bg-gray-700 rounded"></div>
                <div className="w-full h-1 bg-gray-700 rounded"></div>
                <div className="w-1/2 h-1 bg-gray-700 rounded"></div>
            </div>
            {/* Blinking cursor */}
            <div className="absolute bottom-2 right-2 w-1.5 h-3 bg-green-500 animate-blink"></div>
        </div>
        
        {/* Floating KM badge */}
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-bold">KM</span>
        </div>
        
        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] rounded-xl blur-lg opacity-0 group-hover:opacity-30 -z-10 transition-opacity duration-500"></div>
    </div>
    
    <div className="hidden sm:block">
        <div className="text-lg font-bold text-gray-800 dark:text-white">Kavishka Malshaka</div>
        <div className="text-xs text-gray-600 dark:text-white/70 font-mono flex items-center gap-1">
            <span className="text-green-500 animate-pulse">▶</span>
            <span>~/software-engineer/rpa-developer</span>
        </div>
    </div>
</a>

                {/* Desktop Navigation - Updated with Certificates */}
                <ul ref={navLinkRef} className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50 font-Ovo dark:border dark:border-white/30 dark:bg-transparent">
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#top">Home</a></li>
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#about">About</a></li>
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#services">Services</a></li>
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#work">Projects</a></li>
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#certificates">Certificates</a></li>
                    <li><a className='hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all duration-300 font-medium' href="#contact">Contact</a></li>
                </ul>

                <div className="flex items-center gap-4">
                    {/* Theme Toggle */}
                    <button 
                        onClick={toggleTheme} 
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Toggle theme"
                    >
                        <img src="/assets/moon_icon.png" alt="Light mode" className="w-5 dark:hidden" />
                        <img src="/assets/sun_icon.png" alt="Dark mode" className="w-5 hidden dark:block" />
                    </button>

                    {/* Contact Button */}
                    <a href="#contact" className="hidden lg:flex items-center gap-3 px-8 py-2.5 border border-gray-300 hover:bg-gradient-to-r hover:from-[#6C63FF] hover:to-[#FF6584] hover:text-white hover:border-transparent rounded-full ml-4 font-Ovo dark:border-white/30 dark:hover:border-transparent transition-all duration-300">
                        Contact
                        <img src="/assets/arrow-icon.png" alt="" className="w-3 dark:hidden" />
                        <img src="/assets/arrow-icon-dark.png" alt="" className="w-3 hidden dark:block" />
                    </a>

                    {/* Mobile Menu Button */}
                    <button 
                        className="block md:hidden ml-3 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        onClick={openMenu}
                        aria-label="Open menu"
                    >
                        <img src="/assets/menu-black.png" alt="Menu" className="w-6 dark:hidden" />
                        <img src="/assets/menu-white.png" alt="Menu" className="w-6 hidden dark:block" />
                    </button>
                </div>

                {/* Mobile Menu - Updated with Certificates */}
                <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-6 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white transition duration-500 font-Ovo dark:bg-gray-900 dark:text-white shadow-xl">
                    {/* Close Button */}
                    <div className="absolute right-6 top-6" onClick={closeMenu}>
                        <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <img src="/assets/close-black.png" alt="Close" className="w-5 dark:hidden" />
                            <img src="/assets/close-white.png" alt="Close" className="w-5 hidden dark:block" />
                        </button>
                    </div>

                    {/* Profile in Mobile Menu */}
                    <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-200 dark:border-white/20">
    <img 
        src="/assets/WhatsApp Image 2025-07-27 at 10.15.32.jpeg" 
        alt="Kavishka Malshaka"
        className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-800"
    />
    <div>
        <div className="font-bold text-gray-800 dark:text-white">Kavishka Malshaka</div>
        <div className="text-sm text-gray-600 dark:text-white/70">London Metropolitan University</div>
    </div>
</div>

                    {/* Mobile Navigation Links */}
                    <li>
                        <a href="#top" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/home-icon.png" alt="Home" className="w-5 dark:hidden" />
                            <img src="/assets/home-icon-dark.png" alt="Home" className="w-5 hidden dark:block" /> */}
                            <span>Home</span>
                        </a>
                    </li>
                    <li>
                        <a href="#about" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/user-icon.png" alt="About" className="w-5 dark:hidden" />
                            <img src="/assets/user-icon-dark.png" alt="About" className="w-5 hidden dark:block" /> */}
                            <span>About</span>
                        </a>
                    </li>
                    <li>
                        <a href="#services" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/services-icon.png" alt="Services" className="w-5 dark:hidden" />
                            <img src="/assets/services-icon-dark.png" alt="Services" className="w-5 hidden dark:block" /> */}
                            <span>Services</span>
                        </a>
                    </li>
                    <li>
                        <a href="#work" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/work-icon.png" alt="Projects" className="w-5 dark:hidden" />
                            <img src="/assets/work-icon-dark.png" alt="Projects" className="w-5 hidden dark:block" /> */}
                            <span>Projects</span>
                        </a>
                    </li>
                    <li>
                        <a href="#certificates" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/certificate-icon.png" alt="Certificates" className="w-5 dark:hidden" />
                            <img src="/assets/certificate-icon-dark.png" alt="Certificates" className="w-5 hidden dark:block" /> */}
                            <span>Certificates</span>
                        </a>
                    </li>
                    <li>
                        <a href="#contact" onClick={closeMenu} className="flex items-center gap-3 py-3 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-colors">
                            {/* <img src="/assets/contact-icon.png" alt="Contact" className="w-5 dark:hidden" />
                            <img src="/assets/contact-icon-dark.png" alt="Contact" className="w-5 hidden dark:block" /> */}
                            <span>Contact</span>
                        </a>
                    </li>

                    {/* Mobile Contact Button */}
                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/20">
                        <a href="#contact" onClick={closeMenu} className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] text-white rounded-full hover:from-[#5248DB] hover:to-[#FF3D71] transition-all duration-300">
                            Get In Touch
                            <img src="/assets/right-arrow-white.png" alt="" className="w-4" />
                        </a>
                    </div>

                    {/* Social Links in Mobile Menu */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <a href="https://github.com/Kavishka18" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <img src="/assets/github-icon.png" alt="GitHub" className="w-5" />
                        </a>
                        <a href="https://linkedin.com/in/kavishkamalshaka" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <img src="/assets/linkedin-icon.png" alt="LinkedIn" className="w-5" />
                        </a>
                    </div>
                </ul>
            </nav>
        </>
    )
}