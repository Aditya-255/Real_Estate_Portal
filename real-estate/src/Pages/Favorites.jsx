import { useState } from "react";
import "../assets/css/Favorites.css";
import FavoriteGrid from "../components/favorites/FavoriteGrid";
import { FAVORITES_DATA } from "../data/favoritesData";
import Navbar from "../components/Navbar/Navbar";

const Favorites = () => {

  const [favorites, setFavorites] = useState(FAVORITES_DATA);

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  const viewProperty = (id) => {
    console.log("view property", id);
  };

  return (
    <div className="container py-4" style={{ maxWidth: "1160px" }}>
      

      <div className="page-head flex flex-col items-center justify-center">
        <Navbar/>

        <div className="flex flex-col items-start justify-start">
          <h1>My Favorites</h1>
          <p>All the properties you have marked as favorite</p>
        </div>
      </div>

      <FavoriteGrid
        favorites={favorites}
        removeFavorite={removeFavorite}
        viewProperty={viewProperty}
      />

    </div>
  );
};

export default Favorites;