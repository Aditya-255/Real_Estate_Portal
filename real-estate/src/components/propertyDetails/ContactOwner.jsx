const ContactOwner = ({ owner }) => {
  return (
    <div className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] lg:sticky lg:top-6 font-['Poppins']">

      {/* Section Title */}
      <div className="text-[0.95rem] font-semibold mb-4 flex items-center gap-2">
        <i className="fas fa-user-circle text-[#1dd1a1]"></i>
        Contact Owner
      </div>

      {/* Owner Box */}
      <div className="flex items-center gap-[14px] bg-[rgba(29,209,161,0.05)] rounded-[12px] border border-[rgba(29,209,161,0.15)] p-[14px] mb-5">
        <img
          src={owner.avatar}
          alt={owner.name}
          className="w-14 h-14 rounded-full object-cover border-[3px] border-[rgba(29,209,161,0.3)] flex-shrink-0"
        />
        <div>
          <div className="font-semibold text-[15px] mb-[3px]">{owner.name}</div>
          <div className="text-[13px] text-[#636e72] flex items-center gap-[6px] mb-[2px]">
            <i className="fas fa-envelope text-[#1dd1a1] text-[12px]"></i>
            {owner.email}
          </div>
          <div className="text-[13px] text-[#636e72] flex items-center gap-[6px]">
            <i className="fas fa-phone text-[#1dd1a1] text-[12px]"></i>
            {owner.phone}
          </div>
        </div>
      </div>

      {/* Message Label */}
      <label className="block text-[13px] font-medium mb-[6px]">
        <i className="fas fa-comment-dots mr-1"></i> Your Message
      </label>

      {/* Textarea */}
      <textarea
        className="w-full rounded-[10px] border-[1.5px] border-[#e9ecef] bg-[#f8f9fa] font-['Poppins'] text-[13.5px] px-3 py-2 mb-4 resize-none outline-none transition-all duration-200 focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] focus:bg-white"
        rows={4}
        placeholder="Write your message here..."
      />

      {/* Send Button */}
      <button
        className="w-full rounded-[10px] border-none text-white font-semibold text-[14px] font-['Poppins'] py-3 px-4 flex items-center justify-content-center justify-center gap-2 cursor-pointer transition-[opacity,transform] duration-200 hover:opacity-90 hover:-translate-y-px"
        style={{ background: "linear-gradient(135deg, #1dd1a1 0%, #10ac84 100%)" }}
      >
        <i className="fas fa-paper-plane"></i> Send Message
      </button>

    </div>
  );
};

export default ContactOwner;