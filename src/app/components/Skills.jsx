"use client"
import { FiArrowUpRight } from "react-icons/fi";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);


const Skills = () => {
  useGSAP(() => {

    let split = SplitText.create(".skill-name", {
            type: "lines",
        });
        gsap.from(split.lines, {
            duration: 0.6,
            yPercent: 100,
            opacity: 0,
            ease: 'power2.inOut',
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.bar-skill',
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            }
        });

    })

  return (
    <main className="skills container mx-auto overflow-hidden px-5 pt-20 pb-9">
      <div className='content'>
        <div className='bar-skill flex justify-between items-center gap-5 mb-10 border-b border-gray-200 pb-5'>
          <div className="skill-name text-8xl"><span className="text-xl">01</span> Branding</div>
          <div className="icon text-primary text-5xl"><FiArrowUpRight /></div>
        </div>
        <div className='bar-skill flex justify-between items-center gap-5 mb-10 border-b border-gray-200 pb-5'>
          <div className="skill-name text-9xl"><span className="text-xl">02</span> Web Design</div>
          <div className="icon text-primary text-5xl"><FiArrowUpRight /></div>
        </div>
        <div className='bar-skill flex justify-between items-center gap-5 mb-10 border-b border-gray-200 pb-5'>
          <div className="skill-name text-8xl"><span className="text-xl">03</span> Wordpress</div>
          <div className="icon text-primary text-5xl"><FiArrowUpRight /></div>
        </div>
        <div className='bar-skill flex justify-between items-center gap-5 mb-10 border-b border-gray-200 pb-5'>
          <div className="skill-name text-8xl"><span className="text-xl">04</span> Illustrations</div>
          <div className="icon text-primary text-5xl"><FiArrowUpRight /></div>
        </div>
        <div className='bar-skill flex justify-between items-center gap-5 mb-10 border-b border-gray-200 pb-5'>
          <div className="skill-name text-8xl"><span className="text-xl">05</span> Front-end</div>
          <div className="icon text-primary text-5xl"><FiArrowUpRight /></div>
        </div>
      </div>

    </main>
  )
}

export default Skills