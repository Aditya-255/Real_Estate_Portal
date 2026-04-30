import { useEffect, useState } from "react";
import { MessageCircle, Mail, Phone, Send } from "lucide-react";

const DEFAULT_OWNER = {
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  phone: "+91 98765 43210",
  avatar: "https://i.pravatar.cc/80?img=12",
};

const ContactOwner = ({ owner, property }) => {
  const [message, setMessage] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [loadingUser, setLoadingUser] = useState(true);

  const o = owner || DEFAULT_OWNER;
  const propertyTitle = property?.title || "Property inquiry";
  const propertyLocation = property?.locality || property?.city || "";
  const propertyId = property?.property_id || property?.id || "";

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const cachedUserRaw = localStorage.getItem("user");

        if (cachedUserRaw) {
          const cachedUser = JSON.parse(cachedUserRaw);
          setSenderName(cachedUser?.full_name || cachedUser?.name || "");
          setSenderEmail(cachedUser?.email || "");
          setSenderPhone(cachedUser?.phone || "");
        }

        if (!token) {
          setLoadingUser(false);
          return;
        }

        const response = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          setLoadingUser(false);
          return;
        }

        const data = await response.json();
        const user = data?.user;

        if (user) {
          const normalizedUser = {
            ...user,
            full_name: user.full_name || user.name || "",
            email: user.email || "",
            phone: user.phone || "",
            avatar: user.avatar || "",
          };

          setSenderName(normalizedUser.full_name);
          setSenderEmail(normalizedUser.email);
          setSenderPhone(normalizedUser.phone);
          localStorage.setItem("user", JSON.stringify(normalizedUser));
        }
      } catch (fetchError) {
        console.error("Failed to load logged-in user:", fetchError);
      } finally {
        setLoadingUser(false);
      }
    };

    loadUser();
  }, []);

  const handleSend = async () => {
    if (!message.trim()) {
      setError("Message is required.");
      return;
    }

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    setError("");
    setSuccessMessage("");
    setSending(true);

    try {
      const messagePayload = {
        propertyId,
        ownerEmail: o.email,
        ownerName: o.name,
        propertyTitle,
        propertyLocation,
        message: message.trim(),
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        senderPhone: senderPhone.trim(),
      };

      console.log("📡 Sending email to property owner:", o.email);
      
      const response = await fetch("http://localhost:5000/api/contact/owner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(messagePayload),
      });

      const data = await response.json().catch(() => ({}));
      console.log("📧 Backend response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setMessage("");
      setSent(true);
      setSuccessMessage("✅ Email sent to the property owner!");
      setTimeout(() => setSent(false), 3000);
    } catch (sendError) {
      console.error("❌ Send error:", sendError);
      setError(sendError.message || "Unable to send message.");
    } finally {
      setSending(false);
    }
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

      {/* Logged-in User */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 mb-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white border-2 border-[#10AC84]/20 overflow-hidden">
          {loadingUser ? (
            <span className="text-xs text-gray-400 font-[Poppins]">...</span>
          ) : senderName ? (
            <span className="text-sm font-semibold text-[#10AC84] font-[Poppins]">
              {senderName
                .split(" ")
                .filter(Boolean)
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </span>
          ) : (
            <span className="text-xs text-gray-400 font-[Poppins]">U</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-800 font-[Poppins] truncate">
            {senderName || "Logged-in user"}
          </p>
          <div className="flex items-center gap-1 mt-0.5 min-w-0">
            <Mail size={11} className="text-gray-400 shrink-0" />
            <span className="text-xs text-gray-400 font-[Poppins] truncate">
              {senderEmail || "No email available"}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-0.5 min-w-0">
            <Phone size={11} className="text-gray-400 shrink-0" />
            <span className="text-xs text-gray-400 font-[Poppins] truncate">
              {senderPhone || "No phone available"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 mb-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-500 font-[Poppins]">Sending to</p>
          <p className="text-sm font-semibold text-gray-800 font-[Poppins] truncate">
            {o.name}
          </p>
        </div>
        <div className="text-right min-w-0">
          <p className="text-xs font-semibold text-gray-500 font-[Poppins]">Email</p>
          <p className="text-xs text-gray-600 font-[Poppins] truncate max-w-45">
            {o.email || "Owner email unavailable"}
          </p>
        </div>
      </div>

      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-600 font-[Poppins] mb-1.5">
          Your Message
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError("");
          }}
          placeholder="Write your message here..."
          className={`w-full text-sm text-gray-700 font-[Poppins] border rounded-xl px-3 py-2.5 resize-none outline-none transition-colors duration-200 placeholder:text-gray-300 ${
            error ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#10AC84]"
          }`}
        />
        {error ? <p className="text-xs text-red-600 mt-1">{error}</p> : null}
        {successMessage ? <p className="text-xs text-[#10AC84] mt-1">{successMessage}</p> : null}
      </div>

      {/* Send button */}
      <button
        onClick={handleSend}
        disabled={sending || loadingUser || !o.email}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold font-[Poppins] text-white transition-all duration-200 hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
        style={{ backgroundColor: "#10AC84" }}
      >
        <Send size={15} />
        {sending ? "Sending..." : sent ? "Message Sent!" : "Send Message"}
      </button>
    </div>
  );
};

export default ContactOwner;