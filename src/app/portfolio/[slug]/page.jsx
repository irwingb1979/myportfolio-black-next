import React from 'react'

const page = ({params}) => {
  return (
    <main className="container mx-auto overflow-hidden px-5">
      <h1>Portfolio Item Page: </h1>
      <p>{params.slug}</p>
    </main>
  )
}

export default page