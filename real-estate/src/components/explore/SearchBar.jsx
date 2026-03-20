import { useState } from "react";
import { MapPin, Search } from "lucide-react";

const SearchBar = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    location: "",
    propertyType: "",
    bedrooms: "",
    price: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    onSearch && onSearch(filters);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col md:flex-row items-center gap-3">
      {/* Location */}
      <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 flex-1 w-full">
        <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
        <input
          type="text"
          name="location"
          placeholder="Search by location"
          value={filters.location}
          onChange={handleChange}
          className="outline-none text-sm text-gray-600 w-full font-[Poppins] placeholder-gray-400"
        />
      </div>

      {/* Property Type */}
      <div className="border border-gray-200 rounded-lg px-3 py-2 w-full md:w-44">
        <select
          name="propertyType"
          value={filters.propertyType}
          onChange={handleChange}
          className="w-full outline-none text-sm text-gray-600 font-[Poppins] bg-transparent cursor-pointer"
        >
          <option value="">Property Type</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="villa">Villa</option>
          <option value="condo">Condo</option>
        </select>
      </div>

      {/* Bedrooms */}
      <div className="border border-gray-200 rounded-lg px-3 py-2 w-full md:w-40">
        <select
          name="bedrooms"
          value={filters.bedrooms}
          onChange={handleChange}
          className="w-full outline-none text-sm text-gray-600 font-[Poppins] bg-transparent cursor-pointer"
        >
          <option value="">Bedrooms</option>
          <option value="1">1 Bedroom</option>
          <option value="2">2 Bedrooms</option>
          <option value="3">3 Bedrooms</option>
          <option value="4">4 Bedrooms</option>
          <option value="5">5+ Bedrooms</option>
        </select>
      </div>

      {/* Price */}
      <div className="border border-gray-200 rounded-lg px-3 py-2 w-full md:w-44">
        <select
          name="price"
          value={filters.price}
          onChange={handleChange}
          className="w-full outline-none text-sm text-gray-600 font-[Poppins] bg-transparent cursor-pointer"
        >
          <option value="">Select Price</option>
          <option value="0-2000000">Under ₹20,00,000</option>
          <option value="2000000-4000000">₹20L – ₹40L</option>
          <option value="4000000-6000000">₹40L – ₹60L</option>
          <option value="6000000+">Above ₹60L</option>
        </select>
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-white text-sm font-semibold font-[Poppins] transition-all duration-200 hover:opacity-90 active:scale-95 shrink-0 w-full md:w-auto justify-center"
        style={{ backgroundColor: "#1DD1A1" }}
      >
        <Search className="w-4 h-4" />
        Search
      </button>
    </div>
  );
};

export default SearchBar;