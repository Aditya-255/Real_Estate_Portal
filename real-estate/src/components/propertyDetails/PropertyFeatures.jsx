const PropertyFeatures = ({ property }) => {
  return (
    <div className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-4 font-['Poppins']">

      {/* Section Title */}
      <div className="text-[0.95rem] font-semibold mb-4 flex items-center gap-2">
        <i className="fas fa-info-circle text-[#1dd1a1]"></i>
        Property Details
      </div>

      {/* Feature Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-[6px] bg-[rgba(29,209,161,0.08)] border border-[rgba(29,209,161,0.2)] rounded-[8px] px-[14px] py-[7px] text-[13px]">
          <i className="fas fa-building text-[#10ac84] text-[0.85rem]"></i>
          {property.propertyType}
        </span>
        <span className="inline-flex items-center gap-[6px] bg-[rgba(29,209,161,0.08)] border border-[rgba(29,209,161,0.2)] rounded-[8px] px-[14px] py-[7px] text-[13px]">
          <i className="fas fa-couch text-[#10ac84] text-[0.85rem]"></i>
          {property.furnishing}
        </span>
        <span className="inline-flex items-center gap-[6px] bg-[rgba(29,209,161,0.08)] border border-[rgba(29,209,161,0.2)] rounded-[8px] px-[14px] py-[7px] text-[13px]">
          <i className="fas fa-compass text-[#10ac84] text-[0.85rem]"></i>
          {property.facing}
        </span>
        <span className="inline-flex items-center gap-[6px] bg-[rgba(29,209,161,0.08)] border border-[rgba(29,209,161,0.2)] rounded-[8px] px-[14px] py-[7px] text-[13px]">
          <i className="fas fa-calendar-check text-[#10ac84] text-[0.85rem]"></i>
          {property.availability}
        </span>
        <span className="inline-flex items-center gap-[6px] bg-[rgba(29,209,161,0.08)] border border-[rgba(29,209,161,0.2)] rounded-[8px] px-[14px] py-[7px] text-[13px]">
          <i className="fas fa-comments text-[#10ac84] text-[0.85rem]"></i>
          {property.negotiable}
        </span>
      </div>

      <hr className="border-[#f0f0f0] mb-4" />

      {/* Description Title */}
      <div className="text-[0.95rem] font-semibold mb-4 flex items-center gap-2">
        <i className="fas fa-align-left text-[#1dd1a1]"></i>
        Description
      </div>

      <p className="text-[15px] text-[#2d3436] leading-relaxed m-0">
        {property.description}
      </p>

    </div>
  );
};

export default PropertyFeatures;