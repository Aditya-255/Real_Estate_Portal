import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PropertyCard from "../explore/PropertyCard";

export default function Featured() {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/property?limit=3");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        
        const mapped = (data.properties || []).map((p) => ({
          id: p.property_id,
          title: p.title,
          price: Number(p.price),
          location: `${p.locality}, ${p.city}`,
          image: Array.isArray(p.images) && p.images.length > 0 
            ? p.images[0] 
            : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          listingType: (p.purpose || "").toLowerCase().includes("rent") ? "rent" : "sale",
        }));
        
        setFeaturedProperties(mapped);
      } catch (err) {
        console.error("Error fetching featured properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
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
            Our latest and most recently added premium listings
          </p>
        </div>

        {/* Cards Grid — recently added properties */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#10AC84]"></div>
          </div>
        ) : featuredProperties.length === 0 ? (
          <div className="text-center py-20 text-gray-400 font-[Poppins]">
            No properties found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}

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