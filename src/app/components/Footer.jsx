import React from 'react'
import SocialBarFooter from './SocialBarFooter'

const Footer = () => {
  return (
    <main id="footer" className="container mx-auto overflow-hidden h-screen flex items-end px-5 pb-9">
      <div className='content w-full'>
        <div className='z-20'>
          <SocialBarFooter />
        </div>
        <div className='text-[5rem] md:text-[12rem] leading-none
        md:leading-[10rem] mt-10 w-1/2'>
          Irwin
          Borjas
        </div>
        <div className='copyright flex flex-col md:flex-row justify-between mt-10 gap-5 text-sm'>
          <div className='designed'>
            <p>Designed & Developed by Irwin Borjas</p>
          </div>
          <div>
            <p>All rights reserved,</p>
            <p>Irwin Borjas ©2025</p>
          </div>
        </div>
      </div>

    </main>
  )
}

export default Footer