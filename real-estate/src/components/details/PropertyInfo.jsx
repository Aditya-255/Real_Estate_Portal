import { MapPin } from "lucide-react";

const PropertyInfo = ({ property }) => {
  const title = property?.title || "Property";
  const price = property?.price || 0;
  const location = property?.locality || property?.city || "Location not specified";
  const purpose = property?.purpose || "sale";
  const availability = property?.availability || "Active";

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Badges */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="text-xs font-semibold font-[Poppins] px-3 py-1 rounded-full capitalize"
          style={{
            backgroundColor: "rgba(16,172,132,0.12)",
            color: "#10AC84",
          }}
        >
          {purpose === "rent" ? "Rent" : "Sale"}
        </span>
        <span
          className="text-xs font-semibold font-[Poppins] px-3 py-1 rounded-full capitalize"
          style={{
            backgroundColor: "rgba(16,172,132,0.12)",
            color: "#10AC84",
          }}
        >
          {availability}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-xl font-bold font-[Poppins] text-gray-900 mb-2 leading-snug">
        {title}
      </h1>

      {/* Location */}
      <div className="flex items-center gap-1.5 mb-3">
        <MapPin size={15} className="text-[#10AC84] shrink-0" />
        <span className="text-sm text-gray-500 font-[Poppins]">{location}</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold font-[Poppins]" style={{ color: "#10AC84" }}>
          ₹ {Number(price).toLocaleString("en-IN")}
        </span>
        {purpose === "rent" && (
          <span className="text-sm text-gray-400 font-[Poppins]">/ month</span>
        )}
      </div>
    </div>
  );
};

export default PropertyInfo;