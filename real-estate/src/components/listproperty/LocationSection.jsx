const LocationSection = ({ register }) => {
  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-map-marker-alt"></i> Location
      </div>

      <div className="row g-3 mb-3">

        <div className="col-md-6">
          <label className="form-label">City</label>

          <input
            className="form-control"
            {...register("city")}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Locality</label>

          <input
            className="form-control"
            {...register("locality")}
          />
        </div>

      </div>

      <input
        className="form-control"
        placeholder="Google Maps URL"
        {...register("map")}
      />

    </div>
  );
};

export default LocationSection;