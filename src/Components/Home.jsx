import React from 'react'
import NavBar from './NavBar'
import Hero from './Hero'
import Testimonials from './Testimonials'
import Blog from './Blog'

import FeatureSection from './FeatureSection'
import Who from './who'
import Contact from './company/Contact'

export default function Home() {
  return (
    <div>
      <NavBar/>
      <Hero/>
      <FeatureSection/>
      <Testimonials/>
      <Blog/>
      <Who/>
      <Contact/>

    </div>
  )
}
