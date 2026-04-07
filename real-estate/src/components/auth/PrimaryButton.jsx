// components/PrimaryButton.jsx

export default function PrimaryButton({ label, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full py-3 rounded-lg text-white font-semibold text-sm font-[Poppins] transition-opacity hover:opacity-90"
      style={{ backgroundColor: "#10AC84" }}
    >
      {label}
    </button>
  );
}