import FavoriteBadge from "./FavoriteBadge";
import FavoriteSpecs from "./FavoriteSpecs";

const FavoriteCard = ({ property, removeFavorite, viewProperty }) => {

  const { id, title, location, price, image, type } = property;

  return (
    <div className="prop-card">

      <div className="prop-img">

        <img src={image} alt={title} />

        <div className="prop-badge">
          <FavoriteBadge type={type} />
        </div>

      </div>

      <div className="prop-body">

        <div className="prop-title">
          {title}
        </div>

        <div className="prop-location">
          <i className="fas fa-map-marker-alt"></i>
          {location}
        </div>

        <FavoriteSpecs property={property} />

        <div className="prop-price">
          ₹ {price.toLocaleString()}
          {type === "rent" && <small> / mo</small>}
        </div>

        <div className="prop-actions">

          <button
            className="btn-act btn-view"
            onClick={() => viewProperty(id)}
          >
            <i className="fas fa-eye"></i> View
          </button>

          <button
            className="btn-act btn-remove"
            onClick={() => removeFavorite(id)}
          >
            <i className="fas fa-heart-broken"></i> Remove
          </button>

        </div>

      </div>

    </div>
  );
};

export default FavoriteCard;