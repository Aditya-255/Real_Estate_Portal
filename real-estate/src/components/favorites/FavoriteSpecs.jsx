const FavoriteSpecs = ({ property }) => {
  return (
    /* prop-specs */
    <div className="flex gap-[14px] flex-wrap mb-3">

      <span className="flex items-center gap-[5px] text-[12.5px] text-[#636e72] font-medium">
        <i className="fas fa-door-open text-[#10ac84] text-[0.78rem]"></i>
        {property.beds} BHK
      </span>

      <span className="flex items-center gap-[5px] text-[12.5px] text-[#636e72] font-medium">
        <i className="fas fa-bath text-[#10ac84] text-[0.78rem]"></i>
        {property.baths} Bath
      </span>

      <span className="flex items-center gap-[5px] text-[12.5px] text-[#636e72] font-medium">
        <i className="fas fa-vector-square text-[#10ac84] text-[0.78rem]"></i>
        {property.area} sq ft
      </span>

    </div>
  );
};

export default FavoriteSpecs;