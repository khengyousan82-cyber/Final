import React from 'react'
import Header from './Header'
import Hero from './Hero'
import Run from './Run'
import Banner from './Banner'
import Footer from './Footer'
import BestSeller from './BestSeller'
import Categories from './Categories'

function Home() {
  return (
    <div>

      <Hero/>
      <br />
      <Run/>
      <br />
      <BestSeller/>
      <br />
      <Banner/>
      <br />
      {/* <Categories/>
      <br /> */}
      <Footer/>
    </div>
  )
}

export default Home