import React, { useState, useRef, useEffect } from 'react'
import logo from "./logos/Logo.jpg";
import { Link, useNavigate } from 'react-router-dom';
import ProfileMenu from './ProfileMenu'; // adjust path as needed

const buildFallbackAvatar = (name = "User") => {
  const seed = encodeURIComponent(name || "User");
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=10ac84,2ec4a9&fontFamily=Arial`;
};

const getAvatarUrl = (user) => {
  if (user?.avatar && typeof user.avatar === "string" && user.avatar.trim()) {
    return user.avatar.trim();
  }

  const displayName = user?.full_name || user?.name || "User";
  return buildFallbackAvatar(displayName);
};

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

useEffect(() => {
  const syncAuthState = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");

      try {
        const raw = localStorage.getItem("user");
        setCurrentUser(raw ? JSON.parse(raw) : null);
      } catch {
        setCurrentUser(null);
      }
    };

    syncAuthState();

    const refreshUserFromServer = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) return;

        const data = await response.json();
        const latestUser = data?.user;

        if (!latestUser) return;

        const normalizedUser = {
          ...latestUser,
          full_name: latestUser.full_name || latestUser.name || "User",
          avatar: latestUser.avatar || "",
        };

        localStorage.setItem("user", JSON.stringify(normalizedUser));
        window.dispatchEvent(new Event("user-updated"));
        setCurrentUser(normalizedUser);
      } catch {
        // Keep using cached localStorage data if request fails.
      }
    };

    window.addEventListener("storage", syncAuthState);
    window.addEventListener("user-updated", syncAuthState);

    refreshUserFromServer();

    return () => {
      window.removeEventListener("storage", syncAuthState);
      window.removeEventListener("user-updated", syncAuthState);
    };
  }, []);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowMenu(false);
    window.dispatchEvent(new Event("user-updated"));
    navigate('/');
  };

  const avatarUrl = getAvatarUrl(currentUser);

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
                  onClick={() => navigate('/login')}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="border-2 border-teal-600 text-teal-600 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-teal-50 transition"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="bg-teal-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-teal-700 transition"
                >
                  Sign Up
                </button>
              </>
            ) : (
              /* Profile Icon + Dropdown */
              <div className="relative" ref={menuRef}>
                <img
                  src={avatarUrl}
                  alt="profile"
                  onError={(e) => {
                    e.currentTarget.src = buildFallbackAvatar(currentUser?.full_name || currentUser?.name || "User");
                  }}
                  onClick={() => setShowMenu((prev) => !prev)}
                  className="w-9 h-9 rounded-full cursor-pointer hover:ring-2 hover:ring-teal-500 transition"
                />
                {showMenu && (
                  <ProfileMenu handleLogout={handleLogout} />
                )}
              </div>
            )}
          </div>

        </div>
      </nav>
    </div>
  );
};

export default Navbar;