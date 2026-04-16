import { MapPin } from "lucide-react";

// Uses OpenStreetMap embed — no API key required
const PropertyLocation = ({ location = "Navrangpura, Ahmedabad" }) => {
  const encoded = encodeURIComponent(location);
  const mapSrc = `https://maps.google.com/maps?q=${encoded}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "rgba(16,172,132,0.12)" }}
        >
          <MapPin size={14} style={{ color: "#10AC84" }} />
        </div>
        <h2 className="text-sm font-bold text-gray-800 font-[Poppins]">Location</h2>
      </div>

      {/* Map */}
      <div className="rounded-xl overflow-hidden border border-gray-100" style={{ height: "220px" }}>
        <iframe
          title="Property Location"
          src={mapSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default PropertyLocation;