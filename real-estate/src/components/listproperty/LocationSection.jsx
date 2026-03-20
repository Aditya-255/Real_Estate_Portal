const LocationSection = ({ register }) => {
  return (
    <div className="scard fu fu3">

      <div className="scard-title">
        <i className="fas fa-map-marker-alt"></i> Location
      </div>

      <div className="row g-3 mb-3">

        <div className="col-md-6">
          <label className="form-label">City</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Ahmedabad"
            {...register("city")}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Locality</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Navrangpura"
            {...register("locality")}
          />
        </div>

      </div>

      <div className="mb-0">

        <label className="form-label">
          Google Maps Embed URL
        </label>

        <input
          type="url"
          className="form-control"
          placeholder="Paste the src URL from Google Maps embed code"
          {...register("mapUrl")}
        />

        <div className="form-text">
          <i className="fas fa-info-circle me-1"></i>
          Go to Google Maps → Share → Embed a map → Copy the src URL
        </div>

      </div>

    </div>
  );
};

export default LocationSection;