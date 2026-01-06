import React from 'react'
import MainAboutSec from './company/MainAboutSec'
import LogoCompany from './company/LogoCompany'
import TabComponent from './company/TabComponent'
import Team from './company/Team'
import CultureCareers from './company/CultureCareers'
import Contact from './company/Contact'
export default function Aboutus() {
  return (
    <div>
      <MainAboutSec/>
      <LogoCompany/>
      <TabComponent/>
      <Team/>
      <CultureCareers/>
      <Contact/>
    </div>
  )
}
