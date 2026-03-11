import PropertyCard from "../../components/explore/PropertyCard";

const services = [
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H15v-6H9v6H3.75A.75.75 0 013 21V9.75z" />
      </svg>
    ),
    title: "Buy Property",
    description: "Find your dream home from our extensive collection of verified properties across Gujarat.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m-6 0H6m12 0h-1M5 12H4m16 0h-1" />
      </svg>
    ),
    title: "Sell Property",
    description: "List your property with us and reach thousands of potential buyers looking for their next home.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
      </svg>
    ),
    title: "Rent Property",
    description: "Flexible rental options for apartments, houses, and commercial spaces at competitive prices.",
  },
];

const offers = [
  {
    id: 1,
    listingType: "Sale",
    image: "/src/assets/images/offers/img1.png",
    price: 8500000,
    priceType: null,
    title: "Large 4-room apartment with a beautiful terrace",
    location: "Navrangpura, Ahmedabad",
    bhk: "4 BHK",
    bath: 3,
    sqft: "2100 sq ft",
  },
  {
    id: 2,
    listingType: "Sale",
    image: "/src/assets/images/offers/img2.png",
    price: 7200000,
    priceType: null,
    title: "Magnificent duplex in a private villa",
    location: "Satellite, Ahmedabad",
    bhk: "3 BHK",
    bath: 3,
    sqft: "1950 sq ft",
  },
  {
    id: 3,
    listingType: "Rent",
    image: "/src/assets/images/offers/img3.png",
    price: 22000,
    priceType: "/ month",
    title: "5-room design apartment with terrace & parking",
    location: "Kalawad Road, Rajkot",
    bhk: "5 BHK",
    bath: 4,
    sqft: "2600 sq ft",
  },
  {
    id: 4,
    listingType: "Rent",
    image: "/src/assets/images/offers/img4.png",
    price: 15000,
    priceType: "/ month",
    title: "Elegant private apartment near city centre",
    location: "Race Course Road, Vadodara",
    bhk: "2 BHK",
    bath: 2,
    sqft: "1100 sq ft",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Services Header ── */}
        <div className="text-center mb-12">
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl font-bold text-gray-900 mb-2"
          >
            Our Services
          </h2>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-500 text-sm"
          >
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>

        {/* ── Service Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
            >
              <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                {service.icon}
              </div>
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-lg font-bold text-gray-900 mb-3"
              >
                {service.title}
              </h3>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-gray-500 text-sm leading-relaxed"
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* ── Top Offers Header ── */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
          <div>
            <h2
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              className="text-3xl text-gray-900 mb-2"
            >
              Top Offers
            </h2>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-gray-500 text-sm max-w-sm leading-relaxed"
            >
              Fulfill your property dreams — verified listings across prime locations in Gujarat.
            </p>
          </div>

          <button
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
            className="self-start border-2 border-teal-600 text-teal-600 px-6 py-2.5 rounded-xl text-sm hover:bg-teal-50 transition-colors whitespace-nowrap"
          >
            Show all offers
          </button>
        </div>

        {/* ── Property Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <PropertyCard key={offer.id} property={offer} />
          ))}
        </div>

      </div>
    </section>
  );
}