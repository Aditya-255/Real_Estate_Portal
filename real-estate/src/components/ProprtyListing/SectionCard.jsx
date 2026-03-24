export default function SectionCard({ icon, title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="flex items-center gap-2 font-semibold text-gray-800 mb-5 text-base" style={{ fontFamily: "Poppins, sans-serif" }}>
        <span>{icon}</span> {title}
      </h2>
      {children}
    </div>
  );
}