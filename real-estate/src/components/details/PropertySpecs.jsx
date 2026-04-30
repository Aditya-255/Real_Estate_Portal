import { BedDouble, Bath, Maximize2, CalendarDays } from "lucide-react";

const specs = [
  { icon: BedDouble, label: "Bedrooms", key: "bedrooms", fallback: "2 BHK" },
  { icon: Bath,      label: "Bathrooms", key: "bathrooms", fallback: "2" },
  { icon: Maximize2, label: "Area",      key: "area_size",      fallback: "1100 sq ft" },
  { icon: CalendarDays, label: "Property Age", key: "property_age", fallback: "5 Years" },
];

const PropertySpecs = ({ property }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {specs.map(({ icon: Icon, label, key, fallback }) => (
        <div
          key={key}
          className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: "rgba(16,172,132,0.10)" }}
          >
            <Icon size={18} style={{ color: "#10AC84" }} />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 font-[Poppins]">{label}</p>
            <p className="text-sm font-semibold text-gray-800 font-[Poppins]">
              {property?.[key] ?? fallback}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropertySpecs;