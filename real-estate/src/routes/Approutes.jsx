import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home_Pages/Home'
import Top_Offers from '../Pages/offers/Top_Offers'
import Explore from '../Pages/explore/Explore'
import About_Us from '../Pages/about/About_Us'
import Contact_Us from '../Pages/contact/Contact_Us'

const Approutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/top_offers' element={<Top_Offers/>}/>
      <Route path='/explore' element={<Explore/>}/>
      <Route path='/about_us' element={<About_Us/>}/>
      <Route path='/contact_us' element={<Contact_Us/>}/>
    </Routes>
  )
}

export default Approutes
