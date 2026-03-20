const FavoriteSpecs = ({ property }) => {

  return (
    <div className="prop-specs">

      <span className="prop-spec">
        <i className="fas fa-door-open"></i>
        {property.beds} BHK
      </span>

      <span className="prop-spec">
        <i className="fas fa-bath"></i>
        {property.baths} Bath
      </span>

      <span className="prop-spec">
        <i className="fas fa-vector-square"></i>
        {property.area} sq ft
      </span>

    </div>
  );
};

export default FavoriteSpecs;