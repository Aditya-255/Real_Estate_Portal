import { useState, useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard"; 
import { Loader2 } from "lucide-react";

export default function Favourite() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const response = await fetch("http://localhost:5000/api/favorites", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        const mapped = (data.favorites || []).map(p => ({
          id: p.property_id,
          title: p.title,
          price: Number(p.price),
          location: `${p.locality}, ${p.city}`,
          image: Array.isArray(p.images) && p.images.length > 0 
            ? p.images[0] 
            : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          listingType: (p.purpose || "").toLowerCase().includes("rent") ? "rent" : "sale",
        }));
        setFavorites(mapped);
      }
    } catch (err) {
      console.error("Error fetching favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleToggleFavorite = async (propertyId) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch("http://localhost:5000/api/favorites/toggle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ propertyId })
      });
      if (response.ok) {
        setFavorites(prev => prev.filter(p => p.id !== propertyId));
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    }
  };
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">


        <div className="pb-4">
          <h1 className="text-2xl font-bold m-0">My Favorites</h1>
          <p className="text-[13px] text-[#636e72] m-0">
            All the properties you have marked as favorite
          </p>
        </div>

        
          {/* Cards Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-[#10AC84]" />
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-gray-500 font-[Poppins]">You haven't added any properties to your favorites yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favorites.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  isFavorited={true}
                  onToggleFavorite={handleToggleFavorite}
                /> 
              ))}
            </div>
          )}

        </div>
        
      </main>

      <Footer />
    </div>
  );
}