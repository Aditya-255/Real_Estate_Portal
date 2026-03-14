import React, { useState } from 'react'
import logo from "./logos/Logo.jpg";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Real Estate Logo"
              className="w-10 h-10 object-contain"
            />
            <span
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: '1.4rem' }}
              className="text-gray-900 whitespace-nowrap"
            >
              Real Estate
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <ul
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="flex items-center gap-7 text-gray-500 font-medium text-sm"
            >
              <li><Link to="/" className="hover:text-teal-600">Home</Link></li>
              <li><Link to="/top_offers" className="hover:text-teal-600">Top Offers</Link></li>
              <li><Link to="/explore" className="hover:text-teal-600">Explore</Link></li>
              <li><Link to="/about_us" className="hover:text-teal-600">About Us</Link></li>
              <li><Link to="/contact_us" className="hover:text-teal-600">Contact Us</Link></li>
            </ul>

            {!isLoggedIn ? (
              <>
                <button
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="border-2 border-teal-600 text-teal-600 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-teal-50 transition"
                >
                  Login
                </button>
                <button
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="bg-teal-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-teal-700 transition"
                >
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
  );
};

export default Navbar