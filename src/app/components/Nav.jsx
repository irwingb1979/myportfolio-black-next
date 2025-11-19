"use client"
import React from 'react'
import { useState } from 'react';
import { navLinks } from '../lib/data';
import Link from 'next/link';
import DarkToggle from './DarkToggle';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ThemeToggle } from './ThemeToggle';
gsap.registerPlugin(useGSAP);

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);

    let tl = gsap.timeline();

    useGSAP(() => {
        tl.from('.logo a, .logo span', {
            y: 40,
            duration: 1,
            ease: 'power2.inOut',
            opacity: 0,
            stagger: 0.1
        });

        tl.from('nav ul li', {
            y: 40,
            duration: 1,
            ease: 'power2.inOut',
            opacity: 0,
            stagger: 0.1,
        }, '-=0.5');
    }, []);

    return (
        <main className="px-8 pb-5">
            <header className='flex flex-row justify-between pt-5 items-center'>

                <div className='logo'>
                    <Link href="#home">
                        IB
                    </Link>
                    <span></span>
                </div>

                <div className='nav-content flex flex-row justify-center items-center gap-5'>
                    <nav>
                        <ul className='md:flex justify-around hidden'>
                            {navLinks.map((item) => (
                                <li key={item.id}>
                                    <Link href={`#${item.id}`}
                                        className={`relative inline-block group overflow-hidden linknav${item.featured ? ' featured' : ''}`}>
                                        <span className='block transition-transform duration-500 transform ease-in-out group-hover:-translate-y-9'>
                                            {item.title}
                                        </span>
                                        <span className='block transition-transform duration-500 transform 
                                ease-in-out absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-5 group-hover:-translate-y-1/2'>
                                            {item.title}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {!isOpen ? (
                            <div className='button-hamburger' onClick={() => setIsOpen(!isOpen)}>
                                <button className='md:hidden relative w-7 h-7 flex flex-col justify-center items-center gap-1'>
                                    <span className='bar bg-black w-2 h-2 absolute left-0 top-0'></span>
                                    <span className='bar bg-black w-2 h-2 absolute left-0 bottom-0'></span>
                                    <span className='bar bg-black w-2 h-2 absolute right-0 top-0'></span>
                                    <span className='bar bg-black w-2 h-2 absolute right-0 bottom-0'></span>
                                </button>
                            </div>
                        ) : (
                            <div className='button-hamburger' onClick={() => setIsOpen(!isOpen)}>
                                <button className='md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1'>
                                    <span className='bar bg-black w-2 h-2 absolute left-1 top-1'></span>
                                    <span className='bar bg-black w-2 h-2 absolute left-1 bottom-1'></span>
                                    <span className='bar bg-black w-2 h-2 absolute right-1 top-1'></span>
                                    <span className='bar bg-black w-2 h-2 absolute right-1 bottom-1'></span>
                                    <span className='bar bg-black w-2 h-2 absolute left-3 top-3'></span>
                                </button>
                            </div>
                        )}

                        {isOpen && (
                            <ul className='flex flex-col justify-start items-center 
                    w-full bg-white z-2 gap-5 pt-40 absolute top-20 left-0 h-screen'>
                                {navLinks.map((item) => (
                                    <li key={item.id} onClick={() => setIsOpen(false)}>
                                        <Link href={`#${item.id}`}
                                            className={`text-2xl ${item.featured ? 'featured' : ''}`}>
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </nav>
                    <ThemeToggle />
                </div>

                       
            </header>
        </main>
    )
}

export default Nav
