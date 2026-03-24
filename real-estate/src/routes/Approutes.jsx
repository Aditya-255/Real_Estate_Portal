import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import TopOffers from '../Pages/Top_Offers'
import ExplorePage from '../Pages/explorePage'
import About_Us from '../Pages/About_Us'
import ContactPage from '../Pages/contactPage'
import EditProfile from '../Pages/Editprofile'
import Profile from '../Pages/Profile'
import AdminDashboard from '../Pages/admin/AdminDashboard'
import PropertiesPage from '../Pages/admin/PropertiesPage'
import UsersPage from '../Pages/admin/UserPage'
import Favourite from '../Pages/favourite'
import PropertyDetailPage from '../Pages/PropertyDetailPage'
import LoginPage from '../Pages/LoginPage'
import SignUpPage from '../Pages/SignUpPage'
import ForgotPasswordPage from '../Pages/ForgotPasswordPage'
import PropertyListingPage from '../Pages/Propertylistingpage'



const Approutes = () => {
  return (
    <Routes>

      
      {/* Home Pages */}
      <Route path='/' element={<Home/>}/>
      <Route path='/top_offers' element={<TopOffers/>}/>
      <Route path='/explore' element={<ExplorePage/>}/>
      <Route path='/about_us' element={<About_Us/>}/>
      <Route path='/contact_us' element={<ContactPage/>}/>

      {/* favorite */}
      <Route path='/favourites' element={<Favourite />} />

      {/* Property-Details */}
      <Route path="/property/:id" element={<PropertyDetailPage />} />

      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/signup' element={<SignUpPage/>}/>
      <Route path='/forgot-password' element={<ForgotPasswordPage/>}/>

      {/* Propert Listing */}
      <Route path='/property-listing' element={<PropertyListingPage/>}></Route>

      {/* profile */}
      <Route path="/profile" element={<Profile />} /> 
      <Route path="/edit-profile" element={<EditProfile/>} />

      {/* adimn */}
      <Route path='/admin-dashboard' element={<AdminDashboard/>}></Route>
      <Route path='/property-page' element={<PropertiesPage/>}></Route>
      <Route path='/user-page' element={<UsersPage/>}></Route>
    </Routes>
  )
}

export default Approutes
