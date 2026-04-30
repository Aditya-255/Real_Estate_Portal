import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPropertyImage } from "../utils/propertyImage";

const TOP_OFFERS_COUNT = 4;

export default function TopOffers() {
  const navigate = useNavigate();
  const [topOffers, setTopOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTopOffers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/property?limit=${TOP_OFFERS_COUNT}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch top offers");
        }

        const data = await response.json();
        const mappedProperties = (data.properties || []).map((p) => ({
          id: p.property_id,
          title: p.title,
          price: Number(p.price || 0),
          location: [p.locality, p.city].filter(Boolean).join(", ") || "Address Not Available",
          image: getPropertyImage(p),
          listingType: (p.purpose || "").toLowerCase().includes("rent") ? "rent" : "sale",
        }));

        setTopOffers(mappedProperties);
      } catch (fetchError) {
        console.error("Failed to load top offers:", fetchError);
        setError("Could not load top offers from database.");
      } finally {
        setLoading(false);
      }
    };

    fetchTopOffers();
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
              onClick={() => navigate("/explore")}
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
              className="self-start border-2 border-teal-600 text-teal-600 px-6 py-2.5 rounded-xl text-sm hover:bg-teal-50 transition-colors whitespace-nowrap"
            >
              Show all offers
            </button>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-teal-600"></div>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 text-sm font-medium">{error}</p>
            </div>
          ) : topOffers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-sm">No offers available right now.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topOffers.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}