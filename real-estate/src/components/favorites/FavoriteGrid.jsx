import FavoriteCard from "./FavoriteCard";

const FavoriteGrid = ({ favorites, removeFavorite, viewProperty }) => {

  return (
    <div className="row g-4">

      {favorites.map((property) => (
        <div className="col-lg-4 col-md-6" key={property.id}>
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