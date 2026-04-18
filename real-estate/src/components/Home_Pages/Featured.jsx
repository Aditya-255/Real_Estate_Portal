import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import PropertyCard from "../explore/PropertyCard";


const FEATURED_COUNT = 3;

export default function Featured() {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);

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
          setFeaturedProperties(formatted.slice(0, FEATURED_COUNT));
        }
      } catch (err) {
        console.error("Featured fetch error:", err);
      }
    };
    fetchData();
  }, []);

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
          <p className="text-gray-500 text-sm font-[Poppins]">
            Discover our hand-picked selection of premium properties
          </p>
        </div>

        {/* Cards Grid — first 3 from backend */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} hideFavorite={true} />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/explore")}
            className="flex items-center gap-2 font-semibold px-8 py-3 rounded-full font-[Poppins] text-white transition-colors"
            style={{ backgroundColor: "#10AC84" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0d9370")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#10AC84")}
          >
            View All Properties
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}