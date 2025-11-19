"use client";

import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import SocialBar from './SocialBar';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

function Hero() {

    useGSAP(() => {

        let split = SplitText.create("#hero h1", {
            type: "lines",
        });
        gsap.from(split.lines, {
            duration: 0.6,
            yPercent: 100,
            opacity: 0,
            ease: 'power2.inOut',
            stagger: 0.09,
            delay: 1.5

        });

        gsap.from(".social-bar", {
            duration: 0.6,
            y: 20,
            opacity: 0,
            ease: 'power2.inOut',
            delay: 2,
        });
        return () => {
            split.revert();
        };

    })


    return (
        <main className="px-8 pb-5">
            <section id="hero" className='h-screen flex flex-col justify-between py-30 overflow-hidden'>
                <h1 className='text-[6em] md:text-[15rem] mb-4 leading-[7rem] md:leading-[12rem] md:w-[62.5%]'>
                    Front-end <span className='text-gray-400'>Designer</span>
                </h1>
                <div className='social-bar'>
                    <SocialBar />
                </div>
            </section>
        </main>
    )
}

export default Hero