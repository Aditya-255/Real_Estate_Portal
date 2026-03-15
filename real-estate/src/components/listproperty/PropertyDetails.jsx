const PropertyDetails = ({ register }) => {
  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-list-ul"></i> Property Details
      </div>

      <div className="row g-3">

        <div className="col-md-4">
          <label className="form-label">Bedrooms</label>

          <input
            type="number"
            className="form-control"
            {...register("bedrooms")}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Bathrooms</label>

          <input
            type="number"
            className="form-control"
            {...register("bathrooms")}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Area Size</label>

          <input
            type="number"
            className="form-control"
            {...register("area")}
          />
        </div>

      </div>

    </div>
  );
};

export default PropertyDetails;