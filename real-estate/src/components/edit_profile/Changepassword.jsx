import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock, FaKey, FaEye, FaEyeSlash } from "react-icons/fa";

const ChangePassword = ({ formData, onChange, errors = {} }) => {
  const navigate = useNavigate();
  const [show, setShow] = useState({
    current: false,
    newPass: false,
    confirm: false,
  });

  const toggleShow = (field) => {
    setShow((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const inputClass =
    "w-full border border-gray-200 rounded-lg pl-10 pr-10 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2ec4a9] focus:border-transparent transition";
  const getFieldClass = (fieldName) =>
    `${inputClass} ${errors[fieldName] ? "border-red-500 focus:ring-red-500" : ""}`;

  const fields = [
    { label: "Current Password", name: "current", placeholder: "Enter current password", Icon: FaKey },
    { label: "New Password", name: "newPass", placeholder: "Enter new password", Icon: FaLock },
    { label: "Confirm New Password", name: "confirm", placeholder: "Confirm new password", Icon: FaLock },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-full bg-[#2ec4a9] flex items-center justify-center">
          <FaLock className="text-white text-xs" />
        </span>
        <h2 className="text-xl font-bold text-gray-800">Change Password</h2>
      </div>
      <div className="h-0.5 w-12 bg-[#2ec4a9] mb-1" />
      <p className="text-sm text-gray-400 mb-6">Leave blank to keep current password</p>

      {fields.map(({ label, name, placeholder, Icon }) => (
        <div key={name} className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <div className="relative">
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type={show[name] ? "text" : "password"}
              name={name}
              value={formData[name]}
              onChange={onChange}
              placeholder={placeholder}
              className={getFieldClass(name)}
            />
            <button
              type="button"
              onClick={() => toggleShow(name)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show[name] ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
            </button>
          </div>
          {errors[name] ? <p className="text-xs text-red-600 mt-1">{errors[name]}</p> : null}
        </div>
      ))}

      <div className="text-right">
        <button 
          onClick={(e) => {
            e.preventDefault();
            navigate("/forgot-password");
          }}
          className="text-sm text-[#2ec4a9] font-medium hover:underline"
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
};

export default ChangePassword;