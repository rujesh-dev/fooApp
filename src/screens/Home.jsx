import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'
import Carousel from '../components/Carousel'

export default function Home() {
  return (
    <>
      <div style={{position:'sticky', top:'0', zIndex:'11'}}><Navbar /></div>
      <div> <Carousel /> </div>
      <div className='m-3'>
        <Card />
        <Card />
        <Card />
        <Card />



      </div>
      <div><Footer /></div>
    </>

  )
}
