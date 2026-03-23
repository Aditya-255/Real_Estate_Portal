import { useState } from "react";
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
    <div className="py-4 mx-auto px-4" style={{ maxWidth: "1160px" }}>

      {/* page-head */}
      <div className="flex items-center gap-[14px] mb-7">
        <button
          onClick={() => window.history.back()}
          className="w-10 h-10 rounded-full border-0 bg-white shadow-[0_3px_12px_rgba(0,0,0,0.1)]
                     grid place-items-center cursor-pointer flex-shrink-0
                     transition-all duration-200
                     hover:-translate-x-0.5 hover:shadow-[0_5px_16px_rgba(0,0,0,0.14)]"
        >
          <i className="fas fa-arrow-left text-[#10ac84] text-[0.95rem]"></i>
        </button>

        <div>
          <h1 className="text-2xl font-bold m-0">My Favorites</h1>
          <p className="text-[13px] text-[#636e72] m-0">
            All the properties you have marked as favorite
          </p>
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