import logo from "../Navbar/logos/Logo1.png";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-teal-700 text-white py-5 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="items-center mb-6 gap-3">
          <div className='flex items-center gap-1.5 pb-1 ' >
                      <img
                        src={logo}
                        alt="Real Estate Logo"
                        className="w-13 h-13 object-contain "
                      />
                      <span
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                        className="text-3xl font-semibold text-white whitespace-nowrap px-3"
                      >
                        Real Estate
                      </span>
                    </div>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-teal-100 text-sm leading-relaxed"
          >
            Modern real estate platform connecting people with their dream homes. Buy, rent or invest with confidence.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h4
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white font-semibold text-base mb-4"
          >
            Explore
          </h4>
          

              <ul
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="space-y-2 text-sm text-teal-100"
              >
                {[
                  { label: "Top Offers", path: "/top_offers" },
                  { label: "Search Properties", path: "/explore" },
                  { label: "About Us", path: "/about_us" },
                  { label: "Contact Us", path: "/contact_us" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white font-semibold text-base mb-4"
          >
            Contact
          </h4>
          <ul
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="space-y-3 text-sm text-teal-100"
          >
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@realestate.com
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Mumbai, India
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white font-semibold text-base mb-4"
          >
            Follow Us
          </h4>
          <div className="flex gap-3">
            {/* Globe */}
            <a href="#" className="w-9 h-9 bg-teal-600 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="w-9 h-9 bg-teal-600 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="w-9 h-9 bg-teal-600 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth={2} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2} />
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="#" className="w-9 h-9 bg-teal-600 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-5 pt-6 border-t border-teal-600 text-center">
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-teal-200 text-sm"
        >
          © 2026 RealEstate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}