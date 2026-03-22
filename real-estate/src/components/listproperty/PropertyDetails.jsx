const PropertyDetails = ({ register }) => {
  return (
    <div
      className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-5"
      style={{ animation: "fadeUp 0.5s ease 0.22s both" }}
    >
      <div className="font-['Poppins'] text-[0.95rem] font-semibold mb-[18px] flex items-center gap-2 text-[#2d3436]">
        <i className="fas fa-list-ul text-[#1dd1a1]"></i> Property Details
      </div>

      {/* Bedrooms / Bathrooms / Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Bedrooms</label>
          <input type="number" className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" placeholder="e.g. 2" min="0" {...register("bedrooms")} />
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Bathrooms</label>
          <input type="number" className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" placeholder="e.g. 2" min="0" {...register("bathrooms")} />
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Area Size (sq ft)</label>
          <input type="number" className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" placeholder="e.g. 1100" min="0" {...register("area")} />
        </div>
      </div>

      {/* Property Age / Furnishing / Facing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Property Age (years)</label>
          <input type="number" className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" placeholder="e.g. 5" min="0" {...register("propertyAge")} />
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Furnishing</label>
          <select className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" {...register("furnishing")}>
            <option value="">Select</option>
            <option>Furnished</option>
            <option>Semi-Furnished</option>
            <option>Unfurnished</option>
          </select>
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Facing</label>
          <select className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" {...register("facing")}>
            <option value="">Select</option>
            <option>North</option>
            <option>East</option>
            <option>South</option>
            <option>West</option>
          </select>
        </div>
      </div>

      {/* Availability / Negotiable */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Availability</label>
          <select className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" {...register("availability")}>
            <option value="">Select</option>
            <option>Immediate</option>
            <option>Within 30 Days</option>
          </select>
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Price Negotiable</label>
          <select className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white" {...register("negotiable")}>
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;