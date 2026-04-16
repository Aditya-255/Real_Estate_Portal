import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard";
import { PROPERTIES_DATA } from "../data/propertiesData"; 
import { useNavigate } from "react-router-dom";
const TOP_OFFERS_COUNT = 4;

export default function TopOffers() {
  const topOffers = PROPERTIES_DATA.slice(0, TOP_OFFERS_COUNT);
  const navigate=useNavigate() 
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