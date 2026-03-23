import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PROPERTIES_DATA } from "../../data/propertiesData";
import PropertyCard from "../explore/PropertyCard";


const FEATURED_COUNT = 3;

export default function Featured() {
  const navigate = useNavigate();
  const featuredProperties = PROPERTIES_DATA.slice(0, FEATURED_COUNT);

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

        {/* Cards Grid — first 3 from PROPERTIES_DATA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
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