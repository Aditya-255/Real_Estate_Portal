import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import TopOffers from '../Pages/Top_Offers'
import ExplorePage from '../Pages/explorePage'
import About_Us from '../Pages/About_Us'
import ContactPage from '../Pages/contactPage'
import EditProfile from '../Pages/Editprofile'
import Profile from '../Pages/Profile'


const Approutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/top_offers' element={<TopOffers/>}/>
      <Route path='/explore' element={<ExplorePage/>}/>
      <Route path='/about_us' element={<About_Us/>}/>
      <Route path='/contact_us' element={<ContactPage/>}/>


      {/* profile */}
      <Route path="/profile" element={<Profile />} /> 
      <Route path="/edit-profile" element={<EditProfile/>} />
    </Routes>
  )
}

export default Approutes
