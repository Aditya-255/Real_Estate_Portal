function InputField({ icon, type, placeholder, register, error }) {
  return (
    <div>
      <div className="relative flex items-center">
        <i className={`fas ${icon} absolute left-3.5 text-[#636e72] text-base z-10`}></i>
        <input
          type={type}
          className={`w-full py-3 pl-[42px] pr-3.5 border-[1.5px] rounded-[10px] font-[Poppins] text-[13.5px] text-[#2d3436] bg-[#f8f9fa] transition-all duration-200 placeholder:text-[#aaa] focus:outline-none focus:bg-white focus:border-[#1dd1a1] focus:shadow-[0_0_0_3px_rgba(29,209,161,0.15)] ${
            error ? "border-[#dc3545]" : "border-[#e9ecef]"
          }`}
          placeholder={placeholder}
          {...register}
        />
      </div>
      {error && (
        <small className="text-[#dc3545] text-[12px] mt-1 block">
          {error.message}
        </small>
      )}
    </div>
  );
}

export default InputField;