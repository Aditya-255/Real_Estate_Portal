import FavoriteCard from "./FavoriteCard";

const FavoriteGrid = ({ favorites, removeFavorite, viewProperty }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {favorites.map((property) => (
        <div key={property.id}>
          <FavoriteCard
            property={property}
            removeFavorite={removeFavorite}
            viewProperty={viewProperty}
          />
        </div>
      ))}
    </div>
  );
};

export default FavoriteGrid;