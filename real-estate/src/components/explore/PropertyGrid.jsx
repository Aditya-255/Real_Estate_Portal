import PropertyCard from "./PropertyCard";

const PropertyGrid = ({ properties, favoriteIds = [], onToggleFavorite }) => {
  if (!properties || properties.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 font-[Poppins]">
        No properties found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          isFavorited={favoriteIds.includes(property.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;