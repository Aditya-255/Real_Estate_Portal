// components/PrimaryButton.jsx

export default function PrimaryButton({ label, onClick, type = "button", disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-3 rounded-lg text-white font-semibold text-sm font-[Poppins] transition-opacity ${
        disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
      }`}
      style={{ backgroundColor: "#10AC84" }}
    >
      {label}
    </button>
  );
}