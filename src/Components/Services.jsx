'use client'

import { Link } from 'react-router-dom'
import Header from './Platform/HeaderSec'
import FeatuerSecplatform from './Platform/FeatuerSecplatform'
import GetDemo1 from './Platform/GetDemo1'


export default function Services() {
  return (
    <div className="bg-white">
        <Header/>
        <FeatuerSecplatform/>
        <GetDemo1/>
    </div>
  )
}