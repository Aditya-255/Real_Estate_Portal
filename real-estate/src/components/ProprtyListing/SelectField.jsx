export default function SelectField({ label, options, name, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-gray-600" style={{ fontFamily: "Poppins, sans-serif" }}>{label}</label>}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`border rounded-lg px-4 py-2.5 text-sm outline-none transition-colors appearance-none bg-white ${
          error
            ? "border-red-500 text-gray-500 focus:border-red-500"
            : "border-gray-200 text-gray-500 focus:border-[#10AC84]"
        }`}
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt === options[0] ? "" : opt}>
            {opt}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs text-red-600 mt-1">{error}</p> : null}
    </div>
  );
}