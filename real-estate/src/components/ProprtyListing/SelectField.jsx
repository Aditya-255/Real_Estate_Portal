
export default function SelectField({ label, options }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-gray-600" style={{ fontFamily: "Poppins, sans-serif" }}>{label}</label>}
      <select
        className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-500 outline-none focus:border-[#10AC84] transition-colors appearance-none bg-white"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt === options[0] ? "" : opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}