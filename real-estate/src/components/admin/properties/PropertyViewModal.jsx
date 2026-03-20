import { X, MapPin, User, Tag, IndianRupee, Calendar, Home } from "lucide-react";

const PropertyViewModal = ({ property, onClose }) => {
  if (!property) return null;

  const details = [
    { icon: <User size={15} />, label: "Owner", value: property.owner },
    { icon: <MapPin size={15} />, label: "Location", value: property.location },
    { icon: <Tag size={15} />, label: "Purpose", value: property.purpose },
    { icon: <IndianRupee size={15} />, label: "Price", value: property.price },
    { icon: <Calendar size={15} />, label: "Listed On", value: property.listedOn },
    { icon: <Home size={15} />, label: "Type", value: property.subtitle },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h3 className="text-base font-bold text-gray-800">{property.title}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{property.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Details */}
        <div className="px-6 py-5 space-y-4">
          {details.map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">{d.icon}</div>
              <div>
                <p className="text-xs text-gray-400">{d.label}</p>
                <p className="text-sm font-semibold text-gray-700">{d.value}</p>
              </div>
            </div>
          ))}

          {/* Status */}
          <div className="flex items-center gap-3">
            <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">
              <span className="w-3 h-3 rounded-full inline-block bg-[#10AC84]" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Status</p>
              <p className={`text-sm font-semibold ${
                property.status === "Active" ? "text-[#10AC84]" :
                property.status === "Sold" ? "text-red-500" : "text-gray-500"
              }`}>
                {property.status}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#1DD1A11A] text-[#1DD1A1] border border-[#1DD1A1]/20 text-sm font-semibold px-5 py-2 rounded-xl hover:bg-[#1DD1A1] hover:text-white transition-colors duration-150"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyViewModal;