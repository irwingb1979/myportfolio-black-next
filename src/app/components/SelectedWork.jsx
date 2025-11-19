"use client";
import { useState, useEffect } from 'react';
import { getPortfolioItems } from '../lib/data';

import React from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
    const [portfolioItems, setPortfolioItems] = useState([]);

    useEffect(() => {
        async function fetchPortfolioItems() {
            const items = await getPortfolioItems();
            // Only keep the first 8 items to avoid loading/rendering too many
            setPortfolioItems(items.slice(0, 8));

            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 100);
        }
        fetchPortfolioItems();
    }, []);

    useGSAP(() => {
        let split = SplitText.create(".selected-title", {
            type: "lines",
        });
        gsap.from(split.lines, {
            duration: 0.6,
            yPercent: 100,
            opacity: 0,
            ease: 'power2.inOut',
            stagger: 0.09,
            scrollTrigger: {
                trigger: '.selectedwork',
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            }
        });


    })

    return (
        <>
            <main className="px-8 pb-5">
                <div className='selectedwork mt-20 flex flex-col md:flex-row md:justify-around h-[500px] items-center'>
                    <div className='md:w-2/5 md:z-1 md:text-[12rem] text-9xl'>
                        <h1 className='selected-title md:leading-[10rem]'>Selected Work</h1>
                    </div>
                    <div className='md:w-3/5 bg-primary w-full md:h-full relative h-[500px]'>
                        <img src="/images/blur_photo.png"
                            className='absolute grayscale bottom-0 right-0 h-full' />
                        <p className='absolute text-white text-[12rem]/[10rem] 
                    font-bold tracking-tighter bottom-0 right-0'>.02</p>
                    </div>
                </div>

                <div className='portfolio-grid md:grid grid-cols-2 gap-8 mt-12 mb-8'>

                    {
                        portfolioItems.map((item) => (
                            <Link key={item.id} href={`/portfolio/${item.slug}`}>
                                <div key={item.id} className='project-container w-full mb-5'>
                                    <div className='project-image bg-amber-200 mb-5 rounded-2xl h-[600px] overflow-hidden border border-gray-100'>
                                        <img src={
                                            item._embedded?.['wp:featuredmedia'] ? item._embedded['wp:featuredmedia'][0].source_url : '/images/placeholder.png'
                                        }
                                            className='w-full h-full object-cover object-top hover:scale-105
                         transition-transform duration-300' />
                                    </div>
                                    <div className="project-info flex justify-between text-sm">
                                        <div className='w-full'>
                                            <p><b>Client:</b> {item.title.rendered}</p>
                                            <p className='text-gray-500'>
                                                {item.acf.tools.map((tool, index) => (
                                                    <span key={index}>
                                                        {tool}{index < item.acf.tools.length - 1 ? ', ' : ''}
                                                    </span>
                                                ))}
                                            </p>
                                        </div>
                                        <div className='w-full'>
                                            <p className='text-gray-500'>{item.acf.year}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}

                </div >
            </main>
        </>
    )
}
