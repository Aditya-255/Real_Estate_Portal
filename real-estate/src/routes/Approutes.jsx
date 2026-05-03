import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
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
import ContactMessagesPage from '../Pages/admin/ContactMessagesPage'
import Favourite from '../Pages/Favourite'
import PropertyDetailPage from '../Pages/PropertyDetailPage'
import LoginPage from '../Pages/LoginPage'
import SignUpPage from '../Pages/SignUpPage'
import ForgotPasswordPage from '../Pages/ForgotPasswordPage'
import PropertyListingPage from '../Pages/Propertylistingpage'

const normalizeRole = (roleValue) =>
  (roleValue || "").toString().trim().toLowerCase();

const getRoleFromToken = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;

    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const payload = JSON.parse(decodeURIComponent(escape(atob(padded))));

    return normalizeRole(payload?.role);
  } catch (error) {
    return null;
  }
};

const getStoredUserRole = () => {
  try {
    const rawUser = localStorage.getItem("user");
    const parsedUser = rawUser ? JSON.parse(rawUser) : null;
    const roleFromUser = normalizeRole(parsedUser?.role);
    const roleFromStorage = normalizeRole(localStorage.getItem("role"));
    const roleFromToken = getRoleFromToken();

    return roleFromToken || roleFromUser || roleFromStorage || null;
  } catch (error) {
    const roleFromStorage = normalizeRole(localStorage.getItem("role"));
    const roleFromToken = getRoleFromToken();
    return roleFromStorage || roleFromToken || null;
  }
};

const getAuthState = () => {
  const hasToken = Boolean(localStorage.getItem("token"));
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true" || hasToken;
  const role = getStoredUserRole();
  return { isLoggedIn, role };
};

const RoleBasedHome = () => {
  const { isLoggedIn, role } = getAuthState();

  if (isLoggedIn && role === "admin") {
    return <Navigate to='/admin-dashboard' replace />;
  }

  return <Home />;
};

const GuestRoute = ({ children }) => {
  const { isLoggedIn, role } = getAuthState();

  if (!isLoggedIn) {
    return children;
  }

  return <Navigate to={role === "admin" ? '/admin-dashboard' : '/'} replace />;
};

const UserRoute = ({ children }) => {
  const { isLoggedIn, role } = getAuthState();

  if (!isLoggedIn) {
    return <Navigate to='/login' replace />;
  }

  if (role === "admin") {
    return <Navigate to='/admin-dashboard' replace />;
  }

  return children;
};

const AdminRoute = ({ children }) => {
  const { isLoggedIn, role } = getAuthState();

  if (!isLoggedIn) {
    return <Navigate to='/login' replace />;
  }

  if (role !== "admin") {
    return <Navigate to='/' replace />;
  }

  return children;
};



const Approutes = () => {
  return (
    <Routes>

      
      {/* Home Pages */}
      <Route path='/' element={<RoleBasedHome/>}/>
      <Route path='/top_offers' element={<TopOffers/>}/>
      <Route path='/explore' element={<ExplorePage/>}/>
      <Route path='/about_us' element={<About_Us/>}/>
      <Route path='/contact_us' element={<ContactPage/>}/>

      {/* favorite */}
      <Route path='/favourites' element={<UserRoute><Favourite /></UserRoute>} />

      {/* Property-Details */}
      <Route path="/property/:id" element={<UserRoute><PropertyDetailPage /></UserRoute>} />

      <Route path='/login' element={<GuestRoute><LoginPage/></GuestRoute>}/>
      <Route path='/signup' element={<GuestRoute><SignUpPage/></GuestRoute>}/>
      <Route path='/forgot-password' element={<GuestRoute><ForgotPasswordPage/></GuestRoute>}/>

      {/* Propert Listing */}
      <Route path='/property-listing' element={<UserRoute><PropertyListingPage/></UserRoute>}></Route>

      {/* profile */}
      <Route path="/profile" element={<UserRoute><Profile /></UserRoute>} /> 
      <Route path="/edit-profile" element={<UserRoute><EditProfile/></UserRoute>} />

      {/* adimn */}
      <Route path='/admin-dashboard' element={<AdminRoute><AdminDashboard/></AdminRoute>}></Route>
      <Route path='/property-page' element={<AdminRoute><PropertiesPage/></AdminRoute>}></Route>
      <Route path='/user-page' element={<AdminRoute><UsersPage/></AdminRoute>}></Route>
      <Route path='/contact-messages' element={<AdminRoute><ContactMessagesPage/></AdminRoute>}></Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default Approutes
