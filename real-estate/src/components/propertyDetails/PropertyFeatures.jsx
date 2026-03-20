const PropertyFeatures = ({ property }) => {

  return (
    <div className="scard mb-4">

      <div className="scard-title">
        <i className="fas fa-info-circle"></i> Property Details
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">

        <span className="ftag">
          <i className="fas fa-building"></i> {property.propertyType}
        </span>

        <span className="ftag">
          <i className="fas fa-couch"></i> {property.furnishing}
        </span>

        <span className="ftag">
          <i className="fas fa-compass"></i> {property.facing}
        </span>

        <span className="ftag">
          <i className="fas fa-calendar-check"></i> {property.availability}
        </span>

        <span className="ftag">
          <i className="fas fa-comments"></i> {property.negotiable}
        </span>

      </div>

      <hr />

      <div className="scard-title">
        <i className="fas fa-align-left"></i> Description
      </div>

      <p className="prop-desc">
        {property.description}
      </p>

    </div>
  );
};

export default PropertyFeatures;