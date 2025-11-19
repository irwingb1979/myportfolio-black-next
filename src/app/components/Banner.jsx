import React from 'react'

const Banner = () => {
  return (
    <main className="container mx-auto px-5 py-9">
      <div className='content bg-black text-white flex flex-col md:flex-row items-center p-5 rounded-2xl gap-10 '>
        <div className='image-banner w-2/3 md:w-1/2'>
          <img src="/images/banner-me.jpg" alt="Banner Developer" className='rounded-xl'/>
        </div>
        <div className='text-banner w-3/4 md:w-1/2 flex flex-col gap-5 text-lg'>
          <p>
             Throughout my career, I have honed my skills in HTML, CSS, and JavaScript to bring concepts to life on the web. I possess a deep understanding of the latest design trends, usability principles, and responsive design techniques, ensuring optimal user experiences across various devices.
          </p>
          </div>
      </div>
    </main>
  )
}

export default Banner