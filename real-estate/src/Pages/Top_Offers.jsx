import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard";
import { useNavigate } from "react-router-dom";
const TOP_OFFERS_COUNT = 4;

export default function TopOffers() {
  const [topOffers, setTopOffers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const propsRes = await axios.get("http://localhost:5000/api/property");
        if (propsRes.data && propsRes.data.properties) {
          const formatted = propsRes.data.properties.map(p => {
            let safeImg = "https://via.placeholder.com/400x300?text=No+Image";
            if (Array.isArray(p.images) && p.images.length > 0) {
              safeImg = p.images[0];
            } else if (typeof p.images === "string") {
              if (p.images.startsWith("{")) {
                safeImg = p.images.replace(/^{|}$/g, '').split(',')[0].replace(/^"|"$/g, '');
              } else if (p.images.startsWith("[")) {
                try { safeImg = JSON.parse(p.images)[0]; } catch(e){ safeImg = p.images; }
              } else {
                safeImg = p.images;
              }
            }

            return {
              id: p.property_id,
              title: p.title,
              price: Number(p.price) || 0,
              location: p.locality || p.city,
              image: safeImg,
              listingType: (p.purpose && p.purpose.toLowerCase().includes("rent")) ? "rent" : "sale",
              propertyType: p.property_type || "",
              bedrooms: p.bedrooms || "",
            };
          });
          // Logic for "Top Offers": We sort the properties by lowest price first 
          // to highlight the most affordable or best value options as the top deals.
          const bestDeals = formatted.sort((a, b) => a.price - b.price);
          setTopOffers(bestDeals.slice(0, TOP_OFFERS_COUNT));
        }
      } catch (err) {
        console.error("TopOffers fetch error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
            <div>
              <h1
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: "35px" }}
                className="text-gray-900 mb-2"
              >
                Top Offers
              </h1>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}
                className="text-gray-500 text-sm max-w-sm leading-relaxed"
              >
                Fulfill your property dreams — verified listings across prime locations in Gujarat.
              </p>
            </div>

            <button
              onClick={()=>navigate('/explore')}
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
              className="self-start border-2 border-teal-600 text-teal-600 px-6 py-2.5 rounded-xl text-sm hover:bg-teal-50 transition-colors whitespace-nowrap"
            >
              Show all offers
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topOffers.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}