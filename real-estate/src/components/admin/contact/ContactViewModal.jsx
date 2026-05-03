import { X, Mail, Phone, Calendar, User, MessageSquare, BookOpen } from "lucide-react";

const formatListedOn = (rawDate) => {
  if (!rawDate) return "-";
  return new Date(rawDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ContactViewModal = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-auto max-h-[90vh] flex flex-col"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#10AC841A] border border-[#10AC84]/20 flex items-center justify-center">
              <span className="text-lg font-bold text-[#10AC84]">{message.first_name?.charAt(0) || "U"}</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-800">{message.first_name} {message.last_name}</h3>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#10AC841A] text-[#10AC84]">
                <User size={9} /> Contact Submission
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

        {/* Details - Scrollable */}
        <div className="px-6 py-5 space-y-4 overflow-y-auto">
          {[
            { icon: <Mail size={15} />, label: "Email", value: message.email },
            { icon: <Phone size={15} />, label: "Phone", value: message.phone || "Not provided" },
            { icon: <Calendar size={15} />, label: "Submitted On", value: formatListedOn(message.created_at) },
            { icon: <BookOpen size={15} />, label: "Subject", value: message.subject },
          ].map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">{d.icon}</div>
              <div>
                <p className="text-xs text-gray-400">{d.label}</p>
                <p className="text-sm font-semibold text-gray-700">{d.value}</p>
              </div>
            </div>
          ))}

          {/* Full Message breakdown */}
          <div className="flex items-start gap-3 mt-4">
            <div className="bg-[#10AC841A] p-2 rounded-lg text-[#10AC84]">
              <MessageSquare size={15} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-2">Message Content</p>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {message.message}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end flex-shrink-0">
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

export default ContactViewModal;
