const SubmitButton = () => {
  return (
    <button
      className="font-['Poppins'] w-full border-none rounded-[11px] py-[14px] font-semibold text-[15px] text-white flex items-center justify-center gap-[9px] cursor-pointer shadow-[0_6px_20px_rgba(29,209,161,0.35)] transition-[opacity,transform] duration-200 hover:opacity-[0.92] hover:-translate-y-px"
      style={{ background: "linear-gradient(135deg, #1dd1a1 0%, #10ac84 100%)" }}
    >
      <i className="fas fa-paper-plane"></i>
      Submit Property
    </button>
  );
};

export default SubmitButton;