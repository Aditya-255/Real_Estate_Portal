export default function InputField({
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  name,
  error,
  label,
  hint,
}) {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1 font-[Poppins]">{label}</label>}
      <div
        className={`flex items-center gap-3 border rounded-lg px-4 py-3 bg-white transition-colors ${
          error ? "border-red-500 focus-within:border-red-500" : "border-gray-200 focus-within:border-[#10AC84]"
        }`}
      >
        {icon ? <span className="text-gray-400 text-sm">{icon}</span> : null}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 font-[Poppins] bg-transparent"
        />
      </div>
      {hint && !error ? <p className="text-xs text-gray-500 mt-1 font-[Poppins]">{hint}</p> : null}
      {error ? <p className="text-xs text-red-600 mt-1 font-[Poppins]">{error}</p> : null}
    </div>
  );
}