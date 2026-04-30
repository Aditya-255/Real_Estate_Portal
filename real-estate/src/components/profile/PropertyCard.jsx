import { FaMapMarkerAlt } from "react-icons/fa";

const fallbackImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80";
const backendBaseUrl = "http://localhost:5000";

const resolveImageSrc = (imageValue) => {
  if (!imageValue) return fallbackImage;

  if (Array.isArray(imageValue)) {
    return resolveImageSrc(imageValue[0]);
  }

  if (typeof imageValue === "string") {
    const trimmedValue = imageValue.trim();

    if (!trimmedValue) return fallbackImage;

    if (trimmedValue.startsWith("[") || trimmedValue.startsWith("{")) {
      try {
        return resolveImageSrc(JSON.parse(trimmedValue));
      } catch {
        return fallbackImage;
      }
    }

    if (
      trimmedValue.startsWith("http://") ||
      trimmedValue.startsWith("https://") ||
      trimmedValue.startsWith("data:")
    ) {
      return trimmedValue;
    }

    if (trimmedValue.startsWith("/uploads/properties/")) {
      return `${backendBaseUrl}${trimmedValue}`;
    }

    if (trimmedValue.startsWith("/")) {
      return `${backendBaseUrl}/uploads/properties/${trimmedValue.slice(1)}`;
    }

    return `${backendBaseUrl}/uploads/properties/${trimmedValue}`;
  }

  return fallbackImage;
};

const statusColors = {
  Active: "bg-gray-800 text-white",
  Sold: "bg-gray-600 text-white",
  Pending: "bg-yellow-500 text-white",
};

const PropertyCard = ({ property, onEdit, onDelete }) => {
  const cardImage =
    resolveImageSrc(
      property.image ||
        (Array.isArray(property.images) && property.images.length > 0 ? property.images[0] : null)
    );

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative">
        <img
          src={cardImage}
          alt={property.title}
          className="w-full h-48 object-cover"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${
            statusColors[property.status] || "bg-gray-700 text-white"
          }`}
        >
          {property.status}
        </span>
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="font-playfair font-bold text-gray-900 text-lg mb-1">{property.title}</h3>
        <p className="flex items-center gap-1 text-gray-400 text-sm mb-3">
          <FaMapMarkerAlt className="text-[#2ec4a9] text-xs" />
          {property.address}
        </p>
        <p className="text-[#2ec4a9] font-bold text-xl mb-4">{property.price}</p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(property)}
            className="flex-1 border border-[#2ec4a9] text-[#2ec4a9] hover:bg-teal-50 text-sm font-semibold py-2 rounded-lg transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(property.id)}
            className="flex-1 border border-red-300 text-red-400 hover:bg-red-50 text-sm font-semibold py-2 rounded-lg transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;