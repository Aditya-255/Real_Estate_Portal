import React, { useState } from 'react'
import logo from "./logos/Logo.jpg";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      <nav className="w-full bg-white border-b border-gray-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-2 flex items-center justify-between h-16">

          {/* Logo */}
          <div className='flex items-center gap-1'>
            <img
              src={logo}
              alt="Real Estate Logo"
              className="w-13 h-9 object-contain"
            />
            <span
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              className="text-3xl font-semibold text-gray-900 whitespace-nowrap px-2"
            >
              Real Estate
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            <ul className="flex items-center gap-7 text-gray-500 font-medium">
              <li><Link to="/" className="hover:text-teal-600">Home</Link></li>
              <li><Link to="/top_offers" className="hover:text-teal-600">Top Offers</Link></li>
              <li><Link to="/explore" className="hover:text-teal-600">Explore</Link></li>
              <li><Link to="/about_us" className="hover:text-teal-600">About Us</Link></li>
              <li><Link to="/contact_us" className="hover:text-teal-600">Contact Us</Link></li>
            </ul>


           {/* Right Side Buttons */}
          
            {!isLoggedIn ? (
              <>
                <button className="border-2 border-teal-600 text-teal-600 px-3 py-1.5 text-shadow-md rounded-md hover:bg-teal-50 transition">
                  Login
                </button>
                <button className="bg-teal-600 text-white px-3 py-1.5 text-shadow-md rounded-md hover:bg-teal-700 transition">
                  Sign Up
                </button>
              </>
            ) : (
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-8 h-8 rounded-full"
              />
            )}
          </div>

        </div>
      </nav>
    </div>
  )
}

export default Navbar