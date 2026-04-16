export default function InputField({ label, placeholder, type = "text", hint }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-gray-600" style={{ fontFamily: "Poppins, sans-serif" }}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#10AC84] transition-colors"
        style={{ fontFamily: "Poppins, sans-serif" }}
      />
      {hint && <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: "Poppins, sans-serif" }}>ℹ {hint}</p>}
    </div>
  );
}
