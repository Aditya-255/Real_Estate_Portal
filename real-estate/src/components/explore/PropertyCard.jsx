import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PropertyBadge from "./PropertyBadge";
import { Heart, MapPin, Eye } from "lucide-react";

const PropertyCard = ({ property, isFavorited = false, onToggleFavorite }) => {
  const [liked, setLiked] = useState(isFavorited);
  const navigate = useNavigate();
  const { 
    id, 
    title = "Untitled Property", 
    price = 0, 
    location = "Address Not Available", 
    image = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80", 
    listingType = "sale" 
  } = property || {};

  useEffect(() => {
    setLiked(isFavorited);
  }, [isFavorited]);

  const handleLikeClick = (e) => {
    e.stopPropagation();
    const newLiked = !liked;
    setLiked(newLiked);
    if (onToggleFavorite) {
      onToggleFavorite(id, newLiked);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-150 flex flex-col">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="absolute top-3 left-3">
          <PropertyBadge type={listingType} />
        </div>
        <button
          onClick={handleLikeClick}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
        >
          <Heart
            className={liked ? "text-green-500 fill-green-500" : "text-gray-400"}
            size={16}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-gray-800 font-[Poppins] leading-snug mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-lg font-bold font-[Poppins] mb-1" style={{ color: "#10AC84" }}>
          ₹ {price.toLocaleString("en-IN")}{listingType === "rent" ? "/mo" : ""}
        </p>
        <div className="flex items-center gap-1 mb-4">
          <MapPin size={14} className="text-[#10AC84] shrink-0" />
          <span className="text-xs text-gray-500 font-[Poppins]">{location}</span>
        </div>

        {/* ✅ Navigate to detail page on click */}
        <button
          onClick={() => navigate(`/property/${id}`)}
          className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold font-[Poppins] transition-all duration-200 hover:opacity-80 active:scale-95"
          style={{ backgroundColor: "rgba(29,209,161,0.10)", color: "#10AC84" }}
        >
          <Eye className="w-4 h-4" />
          View Details
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;