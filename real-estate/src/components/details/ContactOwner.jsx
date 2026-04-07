import { useState } from "react";
import { MessageCircle, Mail, Phone, Send } from "lucide-react";

const DEFAULT_OWNER = {
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  phone: "+91 98765 43210",
  avatar: "https://i.pravatar.cc/80?img=12",
};

const ContactOwner = ({ owner }) => {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const o = owner || DEFAULT_OWNER;

  const handleSend = () => {
    if (!message.trim()) {
      setError("Message is required.");
      return;
    }

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    setError("");
    setSent(true);
    setMessage("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "rgba(16,172,132,0.12)" }}
        >
          <MessageCircle size={14} style={{ color: "#10AC84" }} />
        </div>
        <h2 className="text-sm font-bold text-gray-800 font-[Poppins]">Contact Owner</h2>
      </div>

      {/* Owner card */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 mb-4">
        <img
          src={o.avatar}
          alt={o.name}
          className="w-12 h-12 rounded-full object-cover border-2"
          style={{ borderColor: "rgba(16,172,132,0.3)" }}
        />
        <div>
          <p className="text-sm font-semibold text-gray-800 font-[Poppins]">{o.name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Mail size={11} className="text-gray-400" />
            <span className="text-xs text-gray-400 font-[Poppins]">{o.email}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Phone size={11} className="text-gray-400" />
            <span className="text-xs text-gray-400 font-[Poppins]">{o.phone}</span>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-600 font-[Poppins] mb-1.5">
          Your Message
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) {
              setError("");
            }
          }}
          placeholder="Write your message here..."
          className={`w-full text-sm text-gray-700 font-[Poppins] border rounded-xl px-3 py-2.5 resize-none outline-none transition-colors duration-200 placeholder:text-gray-300 ${
            error ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#10AC84]"
          }`}
        />
        {error ? <p className="text-xs text-red-600 mt-1">{error}</p> : null}
      </div>

      {/* Send button */}
      <button
        onClick={handleSend}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold font-[Poppins] text-white transition-all duration-200 hover:opacity-90 active:scale-95"
        style={{ backgroundColor: "#10AC84" }}
      >
        <Send size={15} />
        {sent ? "Message Sent!" : "Send Message"}
      </button>
    </div>
  );
};

export default ContactOwner;