import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2ec4a9] focus:border-transparent transition";

const PersonalInformation = ({ formData, onChange, errors = {} }) => {
  const getFieldClass = (fieldName, extraClass = "") =>
    `${inputClass} ${extraClass} ${errors[fieldName] ? "border-red-500 focus:ring-red-500" : ""}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-full bg-[#2ec4a9] flex items-center justify-center">
          <FaUser className="text-white text-xs" />
        </span>
        <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
      </div>
      <div className="h-0.5 w-12 bg-[#2ec4a9] mb-1" />
      <p className="text-sm text-gray-400 mb-6">Update your personal details</p>

      {/* Row 1: First Name + Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={onChange}
            placeholder="John"
              className={getFieldClass("firstName")}
          />
            {errors.firstName ? <p className="text-xs text-red-600 mt-1">{errors.firstName}</p> : null}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={onChange}
            placeholder="Smith"
              className={getFieldClass("lastName")}
          />
            {errors.lastName ? <p className="text-xs text-red-600 mt-1">{errors.lastName}</p> : null}
        </div>
      </div>

      {/* Row 2: Email + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="john.smith@email.com"
              className={getFieldClass("email", "pl-9")}
            />
          </div>
          {errors.email ? <p className="text-xs text-red-600 mt-1">{errors.email}</p> : null}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={onChange}
              placeholder="+1 (555) 123-4567"
              className={getFieldClass("phone", "pl-9")}
            />
          </div>
          {errors.phone ? <p className="text-xs text-red-600 mt-1">{errors.phone}</p> : null}
        </div>
      </div>

      {/* Row 3: DOB + Gender */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={onChange}
            className={inputClass}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PersonalInformation;