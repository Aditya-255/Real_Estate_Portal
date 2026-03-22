const DescriptionSection = ({ register }) => {
  return (
    <div
      className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-5"
      style={{ animation: "fadeUp 0.5s ease 0.28s both" }}
    >
      <div className="font-['Poppins'] text-[0.95rem] font-semibold mb-[18px] flex items-center gap-2 text-[#2d3436]">
        <i className="fas fa-align-left text-[#1dd1a1]"></i> Description
      </div>
      <textarea
        className="font-['Poppins'] w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] text-[13.5px] text-[#2d3436] px-[14px] py-[10px] outline-none resize-none transition-[border-color,box-shadow,background] duration-150 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
        rows="4"
        placeholder="Describe your property — highlights, surroundings, special features..."
        {...register("description")}
      />
    </div>
  );
};

export default DescriptionSection;