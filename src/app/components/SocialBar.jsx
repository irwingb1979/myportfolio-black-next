import React from 'react'
import { FaLinkedinIn, FaInstagram, FaDribbble, FaBehance, FaGithub, FaCodepen } from "react-icons/fa";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";


const SocialBar = () => {
    return (
        <div className='contact-bar flex justify-between border-b border-gray-200 pb-5 white:border-gray-800/30'>
            <div className='contact-text group overflow-hidden flex flex-col relative'>
                <div className='flex transition-transform duration-500 transform ease-in-out group-hover:-translate-y-9'>
                    <a href="mailto:irwinborjas@gmail.com">Contact</a> <span><FiArrowUpRight /></span></div>
                <div className='flex transition-transform duration-500 transform 
                                ease-in-out absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-5 group-hover:-translate-y-1/2'>
                    <a href="mailto:irwinborjas@gmail.com">Contact</a> <span><FiArrowUpRight /></span>
                </div>
            </div>
            <div className='socials flex gap-5 transition text-primary'>
                <a href="mailto:irwinborjas@gmail.com">
                    <MdOutlineMarkEmailRead /></a>
                <a href="https://www.linkedin.com/in/irwingb" target="_blank" rel="noopener noreferrer">
                    <FaLinkedinIn /></a>
                <a href="https://www.behance.net/irwingb" target="_blank" rel="noopener noreferrer">
                    <FaBehance /></a>
                <a href="https://dribbble.com/irwingb" target="_blank" rel="noopener noreferrer">
                    <FaDribbble /></a>
                <a href="https://x.com/irwingb" target="_blank" rel="noopener noreferrer">
                    <FaXTwitter /></a>
                <a href="https://www.instagram.com/irwingb" target="_blank" rel="noopener noreferrer">
                    <FaInstagram /></a>
                <a href="https://github.com/irwingb1979" target="_blank" rel="noopener noreferrer">
                    <FaGithub /></a>
                <a href="https://codepen.io/irwingb1979/" target="_blan k" rel="noopener noreferrer">
                    <FaCodepen /></a>
            </div>
        </div>
    )
}

export default SocialBar
