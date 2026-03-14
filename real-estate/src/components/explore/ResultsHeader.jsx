const ResultsHeader = ({ count, sortValue, onSortChange }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <p className="text-sm font-[Poppins] text-gray-600">
        <span className="font-semibold" style={{ color: "#10AC84" }}>
          {count.toLocaleString("en-IN")}
        </span>{" "}
        results found
      </p>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 font-[Poppins]">Sort by</span>
        <select
          value={sortValue}
          onChange={(e) => onSortChange && onSortChange(e.target.value)}
          className="outline-none text-sm text-gray-700 font-[Poppins] bg-transparent cursor-pointer border border-gray-200 rounded-lg px-3 py-1.5"
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          {/* <option value="newest">Newest First</option> */}
          <option value="for-rent">For Rent</option>
          <option value="for-sale">For Sell</option>
        </select>
      </div>
    </div>
  );
};

export default ResultsHeader;