const BasicInfo = ({ register }) => {
  return (
    <div
      className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-5"
      style={{ animation: "fadeUp 0.5s ease 0.10s both" }}
    >
      {/* scard-title */}
      <div className="font-['Poppins'] text-[0.95rem] font-semibold mb-[18px] flex items-center gap-2 text-[#2d3436]">
        <i className="fas fa-home text-[#1dd1a1]"></i> Basic Information
      </div>

      {/* Property Title */}
      <div className="mb-3">
        <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Property Title</label>
        <input
          type="text"
          className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
          placeholder="e.g. 2 BHK Flat in Navrangpura"
          {...register("title")}
        />
      </div>

      {/* Purpose + Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Purpose</label>
          <select
            className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
            {...register("purpose")}
          >
            <option value="">Select Purpose</option>
            <option value="sale">SALE</option>
            <option value="rent">RENT</option>
          </select>
        </div>
        <div>
          <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Property Type</label>
          <select
            className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
            {...register("type")}
          >
            <option value="">Select Type</option>
            <option>Flat</option>
            <option>House</option>
            <option>Villa</option>
            <option>Plot</option>
          </select>
        </div>
      </div>

      {/* Price */}
      <div className="mb-0">
        <label className="font-['Poppins'] block text-[13px] font-medium text-[#2d3436] mb-[6px]">Price (₹)</label>
        <input
          type="number"
          className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
          placeholder="Enter amount"
          {...register("price")}
        />
        <div className="font-['Poppins'] text-[12px] text-[#636e72] mt-[5px]">
          <i className="fas fa-info-circle me-1"></i>
          For Rent → Monthly amount | For Sale → Total amount
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;