import React,{useState} from 'react'
import logo from "./logos/Logo.jpg";

const Navbar = () => {
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      <nav className="w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
            {/* Logo */}
            <div className='flex items-center gap-2 pr-4'>
                <img
                  src={logo}
                  alt="Real Estate Logo"
                  className="w-10 h-10 object-contain"
                />
                <h1 className='text-xl font-semibold text-gray-800'>
                    Real Estate
                </h1>
            </div>
            {/* Nav Links */}
            <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                <li>
                  <a href="#" className="hover:text-teal-600">Home</a>
                </li>

                <li>
                  <a href="#" className="hover:text-teal-600">Top Offers</a>
                </li>

                <li>
                  <a href="#" className="hover:text-teal-600">Explore</a>
                </li>

                <li>
                  <a href="#" className="hover:text-teal-600">About Us</a>
                </li>

                <li>
                  <a href="#" className="hover:text-teal-600">Contact Us</a>
                </li>
              </ul>

              {/* Right Side Buttons */}
        <div className="flex items-center gap-4 pl-4">
        {
          !isLoggedIn ? (
            <>
            {/* Login Button */}
          <button className="border border-teal-600 text-teal-600 px-4 py-1 rounded-md hover:bg-teal-50">
            Login
          </button>
          {/* Signup Button */}
          <button className="bg-teal-600 text-white px-4 py-1 rounded-md hover:bg-teal-700">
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
