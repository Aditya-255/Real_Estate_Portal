import { useState } from "react";

const properties = [
  {
    id: 1,
    tag: "For Sale",
    tagColor: "bg-teal-500",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    location: "Ahmedabad, Gujarat",
    title: "Luxury Modern Villa",
    beds: 4,
    baths: 3,
    sqft: "2,500",
    price: "₹1.2 Cr",
  },
  {
    id: 2,
    tag: "For Rent",
    tagColor: "bg-orange-400",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
    location: "Surat, Gujarat",
    title: "Premium Apartment",
    beds: 3,
    baths: 2,
    sqft: "1,800",
    price: "₹45K/mo",
  },
  {
    id: 3,
    tag: "For Sale",
    tagColor: "bg-teal-500",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    location: "Vadodara, Gujarat",
    title: "Family House",
    beds: 5,
    baths: 4,
    sqft: "3,200",
    price: "₹95 Lakh",
  },
];

function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative">
        <img src={property.image} alt={property.title} className="w-full h-52 object-cover" />
        <span
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className={`absolute top-3 left-3 ${property.tagColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
        >
          {property.tag}
        </span>
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
        >
          <svg
            className={`w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-gray-400"}`}
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-1">
          <svg className="w-3.5 h-3.5 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-gray-500"
          >
            {property.location}
          </span>
        </div>

        <h3
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-lg font-bold text-gray-900 mb-3"
        >
          {property.title}
        </h3>

        {/* Features */}
        <div
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="flex items-center gap-4 text-xs text-gray-500 mb-4"
        >
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 6h18M9 14h6M9 18h6" />
            </svg>
            {property.beds} Beds
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14s1.5 2 4 2 4-2 4-2M4 6h16v6a8 8 0 01-16 0V6z" />
            </svg>
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {property.sqft} sqft
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <span
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-xl font-bold text-gray-900"
          >
            {property.price}
          </span>
          <button
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-sm font-semibold text-teal-600 border border-teal-500 px-4 py-1.5 rounded-lg hover:bg-teal-50 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Featured() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl font-bold text-gray-900 mb-2"
          >
            Featured Properties
          </h2>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-500 text-sm"
          >
            Discover our hand-picked selection of premium properties
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <button
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2 transition-colors"
          >
            View All Properties
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}