import { useState } from "react";
import { FaUser } from "react-icons/fa";

const ProfileHeader = ({ avatar }) => {
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center gap-3">
      <label className="cursor-pointer group relative">
        <div className="w-24 h-24 rounded-full bg-[#2ec4a9] flex items-center justify-center overflow-hidden">
          {preview || avatar ? (
            <img src={preview || avatar} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <FaUser className="text-white text-4xl" />
          )}
          <div className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white text-xs font-semibold">Change</span>
          </div>
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
      </label>
      <div className="text-center">
        <p className="font-semibold text-gray-800 text-base">Profile Picture</p>
        <p className="text-gray-400 text-sm">Click to upload a new photo</p>
      </div>
    </div>
  );
};

export default ProfileHeader;