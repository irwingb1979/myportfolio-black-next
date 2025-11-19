"use client";
import React from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Carousel() {
    useGSAP(() => {
        gsap.to('.carousel', {
            x: -2000,
            scrollTrigger: {
                trigger: ".carousel",
                start: "top 80%",
                end: "top 20%",
                toggleActions: 'play none none reverse',
                scrub: true,

            }

        })

    })

    return (
        <div className='carousel-container overflow-x-hidden'>
            <div className='carousel flex flex-row gap-20 justify-around items-center w-[4000px]'>
                <h1>Web Design</h1>
                <h1>Web Development</h1>
                <h1>Front-end</h1>
                <h1>UX | UI</h1>
                <h1>Graphic Design</h1>
                <h1>Wordpress</h1>
            </div>
        </div>
    )
}

export default Carousel