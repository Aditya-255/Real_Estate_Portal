import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import TopOffers from '../Pages/Top_Offers'
import ExplorePage from '../Pages/explorePage'
import About_Us from '../Pages/About_Us'
import ContactPage from '../Pages/contactPage'
import EditProfile from '../Pages/Editprofile'
import Profile from '../Pages/Profile'
import Favorites from '../Pages/Favorites'
import ForgotPassword from '../Pages/ForgotPassword'
import Signup from '../Pages/Signup'
import Login from '../Pages/Login'
import ListProperty from '../Pages/ListProperty'
import PropertyDetails from '../Pages/PropertyDetails'
import AdminDashboard from '../Pages/admin/AdminDashboard'
import PropertiesPage from '../Pages/admin/PropertiesPage'
import UsersPage from '../Pages/admin/UserPage'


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
      <Route path='/favorite' element={<Favorites/>} />

      {/* Property-Details */}
      <Route path='/property-details' element={<PropertyDetails/>}></Route>

      {/* list-Property */}
      <Route path='/list-property' element={<ListProperty/>}></Route>
      
      {/* login,signup,forgot password */}
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/forgot-password' element={<ForgotPassword/>} />
      

      {/* profile */}
      <Route path="/profile" element={<Profile />} /> 
      <Route path="/edit-profile" element={<EditProfile/>} />


      {/* adimn */}
      <Route path='admin-dashboard' element={<AdminDashboard/>}></Route>
      <Route path='property-page' element={<PropertiesPage/>}></Route>
      <Route path='user-page' element={<UsersPage/>}></Route>
    </Routes>
  )
}

export default Approutes
