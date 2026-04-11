import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileMenu = ({ handleLogout }) => {
  const navigate = useNavigate();
  const normalizeRole = (roleValue) =>
    (roleValue || "user").toString().trim().toLowerCase();

  const getStoredUser = () => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const [menuUser, setMenuUser] = useState(getStoredUser);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const fetchLatestUser = async () => {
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

        const normalizedRole = normalizeRole(latestUser.role);
        const normalizedUser = { ...latestUser, role: normalizedRole };

        setMenuUser(normalizedUser);
        localStorage.setItem("user", JSON.stringify(normalizedUser));
        localStorage.setItem("role", normalizedRole);
      } catch {
        // Keep using cached localStorage data if request fails.
      }
    };

    fetchLatestUser();
  }, []);

  const role =
    normalizeRole(menuUser?.role) ||
    normalizeRole(localStorage.getItem("role"));

  const userDisplayName = menuUser?.full_name || menuUser?.name || "User";
  const userEmail = menuUser?.email || "No email available";

  const primaryPath = role === "admin" ? "/admin-dashboard" : "/profile";
  const primaryLabel = role === "admin" ? "Admin Dashboard" : "My Profile";

  const onLogout = () => {
    // 🔥 remove all auth data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');

    // optional: clear everything
    // localStorage.clear();

    handleLogout();

    // refresh app
    window.location.href = "/";
  };

  return (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border z-50">
      {/* User Info */}
      <div className="p-3 border-b">
        <h3 className="font-semibold text-gray-800">{userDisplayName}</h3>
        <p className="text-sm text-gray-500">{userEmail}</p>
      </div>

      {/* Menu Items */}
      <ul className="p-2 text-gray-700">
        <li
          onClick={() => navigate(primaryPath)}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-user"></i> {primaryLabel}
        </li>
        <li
          onClick={() => navigate("/property-listing")}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-home"></i> Post / Manage Properties
        </li>
        <li
          onClick={() => navigate("/favourites")}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-heart"></i> Favorite Properties
        </li>
        <li
          onClick={onLogout}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer text-red-500"
        >
          <i className="fas fa-sign-out-alt"></i> Logout
        </li>
      </ul>
    </div>
  );
};

export default ProfileMenu;