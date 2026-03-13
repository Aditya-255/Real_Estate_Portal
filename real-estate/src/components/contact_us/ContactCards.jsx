import { Phone, Mail, MapPin } from "lucide-react";

const cards = [
  {
    icon: <Phone size={28} className="text-[#10AC84]" />,
    title: "Call Us",
    subtitle: "Mon-Fri from 8am to 5pm",
    detail: "+91 63565 03668",
  },
  {
    icon: <Mail size={28} className="text-[#10AC84]" />,
    title: "Email Us",
    subtitle: "We'll reply within 24 hours",
    detail: "info@realestate.com",
  },
  {
    icon: <MapPin size={28} className="text-[#10AC84]" />,
    title: "Visit Us",
    subtitle: "Come say hello at our office",
    detail: "Rajkot, Gujarat",
  },
];

const ContactCards = () => {
  return (
    <section className="bg-[#f4faf8] py-25 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 -mt-16 relative z-10">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <div className="bg-[#10AC841A] p-4 rounded-full mb-4">
              {card.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              {card.title}
            </h3>
            <p className="text-sm text-gray-500 mb-2">{card.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactCards;