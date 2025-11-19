"use client";

import React from 'react'
import Image from 'next/image'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Cta = () => {

  useGSAP(() => {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#cta-banner",
        start: "top top",
        end: "bottom top",
        pin: true,
        scrub: 0.1,
      }
    });

    tl.to("#cta-banner .banner-content", {
      width: '100%',
      height: '100%',
      duration: 2,
      ease: "power2.inOut",
    })
      .to("#cta-banner .text-1", {
        opacity: 1,
        duration: 1,
        y: -100,
      }, "+=3")

      .to("#cta-banner .text-2", {
        opacity: 1,
        duration: 1,
        y: -100,
        ease: "power2.inOut",
      }, "+=4")

      .to("#cta-banner .text-3", {
        opacity: 1,
        duration: 1,
        y: -100,
        ease: "power2.inOut",
      }, "+=5")

      .to("#cta-banner .img-banner", {
        opacity: 1,
        y: -100,
        duration: 1,
        y: -50,
        ease: "power2.inOut",
      }, "-=3");

  })

  return (
    <div id="cta-banner" className='text-white'>
      <div className='banner-content'>
        <div className='text-banner text-1'>Web <span>Design</span></div>
        <div className='text-banner text-2'>Frontend Developer</div>
        <div className='text-banner text-3'>UX UI</div>
        <div>
          <Image src="/images/perfil.png" className='img-banner'
            width={600} height={600} alt="Avatar" />
        </div>
      </div>
    </div>
  )
}

export default Cta