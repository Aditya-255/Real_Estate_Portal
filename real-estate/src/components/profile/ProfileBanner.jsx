import { FaUser, FaEnvelope, FaPhone, FaCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ProfileBanner = ({ user }) => {
  const navigate = useNavigate();
  return (
    <div className="relative bg-white">
      {/* Green side panels + center content */}
      <div className="flex items-stretch min-h-[320px]">

        {/* Left green panel */}
        <div className="hidden md:block w-1/5 bg-[#2ec4a9]" />

        {/* Center white content */}
        <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 z-10">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-[#2ec4a9] flex items-center justify-center mb-3 shadow-md">
            {user.avatar ? (
              <img src={user.avatar} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              <FaUser className="text-white text-4xl" />
            )}
          </div>

          {/* Name */}
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-4">{user.name}</h2>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-500 text-sm mb-5">
            <span className="flex items-center gap-1.5">
              <FaEnvelope className="text-[#2ec4a9]" /> {user.email}
            </span>
            <span className="flex items-center gap-1.5">
              <FaPhone className="text-[#2ec4a9]" /> {user.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <FaCalendarAlt className="text-[#2ec4a9]" /> Member since {user.memberSince}
            </span>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mb-6">
            {[
              { value: user.propertiesListed, label: "Properties Listed" },
              { value: user.active, label: "Active" },
              { value: user.sold, label: "Sold" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-[#2ec4a9]">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 flex-wrap justify-center">
            <button
              onClick={() => navigate("/list-property")}
              className="bg-[#2ec4a9] hover:bg-[#26a891] text-white font-semibold px-5 py-2 rounded-full transition text-sm"
            >
              Add Property
            </button>

            <button
              onClick={() => navigate("/edit-profile")}
              className="border-2 border-[#2ec4a9] text-[#2ec4a9] hover:bg-teal-50 font-semibold px-5 py-2 rounded-full transition text-sm"
            >
              Edit Profile
            </button>

            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn");   // ✅ logout logic
                navigate("/login");                      // ✅ redirect
              }}
              className="border-2 border-red-400 text-red-400 hover:bg-red-50 font-semibold px-5 py-2 rounded-full transition text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Right green panel */}
        <div className="hidden md:block w-1/5 bg-[#2ec4a9]" />
      </div>
    </div>
  );
};

export default ProfileBanner;