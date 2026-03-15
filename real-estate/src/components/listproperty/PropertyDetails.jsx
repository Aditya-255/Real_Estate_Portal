const PropertyDetails = ({ register }) => {
  return (
    <div className="scard fu fu4">

      <div className="scard-title">
        <i className="fas fa-list-ul"></i> Property Details
      </div>

      {/* Bedrooms Bathrooms Area */}
      <div className="row g-3 mb-3">

        <div className="col-md-4">
          <label className="form-label">Bedrooms</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 2"
            min="0"
            {...register("bedrooms")}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Bathrooms</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 2"
            min="0"
            {...register("bathrooms")}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Area Size (sq ft)</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 1100"
            min="0"
            {...register("area")}
          />
        </div>

      </div>

      {/* Property Age Furnishing Facing */}
      <div className="row g-3 mb-3">

        <div className="col-md-4">
          <label className="form-label">Property Age (years)</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 5"
            min="0"
            {...register("propertyAge")}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Furnishing</label>
          <select
            className="form-select"
            {...register("furnishing")}
          >
            <option value="">Select</option>
            <option>Furnished</option>
            <option>Semi-Furnished</option>
            <option>Unfurnished</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Facing</label>
          <select
            className="form-select"
            {...register("facing")}
          >
            <option value="">Select</option>
            <option>North</option>
            <option>East</option>
            <option>South</option>
            <option>West</option>
          </select>
        </div>

      </div>

      {/* Availability Negotiable */}
      <div className="row g-3">

        <div className="col-md-6">
          <label className="form-label">Availability</label>
          <select
            className="form-select"
            {...register("availability")}
          >
            <option value="">Select</option>
            <option>Immediate</option>
            <option>Within 30 Days</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Price Negotiable</label>
          <select
            className="form-select"
            {...register("negotiable")}
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>

      </div>

    </div>
  );
};

export default PropertyDetails;