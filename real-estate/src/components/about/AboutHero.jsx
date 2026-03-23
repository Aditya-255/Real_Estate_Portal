import aboutImg from "../../assets/images/about_us/about.png"; // update path as needed
import { Users, BadgeDollarSign, MapPin } from "lucide-react";

const features = [
  { icon: <Users size={18} className="text-teal-600" />, text: "Direct connection between buyers & sellers" },
  { icon: <BadgeDollarSign size={18} className="text-teal-600" />, text: "No commission, no hidden charges" },
  { icon: <MapPin size={18} className="text-teal-600" />, text: "Thousands of listings across Gujarat" },
];

export default function AboutHero() {
  return (
    <section className="bg-white py-16 px-3">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left - Image */}
        <div className="rounded-2xl overflow-hidden shadow-md">
          <img
            src={aboutImg}
            alt="About Us"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right - Content */}
        <div>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            className="text-4xl text-gray-900 mb-4"
          >
            About <span className="text-teal-600">Us</span>
          </h1>

          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-600 text-sm leading-relaxed mb-4"
          >
            We are an online platform that directly connects property buyers and sellers
            — no middlemen, no commissions. Think of us as the easiest way to find or
            post a property, just like OLX but built specifically for real estate in Gujarat.
          </p>

          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-600 text-sm leading-relaxed mb-6"
          >
            Whether you are looking to buy, sell, or rent — simply browse thousands of
            real listings posted by real people. Sellers post their property for free, buyers
            browse and contact them directly. It's that simple.
          </p>

          {/* Feature List */}
          <ul className="flex flex-col gap-3">
            {features.map((f, i) => (
              <li
                key={i}
                className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3"
              >
                <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center shrink-0">
                  {f.icon}
                </div>
                <span
                  style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}
                  className="text-gray-700 text-sm"
                >
                  {f.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}