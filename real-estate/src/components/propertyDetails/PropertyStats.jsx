const PropertyStats = ({ property }) => {

  return (
    <div className="row g-3 mb-4">

      <div className="col-6 col-sm-3">
        <div className="stat-chip">
          <i className="fas fa-door-open"></i>
          <div>
            <div className="lbl">Bedrooms</div>
            <div className="val">{property.beds} BHK</div>
          </div>
        </div>
      </div>

      <div className="col-6 col-sm-3">
        <div className="stat-chip">
          <i className="fas fa-bath"></i>
          <div>
            <div className="lbl">Bathrooms</div>
            <div className="val">{property.baths}</div>
          </div>
        </div>
      </div>

      <div className="col-6 col-sm-3">
        <div className="stat-chip">
          <i className="fas fa-vector-square"></i>
          <div>
            <div className="lbl">Area</div>
            <div className="val">{property.area} sq ft</div>
          </div>
        </div>
      </div>

      <div className="col-6 col-sm-3">
        <div className="stat-chip">
          <i className="fas fa-building"></i>
          <div>
            <div className="lbl">Property Age</div>
            <div className="val">{property.age} Years</div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default PropertyStats;