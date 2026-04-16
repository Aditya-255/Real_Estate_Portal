import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard"; 

export default function Favourite() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:5000/api/favorites/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const formatted = res.data.favorites.map(p => {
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
          };
        });
        setFavorites(formatted);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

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
             <p className="text-gray-500 font-[Poppins]">Loading favorites...</p>
          ) : favorites.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favorites.map((prop) => (
                <PropertyCard key={prop.id} property={prop} isFavoriteInitial={true} /> 
              ))}
            </div>
          ) : (
            <p className="text-gray-500 font-[Poppins]">You have no favorite properties.</p>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}