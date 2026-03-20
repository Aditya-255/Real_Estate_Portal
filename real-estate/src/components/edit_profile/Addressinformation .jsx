import { FaMapMarkerAlt } from "react-icons/fa";

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2ec4a9] focus:border-transparent transition";

const AddressInformation = ({ formData, onChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-full bg-[#2ec4a9] flex items-center justify-center">
          <FaMapMarkerAlt className="text-white text-xs" />
        </span>
        <h2 className="text-xl font-bold text-gray-800">Address Information</h2>
      </div>
      <div className="h-0.5 w-12 bg-[#2ec4a9] mb-1" />
      <p className="text-sm text-gray-400 mb-6">Update your location details</p>

      {/* Street Address */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Street Address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="street"
          value={formData.street}
          onChange={onChange}
          placeholder="123 Main Street, Apt 4B"
          className={inputClass}
        />
      </div>

      {/* City + State */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={onChange}
            placeholder="New York"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            State/Province <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={onChange}
            placeholder="NY"
            className={inputClass}
          />
        </div>
      </div>

      {/* Zip + Country */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Zip/Postal Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="zip"
            value={formData.zip}
            onChange={onChange}
            placeholder="10001"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country <span className="text-red-500">*</span>
          </label>
          <select
            name="country"
            value={formData.country}
            onChange={onChange}
            className={inputClass}
          >
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="India">India</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AddressInformation;