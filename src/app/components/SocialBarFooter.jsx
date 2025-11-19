import React from 'react'
import { FaLinkedinIn, FaInstagram, FaDribbble, FaBehance, FaGithub, FaCodepen } from "react-icons/fa";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

const SocialBarFooter = () => {
    return (
        <div className='contact-bar b-5 border-t border-gray-200 pt-5'>
            
            <div className='social-footer flex gap-5 transition'>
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

export default SocialBarFooter
