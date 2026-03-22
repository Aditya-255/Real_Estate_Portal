const PropertyInfo = ({ property }) => {
  return (
    <div className="mb-4 font-['Poppins']">

      {/* Pills Row */}
      <div className="flex gap-2 mb-2">
        <span className="inline-flex items-center gap-[5px] text-[11px] font-semibold tracking-[0.06em] uppercase px-[13px] py-[5px] rounded-full bg-[rgba(29,209,161,0.12)] text-[#10ac84]">
          <i className="fas fa-tag"></i> Rent
        </span>
        <span className="inline-flex items-center gap-[5px] text-[11px] font-semibold tracking-[0.06em] uppercase px-[13px] py-[5px] rounded-full bg-[rgba(29,209,161,0.12)] text-[#10ac84]">
          <i className="fas fa-circle"></i> {property.status}
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[1.35rem] font-bold text-[#2d3436] mb-1 leading-snug">
        {property.title}
      </h2>

      {/* Location */}
      <p className="text-[13.5px] text-[#636e72] mb-3 flex items-center gap-[6px]">
        <i className="fas fa-map-marker-alt text-[#1dd1a1]"></i>
        {property.location}
      </p>

      {/* Price */}
      <div className="text-[2rem] font-bold text-[#10ac84] leading-none">
        ₹ {property.price.toLocaleString()}
        <small className="text-[0.9rem] font-normal text-[#636e72]"> / month</small>
      </div>

    </div>
  );
};

export default PropertyInfo;