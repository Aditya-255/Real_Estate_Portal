import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileMenu = ({ handleLogout }) => {
  const navigate = useNavigate();

  return (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border z-50">

      {/* User Info */}
      <div className="p-3 border-b">
        <h3 className="font-semibold text-gray-800">Rahul Sharma</h3>
        <p className="text-sm text-gray-500">rahul.sharma@gmail.com</p>
      </div>

      {/* Menu Items */}
      <ul className="p-2 text-gray-700">

        <li
          onClick={() => navigate("/profile")}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-user"></i> My Profile
        </li>

        <li
          onClick={() => navigate("/list-property")}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-home"></i> Post / Manage Properties
        </li>

        <li
          onClick={() => navigate("/favorite")}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
        >
          <i className="fas fa-heart"></i> Favorite Properties
        </li>

        <li
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer text-red-500"
        >
          <i className="fas fa-sign-out-alt"></i> Logout
        </li>

      </ul>
    </div>
  );
};

export default ProfileMenu;