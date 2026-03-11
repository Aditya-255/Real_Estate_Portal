import React,{useState} from 'react'
import logo from "./logos/Logo.jpg";
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      <nav className="w-full bg-white border-b border-gray-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-10  flex items-center justify-between h-16">
            {/* Logo */}
            <div className='flex items-center gap-4 pr-4'>
                <img
                  src={logo}
                  alt="Real Estate Logo"
                  className="w-20 h-10 object-contain"
                />
                <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }} className="text-xs text-gray-900">
                    Real Estate
                  </h1>
            </div>
            {/* Nav Links */}
            <ul className="hidden md:flex items-center gap-8 text-gray-500 font-medium">
                <li>
                  <Link to="/" className="hover:text-teal-600 ">Home</Link>
                </li>

                <li>
                  <Link to="/top_offers" className="hover:text-teal-600 ">Top Offers</Link>
                </li>

                <li>
                  <Link to="/explore" className="hover:text-teal-600">Explore</Link>
                </li>

                <li>  
                  <Link to="/about_us" className="hover:text-teal-600">About Us</Link>
                </li>

                <li>
                 < Link to="/contact_us" className="hover:text-teal-600">Contact Us</Link>
                </li>
              </ul>

              {/* Right Side Buttons */}
        <div className="flex items-center gap-3">
        {
          !isLoggedIn ? (
            <>
            {/* Login Button */}
          <button className="border border-teal-600 text-teal-600 px-4 py-1.5 rounded-md hover:bg-teal-50 transition">
            Login
          </button>
          {/* Signup Button */}
         <button className="bg-teal-600 text-white px-4 py-1.5 rounded-md hover:bg-teal-700 transition">
            Sign Up
          </button>
          </>
          ) : (
             <>
            {/* Profile Image */}           
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-8 h-8 rounded-full"
          />
          </>
          )}
        </div>
        </div>
      </nav>
    </div>  
  )
}

export default Navbar
