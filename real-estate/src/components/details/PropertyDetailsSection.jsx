import { Info, Home, Sofa, Compass, Clock, Tag } from "lucide-react";

const defaultTags = [
  { icon: Home,    label: "Flat" },
  { icon: Sofa,    label: "Semi-Furnished" },
  { icon: Compass, label: "East Facing" },
  { icon: Clock,   label: "Immediate" },
  { icon: Tag,     label: "Negotiable" },
];

const PropertyDetailsSection = ({ tags }) => {
  const displayTags = tags || defaultTags;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "rgba(16,172,132,0.12)" }}
        >
          <Info size={14} style={{ color: "#10AC84" }} />
        </div>
        <h2 className="text-sm font-bold text-gray-800 font-[Poppins]">Property Details</h2>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {displayTags.map((tag, i) => {
          const Icon = tag.icon;
          return (
            <span
              key={i}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium font-[Poppins] border"
              style={{
                borderColor: "rgba(16,172,132,0.25)",
                color: "#374151",
                backgroundColor: "#f9fafb",
              }}
            >
              {Icon && <Icon size={13} style={{ color: "#10AC84" }} />}
              {tag.label}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default PropertyDetailsSection;