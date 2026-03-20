import { Search, SlidersHorizontal } from "lucide-react";

const PropertyFilters = ({ search, onSearch, filter, onFilter }) => {
  const filters = ["All", "Active", "Sold", "Hidden"];

  return (
    <div
      className="flex flex-col justify-between sm:flex-row items-start sm:items-center gap-3 mb-5"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search properties..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#10AC84] focus:ring-1 focus:ring-[#10AC84] bg-white transition-colors"
        />
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-4 bg-gray-100 p-1 rounded-xl">
        <SlidersHorizontal size={14} className="text-gray-400 ml-2 mr-1" />
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilter(f)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg${
              filter === f
                ? "bg-white text-[#10AC84] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PropertyFilters;