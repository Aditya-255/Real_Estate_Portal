import React, { useState, useEffect } from 'react';
import logo from "./logos/Logo.jpg";
import { Link, useNavigate } from 'react-router-dom';
import ProfileMenu from './ProfileMenu';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  // ✅ Check login status
  useEffect(() => {
    const checkLogin = () => {
      const status = localStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };

    checkLogin();

    // 🔥 Listen for login changes
    window.addEventListener("loginStatusChanged", checkLogin);

    return () => {
      window.removeEventListener("loginStatusChanged", checkLogin);
    };
  }, []);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/login");
  };

  useEffect(() => {
      const handleClickOutside = (event) => {
        if (!event.target.closest(".profile-menu")) {
          setShowMenu(false);
        }
      };

      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }, []);

  return (
    <nav className="w-full bg-white border-b border-gray-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-2 flex items-center justify-between h-16">

        {/* Logo */}
        <div className='flex items-center gap-1'>
          <img src={logo} alt="logo" className="w-13 h-9 object-contain" />
          <span className="text-3xl font-semibold text-gray-900 px-2">
            Real Estate
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-7 text-gray-500 font-medium">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/top_offers">Top Offers</Link></li>
            <li><Link to="/explore">Explore</Link></li>
            <li><Link to="/about_us">About Us</Link></li>
            <li><Link to="/contact_us">Contact Us</Link></li>
          </ul>

          {/* Right Side */}
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="border-2 border-teal-600 text-teal-600 px-3 py-1.5 rounded-md"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="bg-teal-600 text-white px-3 py-1.5 rounded-md"
              >
                Sign Up
              </button>
            </>
          ) : (
           <div className="relative profile-menu">
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-8 h-8 rounded-full cursor-pointer"
                onClick={() => setShowMenu(!showMenu)}
              />

              {showMenu && <ProfileMenu handleLogout={handleLogout} />}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;