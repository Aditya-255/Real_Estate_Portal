const PropertyInfo = ({ property }) => {

  return (
    <div className="mb-4">

      <div className="d-flex gap-2 mb-2">

        <span className="pill pill-rent">
          <i className="fas fa-tag"></i> Rent
        </span>

        <span className="pill pill-active">
          <i className="fas fa-circle"></i> {property.status}
        </span>

      </div>

      <h2 className="prop-title-lg">{property.title}</h2>

      <p className="prop-location">
        <i className="fas fa-map-marker-alt"></i>
        {property.location}
      </p>

      <div className="price-tag">
        ₹ {property.price.toLocaleString()}
        <small> / month</small>
      </div>

    </div>
  );
};

export default PropertyInfo;