import { X, Phone, MapPin, Calendar, Building2, Shield, User, Mail } from "lucide-react";

const UserViewModal = ({ user, onClose }) => {
  if (!user) return null;

  const totalProperties = user.propertiesForSale + user.propertiesForRent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#10AC841A] border border-[#10AC84]/20 flex items-center justify-center">
              <span className="text-lg font-bold text-[#10AC84]">{user.name.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-800">{user.name}</h3>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                user.role === "admin"
                  ? "bg-[#10AC841A] text-[#10AC84]"
                  : "bg-gray-100 text-gray-500"
              }`}>
                {user.role === "admin" ? <Shield size={9} /> : <User size={9} />}
                {user.role === "admin" ? "Admin" : "User"}
              </span>
            </div>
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
          {[
            { icon: <Mail size={15} />, label: "Email", value: user.email },
            { icon: <Phone size={15} />, label: "Phone", value: user.phone },
            { icon: <MapPin size={15} />, label: "City", value: user.city },
            { icon: <Calendar size={15} />, label: "Registered", value: user.registered },
          ].map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">{d.icon}</div>
              <div>
                <p className="text-xs text-gray-400">{d.label}</p>
                <p className="text-sm font-semibold text-gray-700">{d.value}</p>
              </div>
            </div>
          ))}

          {/* Properties breakdown */}
          <div className="flex items-start gap-3">
            <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">
              <Building2 size={15} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-2">Properties ({totalProperties} total)</p>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-[#10AC841A] text-[#10AC84] border border-[#10AC84]/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10AC84]" />
                  {user.propertiesForSale} For Sale
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-[#F39C121A] text-[#F39C12] border border-[#F39C12]/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F39C12]" />
                  {user.propertiesForRent} For Rent
                </span>
              </div>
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

export default UserViewModal;