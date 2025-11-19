"use client";
import Image from 'next/image';
import React from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

const About = () => {

    useGSAP(() => {
        // split elements with the class "split" into words and characters
        let split = SplitText.create(".para", {
            type: "words, chars, lines",
        });

        gsap.from(split.chars, {
            opacity: 0.2,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".para",
                start: "top 80%",
                end: "top 20%",
                toggleActions: 'play none none reverse',
                scrub: true,
            }
        }),
        gsap.from('.avatar-circle', {
            scale: 0,
            duration: 1,
            ease: 'power2.inOut',
            scrollTrigger: {
                trigger: '.avatar-circle',
                start: 'top 80%',
            }
        });

    })

    return (
        <div className='flex flex-col md:flex-row gap-3 md:gap-5 mb-20 md:mb-20'>
            <div className='title flex-1/3 flex-col'>
                <div className='flex items-center flex-col md:pr-70'>
                    <h3>About Me</h3>
                    <div className='avatar-circle w-40 h-40 rounded-full overflow-hidden
                     bg-gray-200 border border-gray-300'>
                        <Image src="/images/avatar.jpg"
                            width={160} height={160} alt="Avatar"
                            className='w-full h-full object-cover grayscale' />
                    </div>
                </div>
            </div>
            <div className='about-text flex-2/3 flex-col p-8'>
                <h2 className='para'>Experienced <span className='text-primary'>Graphic Designer</span> and <span className='text-primary'>Web Designer</span> with over 20 years of industry expertise, coupled with a strong background in front-end development. Passionate about creating visually stunning and user-friendly designs that seamlessly blend aesthetics with functionality.</h2>
                <p className=''>Diseñador gráfico y diseñador web experimentado con más de 20 años de experiencia en el sector, además de una sólida formación en desarrollo front-end. Me apasiona crear diseños visualmente impactantes e intuitivos que combinan a la perfección estética y funcionalidad.</p>

                <div className='years-experience flex justify-between pt-10'>
                    <div className='flex items-end flex-col gap-0'>
                        <h1><span>+</span>20</h1>
                        <p>Years of experience</p>
                    </div>
                    <div className='flex items-end flex-col gap-0'>
                        <h1><span>+</span>500</h1>
                        <p>Delivered Projects</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
