export default function InputField({ icon, type = "text", placeholder }) {
  return (
    <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 bg-white focus-within:border-[#10AC84] transition-colors">
      <span className="text-gray-400 text-sm">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 font-[Poppins] bg-transparent"
      />
    </div>
  );
}