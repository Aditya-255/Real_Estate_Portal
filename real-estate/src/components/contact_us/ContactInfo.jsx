import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const ContactInfo = () => {
  return (
    <div
      className="bg-[#10AC841A] rounded-2xl p-6 h-fit"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <h3
        className="text-xl font-bold text-gray-800 mb-6"
        style={{ fontFamily: "'Merriweather', serif" }}
      >
        Contact Information
      </h3>

      <div className="space-y-5">
        {/* Address */}
        <div className="flex gap-4">
          <div className="bg-[#10AC84] p-2 rounded-lg h-fit">
            <MapPin size={18} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm mb-1">Address</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Rajkot-Bhavnagar Highway, Gadhaka Rd,
              <br />
              Tramba, Gujarat 360020
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex gap-4">
          <div className="bg-[#10AC84] p-2 rounded-lg h-fit">
            <Phone size={18} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm mb-1">Phone</p>
            <p className="text-gray-500 text-xs mb-0.5">Main:</p>
            <p
              className="text-[#10AC84] text-sm hover:underline block"
            >
              +91 63565 03668
            </p>
            <p className="text-gray-500 text-xs mt-1 mb-0.5">Mobile:</p>
            <p
              className="text-[#10AC84] text-sm hover:underline block"
            >
              +91 62345 67890
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex gap-4">
          <div className="bg-[#10AC84] p-2 rounded-lg h-fit">
            <Mail size={18} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm mb-1">Email</p>
            <p className="text-gray-500 text-xs mb-0.5">Info:</p>
            <a
              href="mailto:info@realestate.com"
              className="text-[#10AC84] text-sm hover:underline block"
            >
              info@realestate.com
            </a>
            <p className="text-gray-500 text-xs mt-1 mb-0.5">Support:</p>
            <a
              href="mailto:support@realestate.com"
              className="text-[#10AC84] text-sm hover:underline block"
            >
              support@realestate.com
            </a>
          </div>
        </div>

        {/* Business Hours */}
        <div className="flex gap-4">
          <div className="bg-[#10AC84] p-2 rounded-lg h-fit">
            <Clock size={18} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm mb-1">
              Business Hours
            </p>
            <p className="text-gray-600 text-sm">
              Monday – Friday: 8:00 AM – 5:00 PM
            </p>
            <p className="text-gray-600 text-sm">
              Saturday - Sunday: Closed
            </p>
          </div>
        </div>
      </div>

      {/* Social Icons */}
      <div className="mt-6 pt-5 border-t border-[#10AC84]/20">
        <div className="flex gap-3 justify-center">
          {[
            { icon: <Facebook size={16} />, href: "#" },
            { icon: <Instagram size={16} />, href: "#" },
            { icon: <Twitter size={16} />, href: "#" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className="bg-white text-[#10AC84] border border-[#10AC84]/30 p-2 rounded-lg hover:bg-[#10AC84] hover:text-white hover:border-[#10AC84] transition-colors duration-200"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;