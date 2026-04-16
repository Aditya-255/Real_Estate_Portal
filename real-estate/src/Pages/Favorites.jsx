import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/Favorites.css";
import FavoriteGrid from "../components/favorites/FavoriteGrid";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
        const formatted = res.data.favorites.map(prop => ({
          id: prop.property_id,
          title: prop.title,
          location: prop.locality || prop.city,
          price: Number(prop.price),
          type: (prop.purpose && prop.purpose.toLowerCase().includes("rent")) ? "rent" : "sale",
          beds: prop.bedrooms,
          baths: prop.bathrooms,
          area: prop.area_size,
          image: (prop.images && prop.images.length > 0) ? prop.images[0] : "https://via.placeholder.com/600x400?text=No+Image"
        }));
        setFavorites(formatted);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const removeFavorite = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/favorites/remove/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(favorites.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error removing favorite:", err);
      alert("Failed to remove favorite");
    }
  };

  const viewProperty = (id) => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="container py-4" style={{ maxWidth: "1160px", minHeight: "80vh" }}>
      <div className="page-head">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <i className="fas fa-arrow-left"></i>
        </button>

        <div>
          <h1>My Favorites</h1>
          <p>All the properties you have marked as favorite</p>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500 font-[Poppins]">Loading favorites...</p>
      ) : favorites.length > 0 ? (
        <FavoriteGrid
          favorites={favorites}
          removeFavorite={removeFavorite}
          viewProperty={viewProperty}
        />
      ) : (
        <p className="text-gray-500 font-[Poppins]">You have no favorite properties.</p>
      )}
    </div>
  );
};

export default Favorites;