const LocationSection = ({ register }) => {
  return (
    <div
      className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-5"
      style={{ animation: "fadeUp 0.5s ease 0.16s both" }}
    >
      <div className="font-['Poppins'] text-[0.95rem] font-semibold mb-[18px] flex items-center gap-2 text-[#2d3436]">
        <i className="fas fa-map-marker-alt text-[#1dd1a1]"></i> Location
      </div>

      {/* City + Locality */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">City</label>
          <input
            type="text"
            className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
            placeholder="e.g. Ahmedabad"
            {...register("city")}
          />
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Locality</label>
          <input
            type="text"
            className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
            placeholder="e.g. Navrangpura"
            {...register("locality")}
          />
        </div>
      </div>

      {/* Map URL */}
      <div className="mb-0">
        <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Google Maps Embed URL</label>
        <input
          type="url"
          className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
          placeholder="Paste the src URL from Google Maps embed code"
          {...register("mapUrl")}
        />
        <div className="font-['Poppins'] text-[12px] text-[#636e72] mt-[5px]">
          <i className="fas fa-info-circle me-1"></i>
          Go to Google Maps → Share → Embed a map → Copy the src URL
        </div>
      </div>
    </div>
  );
};

export default LocationSection;